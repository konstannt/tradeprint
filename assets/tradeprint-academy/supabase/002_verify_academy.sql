-- ============================================================================
-- Tradeprint Academy: verification. Run AFTER 001_academy_progress.sql.
-- ============================================================================
-- Changes nothing: the live test runs in a transaction that is rolled back.
-- Every row of the result should say PASS.
--
-- The live test signs in as two of your existing users inside the database
-- and checks that neither can see or touch the other's rows. It needs at least
-- two accounts. With fewer, those rows say SKIPPED.
-- ============================================================================

begin;

create temporary table academy_check (n int, test text, result text) on commit drop;
grant all on academy_check to authenticated, anon;

insert into academy_check
select 1, 'Both tables exist',
  case when to_regclass('public.academy_lesson_progress') is not null
        and to_regclass('public.academy_quiz_results') is not null then 'PASS' else 'FAIL' end;

insert into academy_check
select 2, 'Row level security is on for both tables',
  case when count(*) filter (where relrowsecurity) = 2 then 'PASS' else 'FAIL' end
from pg_class where oid in ('public.academy_lesson_progress'::regclass, 'public.academy_quiz_results'::regclass);

insert into academy_check
select 3, 'Exactly 8 policies, all for signed-in users and tied to auth.uid()',
  case when count(*) = 8 and bool_and(roles = '{authenticated}'
        and coalesce(qual, with_check) like '%auth.uid()%'
        and coalesce(with_check, qual) like '%user_id%') then 'PASS' else 'FAIL' end
from pg_policies where schemaname = 'public' and tablename in ('academy_lesson_progress', 'academy_quiz_results');

insert into academy_check
select 4, 'Visitors who are not signed in have no privileges',
  case when not has_table_privilege('anon', 'public.academy_lesson_progress', 'select, insert, update, delete')
        and not has_table_privilege('anon', 'public.academy_quiz_results', 'select, insert, update, delete') then 'PASS' else 'FAIL' end;

do $$
declare
  a uuid; b uuid; n int; bad boolean;
begin
  select id into a from auth.users order by created_at limit 1;
  select id into b from auth.users where id <> a order by created_at limit 1;
  if a is null or b is null then
    insert into academy_check values (5, 'Live test with two users', 'SKIPPED: needs two accounts');
    return;
  end if;

  -- As user A
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  perform set_config('request.jwt.claim.sub', a::text, true);
  set local role authenticated;

  insert into public.academy_lesson_progress (user_id, lesson_id, completed_at)
    values (a, 'zz-verify', now())
    on conflict (user_id, lesson_id) do update set completed_at = excluded.completed_at;
  insert into public.academy_quiz_results (user_id, quiz_id, best_pct, last_score, last_total, attempts)
    values (a, 'zz-verify', 80, 4, 5, 3);
  insert into public.academy_quiz_results (user_id, quiz_id, best_pct, last_score, last_total, attempts)
    values (a, 'zz-verify', 40, 2, 5, 1)
    on conflict (user_id, quiz_id) do update
    set best_pct = excluded.best_pct, last_score = excluded.last_score, last_total = excluded.last_total, attempts = excluded.attempts;

  select count(*) into n from public.academy_lesson_progress where user_id = a and lesson_id = 'zz-verify';
  insert into academy_check values (5, 'A user can save and read their own progress', case when n = 1 then 'PASS' else 'FAIL' end);

  select count(*) into n from public.academy_quiz_results where user_id = a and quiz_id = 'zz-verify' and best_pct = 80 and attempts = 3 and last_score = 2;
  insert into academy_check values (6, 'A lower score never replaces the best score', case when n = 1 then 'PASS' else 'FAIL' end);

  bad := true;
  begin
    insert into public.academy_lesson_progress (user_id, lesson_id) values (b, 'zz-verify-2');
  exception when insufficient_privilege then bad := false;
  end;
  insert into academy_check values (7, 'A user cannot write progress for someone else', case when bad then 'FAIL' else 'PASS' end);

  bad := true;
  begin
    update public.academy_lesson_progress set user_id = b where user_id = a and lesson_id = 'zz-verify';
  exception when insufficient_privilege then bad := false;
  end;
  insert into academy_check values (8, 'A user cannot hand a row to someone else', case when bad then 'FAIL' else 'PASS' end);

  -- As user B
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  perform set_config('request.jwt.claim.sub', b::text, true);

  select (select count(*) from public.academy_lesson_progress where user_id <> b)
       + (select count(*) from public.academy_quiz_results where user_id <> b) into n;
  insert into academy_check values (9, 'Another user sees none of those rows', case when n = 0 then 'PASS' else 'FAIL' end);

  update public.academy_lesson_progress set bookmarked = true where user_id = a;
  get diagnostics n = row_count;
  insert into academy_check values (10, 'Another user cannot change them', case when n = 0 then 'PASS' else 'FAIL' end);

  delete from public.academy_quiz_results where user_id = a;
  get diagnostics n = row_count;
  insert into academy_check values (11, 'Another user cannot delete them', case when n = 0 then 'PASS' else 'FAIL' end);

  -- Not signed in
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  perform set_config('request.jwt.claim.sub', '', true);
  set local role anon;
  bad := true;
  begin
    perform 1 from public.academy_lesson_progress limit 1;
  exception when insufficient_privilege then bad := false;
  end;
  insert into academy_check values (12, 'A visitor who is not signed in cannot read anything', case when bad then 'FAIL' else 'PASS' end);
  reset role;
end $$;

select n as "#", test, result from academy_check order by n;

rollback;
