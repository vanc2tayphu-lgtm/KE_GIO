create table public.kg_teachers (
 code text primary key, name text not null, subject text not null,
 user_id uuid unique references auth.users(id) on delete set null,
 manager boolean not null default false
);
create table public.kg_weeks (
 starts date primary key, number int unique, note text not null default '',
 check (extract(isodow from starts)=1)
);
insert into public.kg_weeks
select date '2026-09-07'+7*i,
 case when i<21 then i+1 when i between 23 and 36 then i-1 end,
 case when i in (21,22) then 'Dự kiến nghỉ Tết ÂL' when i=37 then 'Tổng kết' else '' end
from generate_series(0,37) i;

create table public.kg_reports (
 teacher text references public.kg_teachers(code), month text,
 revision integer not null, updated_at timestamptz not null default now(),
 body jsonb not null, primary key(teacher,month)
);
alter table public.kg_teachers enable row level security;
alter table public.kg_reports enable row level security;
alter table public.kg_weeks enable row level security;

create function public.kg_manager() returns boolean language sql stable security definer
set search_path='' as $$
 select exists(select from public.kg_teachers where user_id=auth.uid() and manager)
$$;
create policy directory on public.kg_teachers for select to authenticated
 using (user_id=auth.uid() or public.kg_manager());
create policy calendar on public.kg_weeks for select to authenticated using(true);
create policy reports on public.kg_reports for select to authenticated
 using (public.kg_manager() or teacher in (select code from public.kg_teachers where user_id=auth.uid()));

create function public.kg_hours(x text) returns numeric language plpgsql immutable
set search_path='' as $$
begin
 if coalesce(x,'')='' then return 0; end if;
 if x !~ '^[0-9]{1,3}([.][0-9]{1,4})?$' then raise exception 'Số tiết không hợp lệ'; end if;
 return x::numeric;
end $$;

create function public.kg_save(p_month text,p_revision int,p_body jsonb)
returns int language plpgsql security definer set search_path='' as $$
declare who text; item jsonb; result int; expected int;
begin
 select code into strict who from public.kg_teachers where user_id=auth.uid();
 select count(*) into expected from public.kg_weeks where to_char(starts,'YYYY-MM')=p_month;
 if expected=0 or p_revision is null or p_revision<0
 or jsonb_array_length(p_body->'entries') is distinct from expected
 or jsonb_typeof(p_body->'allowances') is distinct from 'array'
 or jsonb_typeof(p_body->'timetable') is distinct from 'array'
 or p_body#>>'{profile,weeklyNorm}' is null
 or (select count(distinct e->>'start') from jsonb_array_elements(p_body->'entries') e
 join public.kg_weeks w on to_char(w.starts,'YYYY-MM-DD')=e->>'start'
 where to_char(w.starts,'YYYY-MM')=p_month and e->>'status' in ('teaching','holiday','no_report')
 and (w.number is not null or e->>'status'<>'teaching'))<>expected
 then raise exception 'Kỳ hoặc danh sách tuần không hợp lệ'; end if;
 perform public.kg_hours(p_body#>>'{profile,weeklyNorm}');
 for item in select * from jsonb_array_elements(p_body->'entries') loop
   perform public.kg_hours(item->>'regular'),public.kg_hours(item->>'extra'),public.kg_hours(item->>'reduction');
 end loop;
 for item in select * from jsonb_array_elements(p_body->'allowances') loop
   perform public.kg_hours(item->>'periods');
 end loop;
 if p_revision=0 then
   insert into public.kg_reports(teacher,month,revision,body) values(who,p_month,1,p_body)
   on conflict do nothing returning revision into result;
 else
   update public.kg_reports set body=p_body,revision=revision+1,updated_at=now()
   where teacher=who and month=p_month and revision=p_revision returning revision into result;
 end if;
 if result is null then raise exception 'Bảng kê đã thay đổi. Tải lại bản trên máy chủ trước khi lưu.'; end if;
 return result;
end $$;

create view public.kg_weekly with (security_invoker=true) as
select r.teacher,r.month,w.starts,w.number,e->>'status' as status,
 case when e->>'status'='teaching' then public.kg_hours(e->>'regular')+public.kg_hours(e->>'extra') else 0 end actual,
 case when e->>'status'='teaching' then greatest(0,public.kg_hours(r.body#>>'{profile,weeklyNorm}')-
 public.kg_hours(e->>'reduction')-coalesce((select sum(public.kg_hours(a->>'periods'))
 from jsonb_array_elements(r.body->'allowances') a),0)) else 0 end required
from public.kg_reports r cross join lateral jsonb_array_elements(r.body->'entries') e
join public.kg_weeks w on to_char(w.starts,'YYYY-MM-DD')=e->>'start';

create view public.kg_monthly with (security_invoker=true) as
select teacher,month,sum(actual) actual,sum(required) required,
 greatest(sum(actual-required),0) surplus,greatest(sum(required-actual),0) shortage
from public.kg_weekly group by teacher,month;

revoke all on public.kg_teachers,public.kg_weeks,public.kg_reports,public.kg_weekly,public.kg_monthly from public,anon,authenticated;
grant select on public.kg_teachers,public.kg_weeks,public.kg_reports,public.kg_weekly,public.kg_monthly to authenticated;
revoke execute on function public.kg_manager(),public.kg_hours(text),public.kg_save(text,int,jsonb) from public,anon;
grant execute on function public.kg_manager(),public.kg_hours(text),public.kg_save(text,int,jsonb) to authenticated;
