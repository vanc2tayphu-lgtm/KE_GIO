const {PGlite}=require('@electric-sql/pglite');
const fs=require('node:fs');
const assert=require('node:assert/strict');

async function test(){
 const db=new PGlite();
 const run=sql=>db.exec(sql);
 const one=async(sql,args)=>Object.values((await db.query(sql,args)).rows[0])[0];
 await run(`create role anon; create role authenticated;
 create schema auth; create table auth.users(id uuid primary key,encrypted_password text,
 instance_id uuid,aud text,role text,email text unique,email_confirmed_at timestamp,
 raw_app_meta_data jsonb,raw_user_meta_data jsonb,created_at timestamp,updated_at timestamp,
 confirmation_token text,recovery_token text,email_change_token_new text,email_change text,
 email_change_token_current text,reauthentication_token text,phone_change text,phone_change_token text);
 create table auth.identities(id uuid,user_id uuid references auth.users on delete cascade,provider_id text,
 identity_data jsonb,provider text,created_at timestamp,updated_at timestamp);
 create table auth.sessions(user_id uuid);
 create schema extensions;
 create function extensions.gen_salt(text,int) returns text language sql as $$select 'test'::text$$;
 create function extensions.crypt(text,text) returns text language sql as $$select md5($1)$$;
 create function auth.uid() returns uuid language sql as $$ select current_setting('kg.uid')::uuid $$;
 grant usage on schema auth to authenticated;`);
 await run(fs.readFileSync('supabase/migrations/20261217000100_ke_gio.sql','utf8'));
 await run(fs.readFileSync('supabase/migrations/20261217000200_kg_initial.sql','utf8'));
 assert.equal(await one('select count(number)::int from kg_weeks'),35);
 if(fs.existsSync('supabase/seed.private.sql')){
   await run('begin');
   await run(fs.readFileSync('supabase/seed.private.sql','utf8'));
   assert.equal(await one('select count(*)::int from kg_teachers'),63);
   await run('rollback');
 }
 const ids=[1,2,3].map(n=>'00000000-0000-0000-0000-00000000000'+n);
 for(const [i,id] of ids.entries()) await run(`insert into auth.users values('${id}');
 insert into kg_teachers values ('t${i}','Test','Math','${id}',${i===2});`);
 await run(`update auth.users set encrypted_password='temporary' where id='${ids[0]}';
 insert into kg_private.initial_password values('${ids[0]}',md5('temporary'));
 set role authenticated; set kg.uid='${ids[0]}'`);
 const data={profile:{weeklyNorm:19},timetable:[],allowances:[{periods:2}],
 entries:['07','14','21','28'].map(day=>({start:'2026-09-'+day,status:'teaching',regular:18,extra:1}))};
 const save=rev=>one("select kg_save('2026-09',$1,$2)",[rev,JSON.stringify(data)]);
 assert.equal(await one('select kg_initial()'),true);
 await assert.rejects(save(0),/đổi mật khẩu/);
 await run('reset role');
 await run(fs.readFileSync('supabase/migrations/20261217000300_optional_teacher_password.sql','utf8'));
 await run('set role authenticated');
 assert.equal(await one('select kg_initial()'),false);
 await run('begin');
 assert.equal(await save(0),1);
 await run('rollback');
 await run(`reset role; update kg_teachers set manager=true where code='t0'; set role authenticated`);
 assert.equal(await one('select kg_initial()'),true);
 await assert.rejects(save(0),/đổi mật khẩu/);
 await run(`reset role; update kg_teachers set manager=false where code='t0'; set role authenticated`);
 await run(`reset role; update auth.users set encrypted_password='changed' where id='${ids[0]}'; set role authenticated`);
 assert.equal(await one('select kg_initial()'),false);
 assert.equal(await save(0),1);
 await assert.rejects(save(0),/đã thay đổi/);
 assert.equal(await save(1),2);
 await assert.rejects(save(1),/đã thay đổi/);
 assert.equal(await one('select surplus::int from kg_monthly'),8);
 assert.equal(await one('select count(*)::int from kg_weekly'),4);
 data.entries[0].regular=-1;
 await assert.rejects(save(2),/không hợp lệ/);
 data.entries.pop();
 await assert.rejects(save(2),/không hợp lệ/);
 await assert.rejects(run('update kg_teachers set manager=true'),/permission denied/);
 await run(`set kg.uid='${ids[1]}'`);
 for(const table of ['kg_reports','kg_weekly','kg_monthly']) assert.equal(await one('select count(*)::int from '+table),0);
 await run(`set kg.uid='${ids[2]}'`);
 assert.equal(await one('select count(*)::int from kg_monthly'),1);
 await run(`reset role; update kg_teachers set code='Admin' where code='t2';
 update auth.users set email='tp101@kegio.tayphu.invalid' where id='${ids[0]}'`);
 await run(fs.readFileSync('supabase/migrations/20261217000400_accounts.sql','utf8'));
 const account=(action,login,id=null)=>one("select kg_account($1,$2,$3,'test-new-secret','Test','Math')",[action,login,id]);
 await run(`set role authenticated;set kg.uid='${ids[1]}'`);
 await assert.rejects(account('create','TP505'),/quản trị viên/);
 await run(`set kg.uid='${ids[2]}'`);
 assert.equal((await account('create','TP505')).ok,true);
 await assert.rejects(account('create','TP505'),/đã có/);
 await assert.rejects(account('delete','TP999',ids[2]),/không hợp lệ/);
 await assert.rejects(account('delete','TP101',ids[1]),/thay đổi/);
 await account('reset','TP101',ids[0]);
 await account('delete','TP101',ids[0]);
 assert.equal(await one("select user_id from kg_teachers where code='t0'"),null);
 assert.equal(await one('select count(*)::int from kg_monthly'),1);
 await account('reissue','TP101');
 const uid=await one("select user_id from kg_teachers where code='t0'");
 assert.notEqual(uid,ids[0]);
 await run(`set kg.uid='${uid}'`);
 assert.equal(await one('select surplus::int from kg_monthly'),8);
 await run('set role anon');
 await assert.rejects(account('create','TP507'),/permission denied/);
 await assert.rejects(save(0),/permission denied/);
 await db.close();
 console.log('PostgreSQL: calendar, revisions, validation, totals, RLS OK');
}
test().catch(e=>{console.error(e.message);process.exitCode=1});
