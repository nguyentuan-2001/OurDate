-- Milestone 7 — M7-005: cho phép người dùng tự đổi trạng thái lịch trình
-- đã lưu (đánh dấu "đã hoàn thành"/"huỷ"). `date_plans` chỉ có policy
-- select (xem migration 20261127000001_date_plans.sql) — việc ghi phải qua
-- RPC riêng, không mở policy update trực tiếp cho client.
--
-- Đơn giản hoá có chủ đích: không kiểm tra `version` (optimistic concurrency)
-- ở hàm này — đổi trạng thái là thao tác 1 trường, last-write-wins chấp
-- nhận được cho app 2 người dùng. Nếu sau này có luồng chỉnh sửa nhiều
-- trường cùng lúc (M7-003), cần bổ sung kiểm tra version riêng.

create or replace function public.update_date_plan_status(
  p_plan_id uuid,
  p_new_status text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_couple_id uuid;
begin
  if p_new_status not in ('draft', 'pending_confirmation', 'confirmed', 'completed', 'cancelled') then
    raise exception 'invalid_status';
  end if;

  select couple_id into v_couple_id from public.date_plans where id = p_plan_id;
  if v_couple_id is null then
    raise exception 'plan_not_found';
  end if;
  if not public.is_couple_member(v_couple_id, auth.uid()) then
    raise exception 'not_couple_member';
  end if;

  update public.date_plans
  set status = p_new_status, version = version + 1, updated_at = now()
  where id = p_plan_id;
end;
$$;

grant execute on function public.update_date_plan_status to authenticated;
