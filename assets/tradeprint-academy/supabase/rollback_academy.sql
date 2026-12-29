-- Tradeprint Academy: removes the tables created by 001_academy_progress.sql.
-- WARNING: this permanently deletes every user's Academy progress. You only
-- need it if you want to remove Academy from the database completely.
-- Hiding or reverting the dashboard does not require it.
begin;
drop table if exists public.academy_lesson_progress;
drop table if exists public.academy_quiz_results;
drop function if exists public.academy_touch_row();
commit;
