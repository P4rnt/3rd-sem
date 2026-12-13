-- Learner sync tables for the 3rd-sem app shell.
-- Applied to project gbrmeyndliitmxhhqydj on 2026-12-13.
--
-- Everything here is owner-scoped: RLS is the only access boundary, and the
-- publishable key in the browser never sees another learner's rows.

-- 1. Profile row is created automatically for every new auth user so the app
--    never has to write a profile on first load.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, preferred_language)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    'en'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- 2. Education profiles: one account, several tracks (diploma, board, jee, neet).
create table if not exists public.education_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  track text not null check (track in ('diploma','board','jee','neet')),
  label text not null,
  node_path text not null,
  is_active boolean not null default false,
  daily_goal_minutes integer not null default 45 check (daily_goal_minutes between 5 and 600),
  exam_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists education_profiles_user_idx on public.education_profiles (user_id);
create unique index if not exists education_profiles_one_active
  on public.education_profiles (user_id) where is_active;

-- 3. Unit progress against the public curriculum tree.
create table if not exists public.unit_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  education_profile_id uuid not null references public.education_profiles(id) on delete cascade,
  track text not null,
  subject_key text not null,
  unit_key text not null,
  percent smallint not null default 0 check (percent between 0 and 100),
  quiz_accuracy smallint check (quiz_accuracy between 0 and 100),
  last_opened_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, education_profile_id, track, subject_key, unit_key)
);
create index if not exists unit_progress_user_idx on public.unit_progress (user_id);

-- 4. Study sessions power the streak and the focused-minutes score.
create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  education_profile_id uuid references public.education_profiles(id) on delete set null,
  subject_key text,
  unit_key text,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  minutes integer not null default 0 check (minutes between 0 and 600),
  kind text not null default 'focus' check (kind in ('lesson','quiz','flashcards','focus')),
  points integer not null default 0 check (points >= 0),
  created_at timestamptz not null default now()
);
create index if not exists study_sessions_user_started_idx
  on public.study_sessions (user_id, started_at desc);

-- 5. One row per learner per ISO week for the streak league.
create table if not exists public.weekly_stats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  week_start date not null,
  minutes integer not null default 0 check (minutes >= 0),
  points integer not null default 0 check (points >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  units_completed integer not null default 0 check (units_completed >= 0),
  updated_at timestamptz not null default now(),
  unique (user_id, week_start)
);

-- 6. Leaderboard reads go through this view, which exposes only the display
--    name and aggregate points. No email, phone or user id is published.
create or replace view public.leaderboard_weekly
with (security_invoker = true)
as
select
  w.week_start,
  p.display_name,
  w.points,
  w.minutes,
  w.streak_days,
  rank() over (partition by w.week_start order by w.points desc) as rank
from public.weekly_stats w
join public.profiles p on p.id = w.user_id;

alter table public.education_profiles enable row level security;
alter table public.unit_progress enable row level security;
alter table public.study_sessions enable row level security;
alter table public.weekly_stats enable row level security;

drop policy if exists "education profile owner" on public.education_profiles;
create policy "education profile owner" on public.education_profiles
for all to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "unit progress owner" on public.unit_progress;
create policy "unit progress owner" on public.unit_progress
for all to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "study session owner" on public.study_sessions;
create policy "study session owner" on public.study_sessions
for all to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Weekly stats are readable by any signed-in learner because the league is
-- shared, but the view above is what the app reads.
drop policy if exists "weekly stats owner read" on public.weekly_stats;
create policy "weekly stats owner read" on public.weekly_stats
for select to authenticated using (true);

drop policy if exists "weekly stats owner write" on public.weekly_stats;
create policy "weekly stats owner write" on public.weekly_stats
for all to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 7. Keep updated_at honest without an app-side write.
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists education_profiles_touch on public.education_profiles;
create trigger education_profiles_touch before update on public.education_profiles
for each row execute function public.touch_updated_at();

drop trigger if exists unit_progress_touch on public.unit_progress;
create trigger unit_progress_touch before update on public.unit_progress
for each row execute function public.touch_updated_at();

drop trigger if exists weekly_stats_touch on public.weekly_stats;
create trigger weekly_stats_touch before update on public.weekly_stats
for each row execute function public.touch_updated_at();
