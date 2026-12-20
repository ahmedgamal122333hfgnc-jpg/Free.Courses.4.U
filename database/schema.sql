-- FREE COURSES 4 U v2 — Supabase schema
-- Run this entire file in Supabase Dashboard > SQL Editor.
-- Uses auth.users as the identity source and Row Level Security for private data.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Learner',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_interests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  interest_key text not null,
  weight integer not null default 5 check (weight between 1 and 10),
  source text not null default 'manual' check (source in ('manual','activity')),
  created_at timestamptz not null default now(),
  unique(user_id, interest_key)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id integer not null,
  course_url text not null check (course_url ~ '^https?://'),
  course_title text not null,
  track text,
  status text not null default 'in_progress' check (status in ('in_progress','completed')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, course_id)
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id integer not null,
  course_url text not null check (course_url ~ '^https?://'),
  course_title text not null,
  track text,
  created_at timestamptz not null default now(),
  unique(user_id, course_id)
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null check (event_type in ('started','favorite','completed','opened')),
  course_id integer,
  course_url text check (course_url ~ '^https?://'),
  course_title text,
  track text,
  created_at timestamptz not null default now()
);

-- Upgrading an older install: the create statements above are skipped when the
-- tables already exist, so bring a table made from an earlier version of this
-- file in line with the current shape. course_id is the course number in
-- js/app.js. Rows saved before course_id existed have no course number and must
-- be cleared by hand before the not-null step.
alter table public.favorites    add column if not exists course_id integer;
alter table public.enrollments  add column if not exists course_id integer;
alter table public.activity_logs add column if not exists course_id integer;
alter table public.favorites   drop constraint if exists favorites_user_id_course_url_key;
alter table public.enrollments drop constraint if exists enrollments_user_id_course_url_key;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.favorites'::regclass and conname = 'favorites_user_id_course_id_key'
  ) then
    alter table public.favorites add constraint favorites_user_id_course_id_key unique (user_id, course_id);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.enrollments'::regclass and conname = 'enrollments_user_id_course_id_key'
  ) then
    alter table public.enrollments add constraint enrollments_user_id_course_id_key unique (user_id, course_id);
  end if;
end
$$;

alter table public.favorites   alter column course_id set not null;
alter table public.enrollments alter column course_id set not null;

-- activity_logs.course_url was the one course URL column without the http(s)
-- check that favorites and enrollments carry. NOT VALID applies it to new and
-- changed rows only, so an older row with an odd URL never blocks the change
-- and nothing is rewritten; the name is checked first so re-running this file
-- is safe.
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.activity_logs'::regclass
      and conname = 'activity_logs_course_url_http'
  ) then
    alter table public.activity_logs
      add constraint activity_logs_course_url_http
      check (course_url ~ '^https?://') not valid;
  end if;
end
$$;

create index if not exists user_interests_user_idx on public.user_interests(user_id);
create index if not exists enrollments_user_updated_idx on public.enrollments(user_id, updated_at desc);
create index if not exists favorites_user_idx on public.favorites(user_id);
create index if not exists activity_logs_user_created_idx on public.activity_logs(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.user_interests enable row level security;
alter table public.enrollments enable row level security;
alter table public.favorites enable row level security;
alter table public.activity_logs enable row level security;

drop policy if exists "profile select own" on public.profiles;
create policy "profile select own" on public.profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "profile insert own" on public.profiles;
create policy "profile insert own" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profile update own" on public.profiles;
create policy "profile update own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "profile delete own" on public.profiles;
create policy "profile delete own" on public.profiles for delete to authenticated using (auth.uid() = id);

drop policy if exists "interests own all" on public.user_interests;
create policy "interests own all" on public.user_interests for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "enrollments own all" on public.enrollments;
create policy "enrollments own all" on public.enrollments for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "favorites own all" on public.favorites;
create policy "favorites own all" on public.favorites for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "activity own all" on public.activity_logs;
create policy "activity own all" on public.activity_logs for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Table privileges for signed-in users. Row Level Security decides which rows
-- they may touch; without these grants PostgREST answers "permission denied for
-- table ..." before any policy is consulted. Anonymous visitors get nothing.
grant usage on schema public to authenticated;
grant select, insert, update, delete on
  public.profiles,
  public.user_interests,
  public.enrollments,
  public.favorites,
  public.activity_logs
  to authenticated;

-- New users automatically receive a basic profile.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), split_part(new.email, '@', 1), 'Learner')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Lesson progress and notes from the in-site player (js/learn.js).
-- One row per lesson a signed-in visitor has touched; the browser keeps its own
-- copy too, so the player still works signed out or offline.
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  lesson_id text not null,
  watched boolean not null default false,
  note text,
  quiz_score integer,
  quiz_total integer,
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id, lesson_id)
);

-- The lesson the visitor was last on, so "continue" follows them across devices.
create table if not exists public.course_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  last_lesson_id text,
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

alter table public.lesson_progress enable row level security;
alter table public.course_state enable row level security;

drop policy if exists "lesson progress own all" on public.lesson_progress;
create policy "lesson progress own all" on public.lesson_progress
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "course state own all" on public.course_state;
create policy "course state own all" on public.course_state
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update, delete on public.lesson_progress, public.course_state to authenticated;

create index if not exists lesson_progress_user_idx on public.lesson_progress(user_id, course_id);
