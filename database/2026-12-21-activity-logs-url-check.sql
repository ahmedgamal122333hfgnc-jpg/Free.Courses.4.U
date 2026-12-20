-- FREE COURSES 4 U — one statement for the Supabase SQL Editor.
-- activity_logs.course_url never had the http(s) check that favorites and
-- enrollments carry. NOT VALID applies the check to new and changed rows only,
-- so any older row with an odd URL does not block it and no row is rewritten.
-- Safe to run more than once.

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

-- Optional, read-only: run this first if you want to see what the project
-- really has before changing anything. It prints one row per existing course
-- URL check constraint.
-- select conrelid::regclass as table_name, conname, convalidated, pg_get_constraintdef(oid) as definition
-- from pg_constraint
-- where conrelid in ('public.favorites'::regclass, 'public.enrollments'::regclass, 'public.activity_logs'::regclass)
--   and contype = 'c'
--   and pg_get_constraintdef(oid) ilike '%https?%'
-- order by 1, 2;
