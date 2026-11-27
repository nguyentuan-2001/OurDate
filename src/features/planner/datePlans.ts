// M7-004/005: đọc lịch trình đã lưu (viết ở M6-012 qua RPC `save_date_plan`)
// và đổi trạng thái (M7-005, qua RPC `update_date_plan_status`). Chỉ đọc
// (select) trực tiếp — bảng `date_plans`/`itinerary_stops` không có policy
// ghi trực tiếp cho client, mọi thay đổi đi qua RPC (xem migration
// 20261127000001_date_plans.sql, 20261127000002_date_plan_status.sql).

import { supabase } from '@/lib/supabase/client';

export type DatePlanStatus = 'draft' | 'pending_confirmation' | 'confirmed' | 'completed' | 'cancelled';

export type DatePlanSummary = {
  id: string;
  title: string;
  status: DatePlanStatus;
  startsAt: string;
  endsAt: string | null;
  transportMode: string;
  stopCount: number;
};

export type DatePlanStopDetail = {
  id: string;
  sequence: number;
  placeName: string;
  placeAddress: string | null;
  startsAt: string | null;
  endsAt: string | null;
  durationMinutes: number | null;
  travelFromPreviousMinutes: number | null;
  distanceFromPreviousM: number | null;
  notes: string | null;
};

export type DatePlanDetail = DatePlanSummary & {
  budgetVnd: number | null;
  stops: DatePlanStopDetail[];
};

export async function listDatePlans(coupleId: string): Promise<{ plans?: DatePlanSummary[]; error?: string }> {
  const { data, error } = await supabase
    .from('date_plans')
    .select('id, title, status, starts_at, ends_at, transport_mode, itinerary_stops(count)')
    .eq('couple_id', coupleId)
    .order('starts_at', { ascending: true });

  if (error) {
    return { error: `Không tải được danh sách lịch trình: ${error.message}` };
  }

  const plans = (data ?? []).map((row) => ({
    id: row.id as string,
    title: row.title as string,
    status: row.status as DatePlanStatus,
    startsAt: row.starts_at as string,
    endsAt: row.ends_at as string | null,
    transportMode: row.transport_mode as string,
    stopCount: Array.isArray(row.itinerary_stops) ? (row.itinerary_stops[0]?.count ?? 0) : 0,
  }));

  return { plans };
}

export async function getDatePlanDetail(planId: string): Promise<{ plan?: DatePlanDetail; error?: string }> {
  const { data: planRow, error: planError } = await supabase
    .from('date_plans')
    .select('id, title, status, starts_at, ends_at, transport_mode, budget_vnd')
    .eq('id', planId)
    .maybeSingle();

  if (planError) {
    return { error: `Không tải được lịch trình: ${planError.message}` };
  }
  if (!planRow) {
    return { error: 'Không tìm thấy lịch trình này.' };
  }

  const { data: stopRows, error: stopsError } = await supabase
    .from('itinerary_stops')
    .select(
      'id, sequence, place_name_snapshot, place_address_snapshot, starts_at, ends_at, duration_minutes, travel_from_previous_minutes, distance_from_previous_m, notes',
    )
    .eq('date_plan_id', planId)
    .order('sequence', { ascending: true });

  if (stopsError) {
    return { error: `Không tải được các chặng của lịch trình: ${stopsError.message}` };
  }

  return {
    plan: {
      id: planRow.id,
      title: planRow.title,
      status: planRow.status as DatePlanStatus,
      startsAt: planRow.starts_at,
      endsAt: planRow.ends_at,
      transportMode: planRow.transport_mode,
      budgetVnd: planRow.budget_vnd,
      stopCount: stopRows?.length ?? 0,
      stops: (stopRows ?? []).map((row) => ({
        id: row.id,
        sequence: row.sequence,
        placeName: row.place_name_snapshot,
        placeAddress: row.place_address_snapshot,
        startsAt: row.starts_at,
        endsAt: row.ends_at,
        durationMinutes: row.duration_minutes,
        travelFromPreviousMinutes: row.travel_from_previous_minutes,
        distanceFromPreviousM: row.distance_from_previous_m,
        notes: row.notes,
      })),
    },
  };
}

export async function updateDatePlanStatus(
  planId: string,
  status: DatePlanStatus,
): Promise<{ error?: string }> {
  const { error } = await supabase.rpc('update_date_plan_status', {
    p_plan_id: planId,
    p_new_status: status,
  });
  if (error) {
    return { error: `Không cập nhật được trạng thái: ${error.message}` };
  }
  return {};
}
