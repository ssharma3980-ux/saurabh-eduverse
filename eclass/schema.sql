-- Saurabh Eduverse E-Class : Supabase schema
-- Run this whole file once in Supabase > SQL Editor.
-- NOTE: written to match eclass/index.html, but it has not been run against a live Supabase project yet.
-- Test with two teacher/student accounts before real use.

create extension if not exists pgcrypto;

-- ---------- tables ----------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('teacher','student','parent')),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  subject text not null,
  chapters jsonb not null default '[]',
  level text not null default 'Standard' check (level in ('Low','Standard','High')),
  key text not null check (key ~ '^[0-9]{4}$'),
  active boolean not null default true,
  leaderboard_visible boolean not null default false,
  created_at timestamptz not null default now()
);
-- a 4-digit key can belong to only one active class
create unique index if not exists classes_active_key_uq on classes(key) where active;

create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references classes(id) on delete cascade,
  student_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  cls text not null,
  section text not null,
  parent_code text not null default upper(substr(encode(gen_random_bytes(4),'hex'),1,6)),
  removed boolean not null default false,
  joined_at timestamptz not null default now(),
  last_active timestamptz not null default now(),
  unique (class_id, student_id)
);

create table if not exists quizzes (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references classes(id) on delete cascade,
  title text not null,
  total_marks int not null,
  minutes int not null,
  deadline timestamptz not null,
  show_score boolean not null default false,
  questions jsonb not null,            -- [{id,chap,q,o:[...]}]  (NO answers)
  created_at timestamptz not null default now()
);

create table if not exists quiz_keys (  -- answers live here; only the teacher can read
  quiz_id uuid primary key references quizzes(id) on delete cascade,
  answers jsonb not null               -- [0,2,1,...]
);

create table if not exists attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references quizzes(id) on delete cascade,
  class_id uuid not null references classes(id) on delete cascade,
  member_id uuid not null references members(id) on delete cascade,
  student_id uuid not null references profiles(id) on delete cascade,
  score numeric not null,
  total numeric not null,
  seconds int not null default 0,
  detail jsonb not null default '[]',  -- [{i,chap,chosen,correct}]
  submitted_at timestamptz not null default now(),
  unique (quiz_id, student_id)
);

create table if not exists notices (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references classes(id) on delete cascade,
  kind text not null check (kind in ('notice','homework')),
  title text not null,
  body text not null default '',
  due date,
  created_at timestamptz not null default now()
);

create table if not exists activity (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references classes(id) on delete cascade,
  member_id uuid not null references members(id) on delete cascade,
  student_id uuid not null references profiles(id) on delete cascade,
  kind text not null check (kind in ('topic','simulation','game','video','tutor')),
  label text not null,
  minutes numeric not null default 0,
  day date not null default current_date,
  at timestamptz not null default now()
);

create table if not exists practice (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references classes(id) on delete cascade,
  member_id uuid not null references members(id) on delete cascade,
  student_id uuid not null references profiles(id) on delete cascade,
  topic text not null,
  correct boolean not null,
  at timestamptz not null default now()
);

create table if not exists parent_links (
  parent_id uuid not null references profiles(id) on delete cascade,
  member_id uuid not null references members(id) on delete cascade,
  primary key (parent_id, member_id)
);

create index if not exists idx_members_class on members(class_id);
create index if not exists idx_activity_class on activity(class_id, at desc);
create index if not exists idx_practice_class on practice(class_id);
create index if not exists idx_attempts_class on attempts(class_id);

-- ---------- helper functions (security definer so policies do not recurse) ----------
create or replace function is_teacher_of(cid uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from classes where id = cid and teacher_id = auth.uid());
$$;

create or replace function is_member_of(cid uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from members where class_id = cid and student_id = auth.uid() and not removed);
$$;

-- ---------- row level security ----------
alter table profiles enable row level security;
alter table classes enable row level security;
alter table members enable row level security;
alter table quizzes enable row level security;
alter table quiz_keys enable row level security;
alter table attempts enable row level security;
alter table notices enable row level security;
alter table activity enable row level security;
alter table practice enable row level security;
alter table parent_links enable row level security;

-- profiles: you see and create your own
create policy profiles_self_select on profiles for select using (id = auth.uid());
create policy profiles_self_insert on profiles for insert with check (id = auth.uid());
create policy profiles_self_update on profiles for update using (id = auth.uid());

-- classes: teacher owns; members can read (the key stays hidden because students never query classes by key)
create policy classes_teacher_all on classes for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy classes_member_select on classes for select using (is_member_of(id));

-- members: teacher sees/edits (remove) their class; a student sees only their own row
create policy members_teacher_select on members for select using (is_teacher_of(class_id));
create policy members_teacher_update on members for update using (is_teacher_of(class_id));
create policy members_self_select on members for select using (student_id = auth.uid());
create policy members_self_update on members for update using (student_id = auth.uid() and not removed);

