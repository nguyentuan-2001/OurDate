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
  notes: string | null;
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
  notes: string | null;
  stops: DatePlanStopDetail[];
};

export async function listDatePlans(coupleId: string): Promise<{ plans?: DatePlanSummary[]; error?: string }> {
  const { data, error } = await supabase
    .from('date_plans')
    .select('id, title, status, starts_at, ends_at, transport_mode, notes, itinerary_stops(count)')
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
    notes: row.notes as string | null,
  }));

  return { plans };
}

export async function getDatePlanDetail(planId: string): Promise<{ plan?: DatePlanDetail; error?: string }> {
  const { data: planRow, error: planError } = await supabase
    .from('date_plans')
    .select('id, title, status, starts_at, ends_at, transport_mode, budget_vnd, notes')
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
      notes: planRow.notes,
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

// M7-007: ghi chú buổi hẹn — 1 trường text tự do cho cả lịch trình, ghi
// qua RPC riêng (giống updateDatePlanStatus), không có policy update trực
// tiếp cho client.
export async function updateDatePlanNotes(planId: string, notes: string): Promise<{ error?: string }> {
  const { error } = await supabase.rpc('update_date_plan_notes', {
    p_plan_id: planId,
    p_notes: notes,
  });
  if (error) {
    return { error: `Không lưu được ghi chú: ${error.message}` };
  }
  return {};
}

// M7-002: Realtime — khi một người tạo/sửa lịch trình, người còn lại thấy
// thay đổi gần như tức thời (nếu đang mở đúng màn hình đó), không cần tự tải
// lại. Nếu kênh realtime mất kết nối, màn hình vẫn dùng được bình thường —
// dữ liệu đã tải lúc mở màn hình, và có thể tải lại thủ công qua nút "Thử
// lại" khi có lỗi (xem dates.tsx/date-plan-detail.tsx).
//
// Dùng filter RLS sẵn có (date_plans_member_select/itinerary_stops_member_select,
// xem 20261127000001_date_plans.sql) — Realtime Postgres Changes tự áp dụng
// các policy này cho từng người đăng ký kênh, người không thuộc Couple sẽ
// không nhận được sự kiện nào dù không lọc theo couple_id ở itinerary_stops.
function debounce(fn: () => void, delayMs: number): () => void {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(fn, delayMs);
  };
}

export function subscribeToDatePlanList(coupleId: string, onChange: () => void): () => void {
  const debounced = debounce(onChange, 400);
  const channel = supabase
    .channel(`date-plans-list-${coupleId}`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'date_plans', filter: `couple_id=eq.${coupleId}` },
      debounced,
    )
    .on('postgres_changes', { event: '*', schema: 'public', table: 'itinerary_stops' }, debounced)
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export function subscribeToDatePlanDetail(planId: string, onChange: () => void): () => void {
  const debounced = debounce(onChange, 400);
  const channel = supabase
    .channel(`date-plan-detail-${planId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'date_plans', filter: `id=eq.${planId}` }, debounced)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'itinerary_stops', filter: `date_plan_id=eq.${planId}` },
      debounced,
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
