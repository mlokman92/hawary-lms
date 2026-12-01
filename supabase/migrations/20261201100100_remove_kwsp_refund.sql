-- ============================================================================
-- Taking a KWSP refund letter back, by an admin — signed or not, which is how a
-- signed one with a mistake in it is corrected. The page asks first: the
-- signature goes with it.
-- ============================================================================
create or replace function public.remove_kwsp_refund(_student_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    raise exception 'You must be signed in';
  end if;

  delete from public.student_kwsp_refunds r
   where r.student_id = _student_id
     and app.is_admin(r.academy_id);
  if not found then raise exception 'Refund letter not found'; end if;
end;
$$;

revoke execute on function public.remove_kwsp_refund(uuid) from public, anon;
grant  execute on function public.remove_kwsp_refund(uuid) to authenticated;
