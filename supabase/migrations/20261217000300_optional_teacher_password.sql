create or replace function public.kg_initial() returns boolean language sql stable
security definer set search_path='' as $$
  select exists (
    select from kg_private.initial_password i join auth.users u on u.id=i.uid
    where i.uid=auth.uid() and i.fingerprint=md5(u.encrypted_password)
    and not exists (
      select from public.kg_teachers t where t.user_id=i.uid and not t.manager
    )
  )
$$;
revoke execute on function public.kg_initial() from public,anon;
grant execute on function public.kg_initial() to authenticated;
