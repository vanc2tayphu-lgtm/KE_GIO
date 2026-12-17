create schema if not exists kg_private;
revoke all on schema kg_private from public, anon, authenticated;
create table kg_private.initial_password (
  uid uuid primary key references auth.users(id) on delete cascade,
  fingerprint text not null
);
revoke all on kg_private.initial_password from public, anon, authenticated;
create function public.kg_initial() returns boolean language sql stable
security definer set search_path='' as $$
  select exists(select from kg_private.initial_password i join auth.users u on u.id=i.uid
    where i.uid=auth.uid() and i.fingerprint=md5(u.encrypted_password))
$$;
revoke execute on function public.kg_initial() from public,anon;
grant execute on function public.kg_initial() to authenticated;
create policy changed_password on public.kg_reports as restrictive for select
to authenticated using (not public.kg_initial());
create policy changed_password on public.kg_teachers as restrictive for select
to authenticated using (not public.kg_initial());
create function kg_private.check_password() returns trigger language plpgsql
security definer set search_path='' as $$
begin
  if public.kg_initial() then raise exception 'Cần đổi mật khẩu tạm'; end if;
  return new;
end $$;
create trigger kg_require_change before insert or update on public.kg_reports
for each row execute function kg_private.check_password();
