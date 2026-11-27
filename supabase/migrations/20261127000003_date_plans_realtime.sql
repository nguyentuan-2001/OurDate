-- M7-002: bật Supabase Realtime cho date_plans/itinerary_stops để 2 thiết bị
-- thấy thay đổi lịch trình gần như tức thời (OUR_DATE_BLUEPRINT.md mục "Lưu
-- lịch trình trên Supabase" — "Khi một người tạo hoặc sửa lịch trình, người
-- còn lại thấy thay đổi").
--
-- Không cần policy/grant mới: RLS select đã có sẵn từ
-- 20261127000001_date_plans.sql (date_plans_member_select,
-- itinerary_stops_member_select) — Realtime Postgres Changes tự áp dụng đúng
-- các policy này cho từng subscriber, không phát sự kiện cho ai không thuộc
-- Couple đó (theo tài liệu Supabase Realtime hiện hành).

alter publication supabase_realtime add table public.date_plans;
alter publication supabase_realtime add table public.itinerary_stops;
