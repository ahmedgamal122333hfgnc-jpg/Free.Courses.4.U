-- FREE COURSES 4 U - server-side rate limiting (free plan friendly)
-- Applied live to project qmkjkgnhlnajxllhyzcs on 16 Dec 2026.
-- Nothing here needs a paid plan, an extension, or an outside service.
-- Keep this file in the repo as database/rate-limiting.sql so a fresh project
-- gets the same protection after database/schema.sql.

-- 1. Sliding-window ledger: one row per accepted write.
create table if not exists public.rate_limit_hits (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  bucket text not null,
  created_at timestamptz not null default now()
);
create index if not exists rate_limit_hits_user_idx on public.rate_limit_hits (user_id, bucket, created_at desc);
create index if not exists rate_limit_hits_created_idx on public.rate_limit_hits (created_at desc);
alter table public.rate_limit_hits enable row level security;
revoke all on public.rate_limit_hits from anon, authenticated;
revoke all on sequence public.rate_limit_hits_id_seq from anon, authenticated;
grant all on public.rate_limit_hits to service_role;
grant usage, select on sequence public.rate_limit_hits_id_seq to service_role;

-- 2. The gate: 30 writes a minute and 300 an hour per account per table,
--    plus 3000 writes an hour for the whole site as a circuit breaker.
create or replace function public.check_write_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  tbl text := tg_table_name;
  per_minute constant int := 30;
  per_hour constant int := 300;
  site_per_hour constant int := 3000;
  hits_minute int;
  hits_hour int;
  site_hits int;
begin
  -- Signup inserts the first profile row as the auth service, with no user
  -- token, so auth.uid() is null there. Never block that path.
  if uid is null then
    return new;
  end if;

  select count(*) filter (where h.created_at > now() - interval '1 minute'),
         count(*)
    into hits_minute, hits_hour
    from public.rate_limit_hits h
   where h.user_id = uid
     and h.bucket = tbl
     and h.created_at > now() - interval '1 hour';

  select count(*) into site_hits
    from public.rate_limit_hits h
   where h.created_at > now() - interval '1 hour';

  if hits_minute >= per_minute or hits_hour >= per_hour or site_hits >= site_per_hour then
    raise exception 'Too many requests from this account. Please wait a minute and try again.'
      using errcode = 'P0001';
  end if;

  insert into public.rate_limit_hits (user_id, bucket) values (uid, tbl);

  if random() < 0.05 then
    delete from public.rate_limit_hits where created_at < now() - interval '2 hours';
  end if;

  return new;
end;
$$;

revoke execute on function public.check_write_rate_limit() from public, anon, authenticated;

drop trigger if exists rate_limit_profiles on public.profiles;
create trigger rate_limit_profiles before insert on public.profiles for each row execute function public.check_write_rate_limit();
drop trigger if exists rate_limit_interests on public.user_interests;
create trigger rate_limit_interests before insert on public.user_interests for each row execute function public.check_write_rate_limit();
drop trigger if exists rate_limit_enrollments on public.enrollments;
create trigger rate_limit_enrollments before insert on public.enrollments for each row execute function public.check_write_rate_limit();
drop trigger if exists rate_limit_favorites on public.favorites;
create trigger rate_limit_favorites before insert on public.favorites for each row execute function public.check_write_rate_limit();
drop trigger if exists rate_limit_activity on public.activity_logs;
create trigger rate_limit_activity before insert on public.activity_logs for each row execute function public.check_write_rate_limit();

-- 3. Avatars: at most 6 uploads an hour and 20 files kept per account.
--    The count must run in a SECURITY DEFINER function: a policy on
--    storage.objects that selects from storage.objects is rejected by
--    Postgres as infinite recursion, and every upload fails with a 503.
create or replace function public.avatar_upload_allowed()
returns boolean
language sql
security definer
set search_path = ''
stable
as $$
  select coalesce((
    select count(*) < 20
       and (count(*) filter (where o.created_at > now() - interval '1 hour')) < 6
      from storage.objects o
     where o.bucket_id = 'avatars'
       and (storage.foldername(o.name))[1] = (auth.uid())::text
  ), true)
$$;

revoke execute on function public.avatar_upload_allowed() from public, anon;
grant execute on function public.avatar_upload_allowed() to authenticated;

drop policy if exists "avatar upload quota" on storage.objects;
create policy "avatar upload quota" on storage.objects
  as restrictive for insert to authenticated
  with check (bucket_id <> 'avatars' or public.avatar_upload_allowed());
