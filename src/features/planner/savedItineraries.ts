// M6-012: lưu lịch trình (draft) do bộ lập lịch trình xác định sinh ra.
// Gọi RPC `save_date_plan` (security definer, ghi nguyên tử plan + stops) —
// xem supabase/migrations/20261127000001_date_plans.sql.

import type { GeneratedStop } from '@/features/planner/generateItinerary';
import type { TransportMode } from '@/features/preferences/PreferencesProvider';
import { supabase } from '@/lib/supabase/client';

export type OriginType = 'current_location' | 'selected_place' | 'private_location';

export type SaveItineraryParams = {
  coupleId: string;
  title: string;
  startsAt: Date;
  endsAt: Date;
  budgetVnd: number | null;
  transportMode: TransportMode;
  originType: OriginType;
  originPrivateLocationId: string | null;
  preferencesSnapshot: Record<string, unknown>;
  stops: GeneratedStop[];
  planDate: { year: number; month: number; day: number };
};

function stopDateTime(date: SaveItineraryParams['planDate'], timeHhMm: string): string {
  const [hours, minutes] = timeHhMm.split(':').map(Number);
  return new Date(date.year, date.month - 1, date.day, hours, minutes, 0, 0).toISOString();
}

export async function saveItinerary(params: SaveItineraryParams): Promise<{ id?: string; error?: string }> {
  const stopsPayload = params.stops.map((stop) => ({
    provider: stop.place.provider,
    providerPlaceId: stop.place.placeId,
    placeName: stop.place.name,
    // Chặng "đón người yêu" (BUG-016) luôn có formattedAddress rỗng ở phía
    // generateItinerary.ts — không lưu địa chỉ nhà riêng vào plan dùng chung.
    placeAddress: stop.place.formattedAddress || null,
    startsAt: stopDateTime(params.planDate, stop.arrivalTime),
    endsAt: stopDateTime(params.planDate, stop.departureTime),
    durationMinutes: stop.durationMinutes,
    travelFromPreviousMinutes: stop.travelFromPreviousMinutes,
    distanceFromPreviousM: stop.distanceFromPreviousM,
    notes: stop.travelNote,
    dataSource: stop.isPickup ? 'user_input' : 'openstreetmap+osrm',
  }));

  const { data, error } = await supabase.rpc('save_date_plan', {
    p_couple_id: params.coupleId,
    p_title: params.title,
    p_starts_at: params.startsAt.toISOString(),
    p_ends_at: params.endsAt.toISOString(),
    p_timezone: 'Asia/Ho_Chi_Minh',
    p_budget_vnd: params.budgetVnd,
    p_estimated_total_vnd: null,
    p_transport_mode: params.transportMode,
    p_origin_type: params.originType,
    p_origin_place_id: null,
    p_origin_private_location_id: params.originPrivateLocationId,
    p_preferences_snapshot: params.preferencesSnapshot,
    p_generation_source: 'manual',
    p_stops: stopsPayload,
  });

  if (error) {
    return { error: `Không lưu được lịch trình: ${error.message}` };
  }
  return { id: data as string };
}
