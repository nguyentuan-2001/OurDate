-- Milestone 6 — M6-012: lưu lịch trình (draft) sau khi bộ lập lịch trình xác
-- định (src/features/planner/generateItinerary.ts) sinh ra.
-- Tham chiếu: docs/DATABASE_SCHEMA.md mục 3.9 (date_plans), 3.10 (itinerary_stops).
--
-- Khác biệt so với DATABASE_SCHEMA.md (đã ghi nhận, mức độ nhỏ, tự quyết theo
-- CLAUDE.md vì không đổi phạm vi sản phẩm):
-- 1. Cột tiền dùng hậu tố `_vnd` (bigint, đơn vị đồng) thay vì `_minor` —
--    khớp quy ước đã dùng từ M3 (`couple_preferences.default_budget_vnd`),
--    không thêm tầng "minor unit" mới chỉ dùng ở 2 cột này.
-- 2. `created_by`/`updated_by` tham chiếu thẳng `auth.users(id)` thay vì
--    `public.profiles` — khớp quy ước đã dùng ở mọi migration trước
--    (private_places.user_id, saved_places.saved_by...).
--
-- Chỉ tạo RPC `save_date_plan` để ghi (không có policy insert trực tiếp cho
-- client) — theo đúng mẫu đã dùng cho create_couple/create_couple_invitation:
-- ghi nguyên tử (plan + toàn bộ stops trong 1 transaction), tránh ghi dở dang
-- nếu phần stops lỗi giữa chừng. Policy select đã có sẵn để dùng cho M7
-- (danh sách lịch trình) sau này.
--
-- LƯU Ý RIÊNG TƯ: nếu lịch trình có "đón người yêu" (M6-006, BUG-016), chặng
-- đó được tạo với place_address_snapshot RỖNG ở phía client
-- (generateItinerary.ts) — migration này không tự thêm địa chỉ nhà riêng vào
-- đâu cả, chỉ lưu đúng những gì client gửi lên.

create table if not exists public.date_plans (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples (id) on delete cascade,
  created_by uuid not null references auth.users (id),
  title text not null,
  status text not null default 'draft'
    check (status in ('draft', 'pending_confirmation', 'confirmed', 'completed', 'cancelled')),
  starts_at timestamptz not null,
  ends_at timestamptz,
  timezone text not null default 'Asia/Ho_Chi_Minh',
  budget_vnd bigint,
  estimated_total_vnd bigint,
  currency text not null default 'VND',
  transport_mode text not null
    check (transport_mode in ('DRIVE', 'TWO_WHEELER', 'WALK', 'TRANSIT')),
  origin_type text not null
    check (origin_type in ('current_location', 'selected_place', 'private_location')),
  origin_place_id text,
  origin_private_location_id uuid references public.private_places (id) on delete set null,
  preferences_snapshot jsonb not null default '{}'::jsonb,
  generation_source text not null default 'manual'
    check (generation_source in ('manual', 'ai_assisted')),
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists date_plans_couple_id_idx on public.date_plans (couple_id, starts_at desc);

create table if not exists public.itinerary_stops (
  id uuid primary key default gen_random_uuid(),
  date_plan_id uuid not null references public.date_plans (id) on delete cascade,
  sequence integer not null,
  provider text,
  provider_place_id text,
  place_name_snapshot text not null,
  place_address_snapshot text,
  starts_at timestamptz,
  ends_at timestamptz,
  duration_minutes integer,
  travel_from_previous_minutes integer,
  distance_from_previous_m integer,
  estimated_cost_vnd bigint,
  currency text,
  notes text,
  data_source text,
  data_fetched_at timestamptz,
  unique (date_plan_id, sequence)
);

create index if not exists itinerary_stops_date_plan_id_idx on public.itinerary_stops (date_plan_id, sequence);

alter table public.date_plans enable row level security;
alter table public.itinerary_stops enable row level security;

-- Chỉ có policy select (đọc) — ghi chỉ qua RPC save_date_plan (security
-- definer) bên dưới, giống mẫu couple_members/couple_invitations.
drop policy if exists date_plans_member_select on public.date_plans;
create policy date_plans_member_select
  on public.date_plans for select
  using (public.is_couple_member(couple_id, auth.uid()));

drop policy if exists itinerary_stops_member_select on public.itinerary_stops;
create policy itinerary_stops_member_select
  on public.itinerary_stops for select
  using (
    exists (
      select 1 from public.date_plans dp
      where dp.id = itinerary_stops.date_plan_id
        and public.is_couple_member(dp.couple_id, auth.uid())
    )
  );

-- Lưu lịch trình nguyên tử: 1 date_plan + toàn bộ itinerary_stops.
-- p_stops là mảng jsonb, mỗi phần tử có các khoá:
--   provider, providerPlaceId, placeName, placeAddress, startsAt, endsAt,
--   durationMinutes, travelFromPreviousMinutes, distanceFromPreviousM,
--   notes, dataSource.
create or replace function public.save_date_plan(
  p_couple_id uuid,
  p_title text,
  p_starts_at timestamptz,
  p_ends_at timestamptz,
  p_timezone text,
  p_budget_vnd bigint,
  p_estimated_total_vnd bigint,
  p_transport_mode text,
  p_origin_type text,
  p_origin_place_id text,
  p_origin_private_location_id uuid,
  p_preferences_snapshot jsonb,
  p_generation_source text,
  p_stops jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_plan_id uuid;
  v_stop jsonb;
  v_sequence integer := 1;
begin
  if not public.is_couple_member(p_couple_id, auth.uid()) then
    raise exception 'not_couple_member';
  end if;

  if p_origin_private_location_id is not null then
    if not exists (
      select 1 from public.private_places
      where id = p_origin_private_location_id and user_id = auth.uid()
    ) then
      raise exception 'origin_private_location_not_owned';
    end if;
  end if;

  insert into public.date_plans (
    couple_id, created_by, title, status, starts_at, ends_at, timezone,
    budget_vnd, estimated_total_vnd, currency, transport_mode,
    origin_type, origin_place_id, origin_private_location_id,
    preferences_snapshot, generation_source
  ) values (
    p_couple_id, auth.uid(), p_title, 'draft', p_starts_at, p_ends_at, p_timezone,
    p_budget_vnd, p_estimated_total_vnd, 'VND', p_transport_mode,
    p_origin_type, p_origin_place_id, p_origin_private_location_id,
    p_preferences_snapshot, p_generation_source
  )
  returning id into v_plan_id;

  for v_stop in select * from jsonb_array_elements(p_stops)
  loop
    insert into public.itinerary_stops (
      date_plan_id, sequence, provider, provider_place_id,
      place_name_snapshot, place_address_snapshot,
      starts_at, ends_at, duration_minutes,
      travel_from_previous_minutes, distance_from_previous_m,
      notes, data_source, data_fetched_at
    ) values (
      v_plan_id, v_sequence,
      v_stop ->> 'provider', v_stop ->> 'providerPlaceId',
      v_stop ->> 'placeName', nullif(v_stop ->> 'placeAddress', ''),
      (v_stop ->> 'startsAt')::timestamptz, (v_stop ->> 'endsAt')::timestamptz,
      (v_stop ->> 'durationMinutes')::integer,
      (v_stop ->> 'travelFromPreviousMinutes')::integer,
      (v_stop ->> 'distanceFromPreviousM')::integer,
      v_stop ->> 'notes', v_stop ->> 'dataSource', now()
    );
    v_sequence := v_sequence + 1;
  end loop;

  return v_plan_id;
end;
$$;

grant execute on function public.save_date_plan to authenticated;