-- quizzes: teacher full; members read (questions have no answers)
create policy quizzes_teacher_all on quizzes for all using (is_teacher_of(class_id)) with check (is_teacher_of(class_id));
create policy quizzes_member_select on quizzes for select using (is_member_of(class_id));

-- quiz_keys: teacher only
create policy keys_teacher_all on quiz_keys for all
  using (exists (select 1 from quizzes q where q.id = quiz_id and is_teacher_of(q.class_id)))
  with check (exists (select 1 from quizzes q where q.id = quiz_id and is_teacher_of(q.class_id)));

-- attempts: teacher reads. Students never read this table directly (they use my_attempts()), so other students' scores stay private.
create policy attempts_teacher_select on attempts for select using (is_teacher_of(class_id));

-- notices: teacher full; members read
create policy notices_teacher_all on notices for all using (is_teacher_of(class_id)) with check (is_teacher_of(class_id));
create policy notices_member_select on notices for select using (is_member_of(class_id));

-- activity: student writes/reads own; teacher reads class
create policy activity_self_all on activity for all using (student_id = auth.uid() and is_member_of(class_id))
  with check (student_id = auth.uid() and is_member_of(class_id));
create policy activity_teacher_select on activity for select using (is_teacher_of(class_id));

-- practice: same shape as activity
create policy practice_self_all on practice for all using (student_id = auth.uid() and is_member_of(class_id))
  with check (student_id = auth.uid() and is_member_of(class_id));
create policy practice_teacher_select on practice for select using (is_teacher_of(class_id));

-- parent_links: a parent sees own links
create policy plinks_self_select on parent_links for select using (parent_id = auth.uid());

-- ---------- RPC functions ----------
create or replace function create_class(p_name text, p_subject text, p_chapters jsonb, p_level text)
returns classes language plpgsql security definer set search_path = public as $$
declare k text; c classes; tries int := 0;
begin
  if not exists (select 1 from profiles where id = auth.uid() and role = 'teacher') then
    raise exception 'Only teachers can create classes';
  end if;
  loop
    k := lpad((floor(random()*10000))::int::text, 4, '0');
    exit when not exists (select 1 from classes where key = k and active);
    tries := tries + 1;
    if tries > 200 then raise exception 'No free class key'; end if;
  end loop;
  insert into classes(teacher_id,name,subject,chapters,level,key)
    values (auth.uid(), p_name, p_subject, p_chapters, p_level, k) returning * into c;
  return c;
end $$;

create or replace function regen_class_key(p_class uuid) returns text
language plpgsql security definer set search_path = public as $$
declare k text; tries int := 0;
begin
  if not is_teacher_of(p_class) then raise exception 'Not your class'; end if;
  loop
    k := lpad((floor(random()*10000))::int::text, 4, '0');
    exit when not exists (select 1 from classes where key = k and active);
    tries := tries + 1;
    if tries > 200 then raise exception 'No free class key'; end if;
  end loop;
  update classes set key = k where id = p_class;
  return k;
end $$;

create or replace function create_quiz(p_class uuid, p_title text, p_marks int, p_minutes int,
  p_deadline timestamptz, p_show boolean, p_questions jsonb, p_answers jsonb)
returns quizzes language plpgsql security definer set search_path = public as $$
declare qz quizzes;
begin
  if not is_teacher_of(p_class) then raise exception 'Not your class'; end if;
  insert into quizzes(class_id,title,total_marks,minutes,deadline,show_score,questions)
    values (p_class,p_title,p_marks,p_minutes,p_deadline,p_show,p_questions) returning * into qz;
  insert into quiz_keys(quiz_id,answers) values (qz.id, p_answers);
  return qz;
end $$;

create or replace function join_class(p_key text, p_name text, p_cls text, p_section text)
returns members language plpgsql security definer set search_path = public as $$
declare c classes; m members;
begin
  if not exists (select 1 from profiles where id = auth.uid() and role = 'student') then
    raise exception 'Only students can join';
  end if;
  select * into c from classes where key = p_key and active;
  if not found then raise exception 'Wrong class key'; end if;
  select * into m from members where class_id = c.id and student_id = auth.uid();
  if found and m.removed then raise exception 'You were removed from this class'; end if;
  if found then
    update members set name = p_name, cls = p_cls, section = p_section, last_active = now()
      where id = m.id returning * into m;
  else
    insert into members(class_id,student_id,name,cls,section)
      values (c.id, auth.uid(), p_name, p_cls, p_section) returning * into m;
  end if;
  return m;
end $$;

create or replace function link_child(p_name text default null, p_key text default null, p_code text default null)
returns members language plpgsql security definer set search_path = public as $$
declare m members;
begin
  if not exists (select 1 from profiles where id = auth.uid() and role = 'parent') then
    raise exception 'Only parents can link a child';
  end if;
  select mm.* into m from members mm join classes c on c.id = mm.class_id
   where not mm.removed and c.active and (
     -- only the child's own code links a parent; the class key and the name are known to the whole class
     p_code is not null and p_code <> '' and upper(mm.parent_code) = upper(p_code))
   limit 1;
  if not found then raise exception 'No matching child found'; end if;
  insert into parent_links(parent_id, member_id) values (auth.uid(), m.id) on conflict do nothing;
  return m;
