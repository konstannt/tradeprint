-- ============================================================================
-- Tradeprint Academy: learning progress
-- ============================================================================
-- Run in Supabase > SQL Editor, as one script. Safe to run more than once.
--
-- What it does
--   Creates two NEW tables, one trigger function and their policies.
--   It does not read, alter or drop any existing Tradeprint table. The only
--   thing it refers to is auth.users(id), which every Supabase project has.
--
-- Privacy
--   Row level security is on. A signed-in user can only see and change rows
--   whose user_id is their own. Visitors who are not signed in have no access.
--
-- Access
--   No subscription check, on purpose: Academy is free for every account.
-- ============================================================================

begin;

-- 1. One row per user and lesson ---------------------------------------------
create table if not exists public.academy_lesson_progress (
  user_id        uuid        not null references auth.users (id) on delete cascade,
  lesson_id      text        not null,
  completed_at   timestamptz,
  last_viewed_at timestamptz,
  bookmarked     boolean     not null default false,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  constraint academy_lesson_progress_pkey primary key (user_id, lesson_id),
  constraint academy_lesson_progress_id_format check (lesson_id ~ '^[a-z0-9][a-z0-9-]{0,79}$')
);

-- 2. One row per user and quiz (chapter reviews and course final reviews) ----
create table if not exists public.academy_quiz_results (
  user_id       uuid        not null references auth.users (id) on delete cascade,
  quiz_id       text        not null,
  best_pct      smallint    not null default 0,
  last_score    smallint    not null default 0,
  last_total    smallint    not null default 0,
  attempts      integer     not null default 1,
  last_taken_at timestamptz not null default now(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint academy_quiz_results_pkey primary key (user_id, quiz_id),
  constraint academy_quiz_results_id_format check (quiz_id ~ '^[a-z0-9][a-z0-9:-]{0,159}$'),
  constraint academy_quiz_results_pct check (best_pct between 0 and 100),
  constraint academy_quiz_results_score check (last_total >= 0 and last_score between 0 and last_total),
  constraint academy_quiz_results_attempts check (attempts >= 1)
);

comment on table public.academy_lesson_progress is 'Tradeprint Academy: completed lessons, last visit and bookmarks. Owner-only.';
comment on table public.academy_quiz_results    is 'Tradeprint Academy: best and latest quiz results. Owner-only.';

-- 3. Keep updated_at current. A second device that was offline can never lower
--    a best score or an attempt count. -----------------------------------------
create or replace function public.academy_touch_row()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.created_at := old.created_at;
  if tg_table_name = 'academy_quiz_results' then
    new.best_pct := greatest(new.best_pct, old.best_pct);
    new.attempts := greatest(new.attempts, old.attempts);
  end if;
  return new;
end;
$$;

revoke all on function public.academy_touch_row() from public, anon, authenticated;

drop trigger if exists academy_lesson_progress_touch on public.academy_lesson_progress;
create trigger academy_lesson_progress_touch
  before update on public.academy_lesson_progress
  for each row execute function public.academy_touch_row();

drop trigger if exists academy_quiz_results_touch on public.academy_quiz_results;
create trigger academy_quiz_results_touch
  before update on public.academy_quiz_results
  for each row execute function public.academy_touch_row();

-- 4. Row level security -------------------------------------------------------
alter table public.academy_lesson_progress enable row level security;
alter table public.academy_quiz_results    enable row level security;

revoke all on public.academy_lesson_progress from public, anon, authenticated;
revoke all on public.academy_quiz_results    from public, anon, authenticated;
grant select, insert, update, delete on public.academy_lesson_progress to authenticated;
grant select, insert, update, delete on public.academy_quiz_results    to authenticated;
-- Your own server functions (for example account export) keep access
grant all on public.academy_lesson_progress, public.academy_quiz_results to service_role;

drop policy if exists "Academy progress: read own"   on public.academy_lesson_progress;
drop policy if exists "Academy progress: add own"    on public.academy_lesson_progress;
drop policy if exists "Academy progress: change own" on public.academy_lesson_progress;
drop policy if exists "Academy progress: remove own" on public.academy_lesson_progress;

create policy "Academy progress: read own" on public.academy_lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Academy progress: add own" on public.academy_lesson_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Academy progress: change own" on public.academy_lesson_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Academy progress: remove own" on public.academy_lesson_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Academy quizzes: read own"   on public.academy_quiz_results;
drop policy if exists "Academy quizzes: add own"    on public.academy_quiz_results;
drop policy if exists "Academy quizzes: change own" on public.academy_quiz_results;
drop policy if exists "Academy quizzes: remove own" on public.academy_quiz_results;

create policy "Academy quizzes: read own" on public.academy_quiz_results
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Academy quizzes: add own" on public.academy_quiz_results
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Academy quizzes: change own" on public.academy_quiz_results
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Academy quizzes: remove own" on public.academy_quiz_results
  for delete to authenticated using ((select auth.uid()) = user_id);

commit;

-- 5. Let the API notice the new tables right away
notify pgrst, 'reload schema';
