// Local administrator-only batch. Never include in the web build.
const fs=require('node:fs');
const bcrypt=require('bcryptjs');
const password=process.env.KG_INITIAL_PASSWORD;
if(!password || password.length<8) throw Error('Missing initial password');
const source=fs.readFileSync('public/app.js','utf8').match(/const rawTeacherSeed = \[([\s\S]*?)\];/)[1];
const people=[...source.matchAll(/code: "(\d{6})"[^\n]*?loginCode: "(TP\d+)"/g)];
if(people.length!==62 || new Set(people.map(x=>x[2])).size!==62) throw Error('Check directory');
const values=people.map(([,code,login])=>`('${code}','${login.toLowerCase()}@kegio.tayphu.invalid','${bcrypt.hashSync(password,10).replace('$2b$','$2a$')}')`).join(',\n');
const migration=fs.readFileSync('supabase/migrations/20261217000200_kg_initial.sql','utf8');
const sql=`begin;
${migration}
create temporary table kg_batch (code text primary key, email text unique, pw text, uid uuid default gen_random_uuid()) on commit drop;
insert into kg_batch(code,email,pw) values
${values};
do $$
begin
  if (select count(*) from kg_batch b join public.kg_teachers t using(code)
    where t.user_id is null and not t.manager and not exists
      (select from auth.users u where lower(u.email)=b.email))<>62
  then raise exception 'Check existing users before provisioning'; end if;
end $$;
insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,
raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,
email_change_token_new,email_change,email_change_token_current,reauthentication_token,phone_change,phone_change_token)
select '00000000-0000-0000-0000-000000000000',uid,'authenticated','authenticated',email,pw,now(),
'{"provider":"email","providers":["email"],"kg_enrolled":true}'::jsonb,'{}'::jsonb,now(),now(),'','','','','','','','' from kg_batch;
insert into auth.identities(id,user_id,provider_id,identity_data,provider,created_at,updated_at)
select gen_random_uuid(),uid,uid::text,jsonb_build_object('sub',uid::text,'email',email,'email_verified',true,'phone_verified',false),'email',now(),now() from kg_batch;
insert into kg_private.initial_password select uid,md5(pw) from kg_batch;
update public.kg_teachers t set user_id=b.uid from kg_batch b where t.code=b.code and t.user_id is null and not t.manager;
commit;
select count(*) as linked, count(*) filter(where t.manager) as managers,
count(*) filter(where i.fingerprint=md5(u.encrypted_password)) as pending,
(select count(*) from auth.users) as total_accounts
from public.kg_teachers t join auth.users u on t.user_id=u.id
join kg_private.initial_password i on i.uid=u.id join auth.identities a on a.user_id=u.id and a.provider='email';`;
fs.writeFileSync('supabase/accounts.private.sql',sql,{flag:'wx',mode:0o600});