end $$;

create or replace function submit_quiz(p_quiz uuid, p_answers jsonb, p_seconds int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare qz quizzes; m members; keys jsonb; n int; per numeric; sc numeric := 0; det jsonb := '[]'; i int; ch int; ok boolean;
begin
  select * into qz from quizzes where id = p_quiz;
  if not found then raise exception 'Quiz not found'; end if;
  select * into m from members where class_id = qz.class_id and student_id = auth.uid() and not removed;
  if not found then raise exception 'You are not in this class'; end if;
  if now() > qz.deadline + interval '1 minute' then raise exception 'Deadline has passed'; end if;
  if exists (select 1 from attempts where quiz_id = p_quiz and student_id = auth.uid()) then
    raise exception 'Already submitted';
  end if;
  select answers into keys from quiz_keys where quiz_id = p_quiz;
  n := jsonb_array_length(qz.questions);
  per := qz.total_marks::numeric / n;
  for i in 0..n-1 loop
    ch := coalesce((p_answers->>i)::int, -1);
    ok := (ch = (keys->>i)::int);
    if ok then sc := sc + per; end if;
    det := det || jsonb_build_array(jsonb_build_object('i', i, 'chap', qz.questions->i->>'chap', 'chosen', ch, 'correct', ok));
  end loop;
  insert into attempts(quiz_id,class_id,member_id,student_id,score,total,seconds,detail)
    values (p_quiz, qz.class_id, m.id, auth.uid(), round(sc,2), qz.total_marks, least(greatest(p_seconds,0), qz.minutes*60+60), det);
  return jsonb_build_object('submitted', true, 'score', case when qz.show_score then round(sc,2) end, 'total', case when qz.show_score then qz.total_marks end);
end $$;

-- what a student may know about their own attempts (score only if the teacher allowed it)
create or replace function my_attempts() returns jsonb
language sql security definer stable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'quiz_id', a.quiz_id, 'submitted_at', a.submitted_at,
    'score', case when q.show_score then a.score end,
    'total', case when q.show_score then a.total end)), '[]'::jsonb)
  from attempts a join quizzes q on q.id = a.quiz_id where a.student_id = auth.uid();
$$;

-- class leaderboard for students: names + points, only if the teacher switched it on
create or replace function class_leaderboard(p_class uuid) returns jsonb
language sql security definer stable set search_path = public as $$
  select case when c.leaderboard_visible and is_member_of(c.id) then
    coalesce((select jsonb_agg(x order by (x->>'points')::numeric desc) from (
      select jsonb_build_object('name', m.name, 'points',
        coalesce((select sum(a.score) from attempts a where a.member_id = m.id),0)
        + coalesce((select count(*) from practice p where p.member_id = m.id and p.correct),0)) x
      from members m where m.class_id = c.id and not m.removed) t), '[]'::jsonb)
    else '[]'::jsonb end
  from classes c where c.id = p_class;
$$;

-- read-only report for a linked parent
create or replace function parent_report(p_member uuid) returns jsonb
language plpgsql security definer stable set search_path = public as $$
declare r jsonb;
begin
  if not exists (select 1 from parent_links where parent_id = auth.uid() and member_id = p_member) then
    raise exception 'Not linked';
  end if;
  select jsonb_build_object(
    'member', (select to_jsonb(m) - 'parent_code' from members m where m.id = p_member),
    'class',  (select jsonb_build_object('name', c.name, 'subject', c.subject) from classes c join members m on m.class_id = c.id where m.id = p_member),
    'attempts', coalesce((select jsonb_agg(jsonb_build_object('quiz_id', a.quiz_id, 'title', q.title, 'score', a.score, 'total', a.total, 'seconds', a.seconds, 'submitted_at', a.submitted_at, 'detail', a.detail)) from attempts a join quizzes q on q.id = a.quiz_id where a.member_id = p_member), '[]'),
    'practice', coalesce((select jsonb_agg(jsonb_build_object('topic', p.topic, 'correct', p.correct)) from practice p where p.member_id = p_member), '[]'),
    'activity', coalesce((select jsonb_agg(jsonb_build_object('kind', x.kind, 'label', x.label, 'minutes', x.minutes, 'day', x.day)) from activity x where x.member_id = p_member), '[]'),
    'notices', coalesce((select jsonb_agg(to_jsonb(n) order by n.created_at desc) from notices n join members m on m.class_id = n.class_id where m.id = p_member), '[]')
  ) into r;
  return r;
end $$;

grant execute on function create_class, regen_class_key, create_quiz, join_class, link_child, submit_quiz, my_attempts, class_leaderboard, parent_report to authenticated;

-- ---------- realtime ----------
alter publication supabase_realtime add table members, attempts, activity, practice, notices, quizzes, classes;
