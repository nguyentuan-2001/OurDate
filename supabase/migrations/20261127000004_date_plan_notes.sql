-- Milestone 7 — M7-007: ghi chú buổi hẹn (PRODUCT_SPEC.md mục 6 "lưu yêu
-- thích & lịch sử... ghi chú ngắn"; UI_DESIGN_SPEC.md màn Chi tiết buổi hẹn
-- có trường "ghi chú"). Một trường text tự do trên cả lịch trình, không
-- gắn với một chặng (stop) cụ thể — dùng để ghi lại cảm nhận/lưu ý chung
-- sau (hoặc trước) buổi hẹn.
--
-- Cùng mẫu bảo mật với update_date_plan_status (20261127000002): không có
-- policy update trực tiếp cho client, chỉ ghi qua RPC security definer.
-- Đơn giản hoá có chủ đích: không kiểm tra `version` (optimistic
-- concurrency) — ghi chú là thao tác 1 trường, last-write-wins chấp nhận
-- được cho app 2 người dùng, giống quyết định đã ghi ở M7-005.

alter table public.date_plans add column if not exists notes text;

create or replace function public.update_date_plan_notes(
  p_plan_id uuid,
  p_notes text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_couple_id uuid;
begin
  if p_notes is not null and length(p_notes) > 2000 then
    raise exception 'notes_too_long';
  end if;

  select couple_id into v_couple_id from public.date_plans where id = p_plan_id;
  if v_couple_id is null then
    raise exception 'plan_not_found';
  end if;
  if not public.is_couple_member(v_couple_id, auth.uid()) then
    raise exception 'not_couple_member';
  end if;

  update public.date_plans
  set notes = nullif(trim(p_notes), ''), version = version + 1, updated_at = now()
  where id = p_plan_id;
end;
$$;

grant execute on function public.update_date_plan_notes to authenticated;
