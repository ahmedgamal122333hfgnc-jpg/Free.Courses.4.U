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
  course_url text not null,
  course_title text not null,
  track text,
  status text not null default 'in_progress' check (status in ('in_progress','completed')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, course_url)
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_url text not null,
  course_title text not null,
  track text,
  created_at timestamptz not null default now(),
  unique(user_id, course_url)
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null check (event_type in ('started','favorite','completed','opened')),
  course_url text,
  course_title text,
  track text,
  created_at timestamptz not null default now()
);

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

drop policy if exists "interests own all" on public.user_interests;
create policy "interests own all" on public.user_interests for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "enrollments own all" on public.enrollments;
create policy "enrollments own all" on public.enrollments for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "favorites own all" on public.favorites;
create policy "favorites own all" on public.favorites for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "activity own all" on public.activity_logs;
create policy "activity own all" on public.activity_logs for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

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
