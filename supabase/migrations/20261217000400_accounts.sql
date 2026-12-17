alter table public.kg_teachers add column if not exists login_code text;
update public.kg_teachers t set login_code=upper(split_part(u.email,'@',1))
from auth.users u where t.user_id=u.id and t.login_code is null
and u.email ~ '^tp[0-9]+@kegio[.]tayphu[.]invalid$';
update public.kg_teachers set login_code='TP999' where code='Admin' and login_code is null;
create unique index if not exists kg_login_unique on public.kg_teachers(upper(login_code));
create table if not exists kg_private.account_events(
  at_time timestamptz default now(), actor uuid not null, operation text not null,
  teacher text not null, account uuid not null
);
revoke all on kg_private.account_events from public,anon,authenticated;
alter table kg_private.account_events enable row level security;

-- This helper receives only a bcrypt hash. It is never exposed to the Data API.
create or replace function kg_private.issue(p_login text,p_hash text)
returns uuid language plpgsql security definer set search_path='' as $$
declare uid uuid:=gen_random_uuid(); addr text:=lower(p_login)||'@kegio.tayphu.invalid';
begin
  insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,
    raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,
    email_change_token_new,email_change,email_change_token_current,reauthentication_token,phone_change,phone_change_token)
  values('00000000-0000-0000-0000-000000000000',uid,'authenticated','authenticated',addr,p_hash,now(),
    '{"provider":"email","providers":["email"],"kg_enrolled":true}'::jsonb,'{}'::jsonb,now(),now(),'','','','','','','','');
  insert into auth.identities(id,user_id,provider_id,identity_data,provider,created_at,updated_at)
  values(gen_random_uuid(),uid,uid::text,jsonb_build_object('sub',uid::text,'email',addr,
    'email_verified',true,'phone_verified',false),'email',now(),now());
  return uid;
end $$;
revoke all on function kg_private.issue(text,text) from public,anon,authenticated;

create or replace function public.kg_account(
  p_action text,p_login text,p_expected uuid default null,p_secret text default null,
  p_name text default null,p_subject text default null
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
  target public.kg_teachers%rowtype;
  actor uuid:=auth.uid();
  uid uuid;
  digest text;
begin
  if not exists(select from public.kg_teachers where user_id=actor and manager and code='Admin'
    and login_code='TP999') or public.kg_initial() then
    raise exception 'Chỉ quản trị viên được quản lý tài khoản.' using errcode='42501';
  end if;
  if p_action is null or p_action not in ('create','reissue','reset','delete')
    or p_login is null or p_login !~ '^TP[0-9]{3,8}$' or p_login='TP999'
    then raise exception 'Mã hoặc thao tác không hợp lệ.'; end if;
  select * into target from public.kg_teachers where login_code=p_login for update;
  if p_action='create' then
    if found then raise exception 'Mã đã có hồ sơ. Hãy chọn hồ sơ trong danh sách.'; end if;
    if coalesce(length(trim(p_name)),0) not between 1 and 120 or length(coalesce(p_subject,''))>100
      then raise exception 'Kiểm tra họ tên và môn dạy.'; end if;
    insert into public.kg_teachers(code,login_code,name,subject)
      values(gen_random_uuid()::text,p_login,trim(p_name),trim(coalesce(p_subject,''))) returning * into target;
  elsif not found or target.manager or target.code='Admin' or target.user_id=actor
    or target.user_id is distinct from p_expected then
    raise exception 'Hồ sơ đã thay đổi hoặc được bảo vệ. Tải lại danh sách.';
  end if;
  if (p_action in ('create','reissue')) <> (target.user_id is null) then
    raise exception 'Trạng thái tài khoản đã thay đổi.';
  end if;
  uid:=target.user_id;
  if uid is not null and not exists(select from auth.users u where u.id=uid
    and u.email=lower(p_login)||'@kegio.tayphu.invalid') then
    raise exception 'Tài khoản không khớp hồ sơ.';
  end if;
  if p_action<>'delete' then
    if p_secret is null or octet_length(p_secret) not between 8 and 72 then
      raise exception 'Mật khẩu không hợp lệ.'; end if;
    digest:=extensions.crypt(p_secret,extensions.gen_salt('bf',10));
  end if;
  if p_action in ('create','reissue') then
    uid:=kg_private.issue(p_login,digest);
    update public.kg_teachers set user_id=uid where code=target.code;
  elsif p_action='reset' then
    update auth.users set encrypted_password=digest,updated_at=now(),recovery_token='' where id=uid;
    delete from auth.sessions where user_id=uid;
  else
    -- The FK on kg_teachers.user_id clears the link, preserving all reports.
    delete from auth.users where id=uid;
  end if;
  insert into kg_private.account_events(actor,operation,teacher,account)
    values(actor,p_action,target.code,uid);
  return jsonb_build_object('ok',true,'login',p_login);
exception when unique_violation then raise exception 'Mã đăng nhập đã được sử dụng.';
end $$;
revoke execute on function public.kg_account(text,text,uuid,text,text,text) from public,anon;
grant execute on function public.kg_account(text,text,uuid,text,text,text) to authenticated;
