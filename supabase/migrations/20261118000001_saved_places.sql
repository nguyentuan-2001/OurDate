-- Milestone 4 — M4-009: lưu địa điểm yêu thích.
-- Tham chiếu: docs/DATABASE_SCHEMA.md mục 3.8.
--
-- Khác với mục 3.8 (chỉ có provider + provider_place_id + note): thêm 4
-- cột snapshot hiển thị (name/formatted_address/latitude/longitude).
-- Lý do: nguồn dữ liệu hiện tại là OpenStreetMap (xem BUG-012), gọi lại
-- Nominatim cho từng địa điểm đã lưu chỉ để hiển thị danh sách sẽ vi phạm
-- chính sách dùng nhẹ của họ (tối đa 1 request/giây, không bulk). Lưu
-- snapshot tối thiểu (không lưu ảnh/rating vì OSM không có) để hiển thị
-- được ngay mà không cần gọi lại provider mỗi lần mở danh sách yêu thích.

create table if not exists public.saved_places (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples (id) on delete cascade,
  provider text not null,
  provider_place_id text not null,
  name text not null,
  formatted_address text not null,
  latitude double precision not null,
  longitude double precision not null,
  saved_by uuid not null references auth.users (id),
  note text,
  created_at timestamptz not null default now(),
  unique (couple_id, provider, provider_place_id)
);

create index if not exists saved_places_couple_id_idx on public.saved_places (couple_id, created_at desc);

alter table public.saved_places enable row level security;

-- Dùng lại helper is_couple_member đã tạo ở migration RLS (M2-003).
drop policy if exists saved_places_member_select on public.saved_places;
create policy saved_places_member_select
  on public.saved_places for select
  using (public.is_couple_member(couple_id, auth.uid()));

drop policy if exists saved_places_member_insert on public.saved_places;
create policy saved_places_member_insert
  on public.saved_places for insert
  with check (public.is_couple_member(couple_id, auth.uid()) and saved_by = auth.uid());

drop policy if exists saved_places_member_delete on public.saved_places;
create policy saved_places_member_delete
  on public.saved_places for delete
  using (public.is_couple_member(couple_id, auth.uid()));
