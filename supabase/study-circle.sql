-- Apply only to the BUJHI database. No access is inferred from editable auth metadata.
begin;
create schema if not exists study_circle_private;
revoke all on schema study_circle_private from public, anon, authenticated;
create table if not exists study_circle_private.groups (
 id uuid primary key default gen_random_uuid(), school_code text not null,
 school_name text not null, grade int not null check(grade between 6 and 10),
 teacher_id uuid not null references auth.users(id), teacher_name text not null,
 unique(school_code,grade), check(length(school_code) between 1 and 100)
);
create table if not exists study_circle_private.enrollments (
 user_id uuid primary key references auth.users(id) on delete cascade,
 group_id uuid not null references study_circle_private.groups(id) on delete cascade,
 verified_name text not null, alias text not null default ('Student ' || left(gen_random_uuid()::text,8)),
 created_at timestamptz not null default now()
);
create table if not exists study_circle_private.requests (
 user_id uuid primary key references auth.users(id) on delete cascade,
 school_name text not null, district text not null, grade int not null check(grade between 6 and 10),
 requested_at timestamptz not null default now()
);
create table if not exists study_circle_private.messages (
 id uuid primary key default gen_random_uuid(), group_id uuid not null references study_circle_private.groups(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,
 channel text not null check(channel in ('chat','chapter','notes','doubt','revision','challenge')),
 body text not null check(length(body) between 1 and 1200), anonymous boolean not null default false,
 hidden boolean not null default false, created_at timestamptz not null default now(),
 check(not anonymous or channel='doubt')
);
create index if not exists circle_messages_feed on study_circle_private.messages(group_id,channel,created_at desc);
create index if not exists circle_messages_author on study_circle_private.messages(author_id,created_at desc);
create table if not exists study_circle_private.reports (
 message_id uuid references study_circle_private.messages(id) on delete cascade,
 reporter_id uuid references auth.users(id) on delete cascade,
 reason text not null check(reason in ('bullying','privacy','spam','other')),
 created_at timestamptz not null default now(), resolved boolean not null default false,
 primary key(message_id,reporter_id)
);
create table if not exists study_circle_private.blocks (
 user_id uuid references auth.users(id) on delete cascade,
 blocked_id uuid references auth.users(id) on delete cascade,
 primary key(user_id,blocked_id), check(user_id<>blocked_id)
);
alter table study_circle_private.groups enable row level security;
alter table study_circle_private.enrollments enable row level security;
alter table study_circle_private.requests enable row level security;
alter table study_circle_private.messages enable row level security;
alter table study_circle_private.reports enable row level security;
alter table study_circle_private.blocks enable row level security;
revoke all on all tables in schema study_circle_private from public,anon,authenticated;
-- Trusted operator approves a school roster, not self-reported profile attributes.
create or replace function study_circle_private.approve_student(
 p_user uuid,p_school_code text,p_school_name text,p_grade int,p_teacher uuid,p_teacher_name text,p_student_name text
) returns uuid language plpgsql security invoker set search_path='' as $$
declare gid uuid;
begin
 if p_user=p_teacher or length(trim(p_student_name))=0 or length(trim(p_teacher_name))=0 then
  raise exception 'Invalid verified roster';
 end if;
 insert into study_circle_private.groups(school_code,school_name,grade,teacher_id,teacher_name)
 values(lower(trim(p_school_code)),trim(p_school_name),p_grade,p_teacher,trim(p_teacher_name))
 on conflict(school_code,grade) do nothing;
 select id into gid from study_circle_private.groups where school_code=lower(trim(p_school_code)) and grade=p_grade and teacher_id=p_teacher;
 if gid is null then raise exception 'Group already has a different supervisor; review assignment separately'; end if;
 insert into study_circle_private.enrollments(user_id,group_id,verified_name)
 values(p_user,gid,trim(p_student_name))
 on conflict(user_id) do update set group_id=excluded.group_id,verified_name=excluded.verified_name;
 delete from study_circle_private.requests where user_id=p_user;
 return gid;
end $$;
revoke all on function study_circle_private.approve_student(uuid,text,text,int,uuid,text,text) from public,anon,authenticated;

create or replace function study_circle_private.dispatch(p jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 uid uuid:=auth.uid(); op text:=p->>'action'; gid uuid; ch text:=coalesce(p->>'channel','chat');
 msg text; mid uuid; is_teacher boolean; target uuid; result jsonb; request_grade int;
begin
 if uid is null then raise exception 'Authentication required' using errcode='42501'; end if;
 if op='groups' then
  return jsonb_build_object('groups',coalesce((
   select jsonb_agg(jsonb_build_object('id',g.id,'school',g.school_name,'grade',g.grade,'teacher',g.teacher_name,
   'supervisor',g.teacher_id=uid,'members',(select count(*) from study_circle_private.enrollments e where e.group_id=g.id)))
   from study_circle_private.groups g where g.teacher_id=uid or exists(select 1 from study_circle_private.enrollments e where e.group_id=g.id and e.user_id=uid)
  ),'[]'::jsonb),'pending',exists(select 1 from study_circle_private.requests where user_id=uid));
 end if;
 if op='request' then
  if exists(select 1 from study_circle_private.enrollments where user_id=uid) then raise exception 'Already enrolled'; end if;
  if coalesce(length(trim(p->>'school')),0) not between 1 and 160 or coalesce(length(trim(p->>'district')),0) not between 1 and 100 or coalesce(p->>'grade','') !~ '^(6|7|8|9|10)$' then raise exception 'Invalid school or grade'; end if;
  request_grade:=(p->>'grade')::int;
  insert into study_circle_private.requests(user_id,school_name,district,grade) values(uid,trim(p->>'school'),trim(p->>'district'),request_grade)
  on conflict(user_id) do update set school_name=excluded.school_name,district=excluded.district,grade=excluded.grade,requested_at=now()
  where study_circle_private.requests.requested_at<now()-interval '1 minute';
  return jsonb_build_object('ok',true);
 end if;
 gid:=(p->>'group')::uuid;
 select g.teacher_id=uid into is_teacher from study_circle_private.groups g where g.id=gid
 and (g.teacher_id=uid or exists(select 1 from study_circle_private.enrollments e where e.group_id=g.id and e.user_id=uid));
 if not found then raise exception 'Classroom access denied' using errcode='42501'; end if;
 if op='feed' then
  select coalesce(jsonb_agg(to_jsonb(f) order by f.created_at,f.id),'[]'::jsonb) into result from (
   select m.id,m.body,m.created_at,m.hidden,m.author_id=uid as mine,
    case when m.author_id=g.teacher_id then g.teacher_name
      when is_teacher then coalesce(e.verified_name,'Former member')
      when m.anonymous then 'Anonymous'
      else coalesce(e.alias,'Former member') end as author,
    m.anonymous,m.author_id=g.teacher_id as teacher,
    (select count(*) from study_circle_private.reports r where r.message_id=m.id and not r.resolved and is_teacher) as reports
   from study_circle_private.messages m join study_circle_private.groups g on g.id=m.group_id
   left join study_circle_private.enrollments e on e.user_id=m.author_id and e.group_id=m.group_id
   where m.group_id=gid and m.channel=ch and (is_teacher or not m.hidden)
    and (is_teacher or not exists(select 1 from study_circle_private.blocks b where b.user_id=uid and b.blocked_id=m.author_id))
   order by m.created_at desc,m.id desc limit 100
  ) f;
  return jsonb_build_object('messages',result);
 end if;
 if op='post' then
  msg:=trim(p->>'body');
  if coalesce(length(msg),0) not between 1 and 1200 or ch not in ('chat','chapter','notes','doubt','revision','challenge') then raise exception 'Invalid message'; end if;
  -- Basic contact/link filter only; supervision and reporting remain necessary.
  if msg ~* '(https?://|www[.]|[[:alnum:]._%+-]+@[[:alnum:].-]+[.][[:alpha:]]{2,}|[0-9০-৯][0-9০-৯ .()+-]{7,}[0-9০-৯])' then raise exception 'Do not share contact details or external links'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  if (select count(*) from study_circle_private.messages where author_id=uid and created_at>now()-interval '10 seconds')>=5 then raise exception 'Please slow down'; end if;
  insert into study_circle_private.messages(group_id,author_id,channel,body,anonymous)
  values(gid,uid,ch,msg,ch='doubt' and not is_teacher and coalesce(p->>'anonymous','false')='true');
  return jsonb_build_object('ok',true);
 end if;
 mid:=(p->>'message')::uuid;
 select m.author_id into target from study_circle_private.messages m where m.id=mid and m.group_id=gid and (is_teacher or not m.hidden);
 if not found then raise exception 'Message unavailable' using errcode='42501'; end if;
 if op='report' then
  if target=uid then raise exception 'Cannot report your own message'; end if;
  insert into study_circle_private.reports(message_id,reporter_id,reason) values(mid,uid,p->>'reason') on conflict do nothing;
 elsif op='block' then
  if target=uid or is_teacher or exists(select 1 from study_circle_private.groups where id=gid and teacher_id=target) then raise exception 'Use reporting for supervisor concerns'; end if;
  insert into study_circle_private.blocks(user_id,blocked_id) values(uid,target) on conflict do nothing;
 elsif op='hide' or op='restore' or op='resolve' then
  if not is_teacher then raise exception 'Supervisor only' using errcode='42501'; end if;
  if op<>'resolve' then update study_circle_private.messages set hidden=(op='hide') where id=mid and group_id=gid; end if;
  update study_circle_private.reports set resolved=true where message_id=mid;
 else raise exception 'Unknown action';
 end if;
 return jsonb_build_object('ok',true);
end $$;
revoke all on function study_circle_private.dispatch(jsonb) from public,anon,authenticated;
grant usage on schema study_circle_private to authenticated;
grant execute on function study_circle_private.dispatch(jsonb) to authenticated;
create or replace function public.bujhi_study_circle(p jsonb) returns jsonb
language sql security invoker set search_path='' as $$ select study_circle_private.dispatch(p); $$;
revoke all on function public.bujhi_study_circle(jsonb) from public,anon,authenticated;
grant execute on function public.bujhi_study_circle(jsonb) to authenticated;
notify pgrst, 'reload schema';
commit;
