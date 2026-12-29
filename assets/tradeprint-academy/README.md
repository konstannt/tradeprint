# Tradeprint Academy

12 courses, 161 lessons, 170 original figures and interactive tools, 322 lesson questions, chapter and course reviews, and a glossary. Free for every signed-in user.

## What is in this package

```
dashboard/index.html              your full dashboard, ready to deploy
assets/academy/
  academy.js                      pages, search, quizzes, progress sync
  academy.css                     styles
  visuals.js                      chart engine
  widgets.js                      interactive tools
  catalog.js                      courses, chapters, lessons, sources, glossary
  courses/*.js                    lesson text and figures, one file per course
supabase/
  001_academy_progress.sql        creates two new tables with owner-only access
  002_verify_academy.sql          checks the tables and their privacy
  rollback_academy.sql            removes them (only if you ever want to)
```

No build step and no new dependencies. Nothing is downloaded until someone opens Academy, and each course loads only when it is opened.

## Install, in this order

**1. Create the tables.** Supabase > SQL Editor > paste all of `supabase/001_academy_progress.sql` > Run.
It only adds two new tables. No existing table is read or changed. Running it twice is fine.

**2. Verify.** New query > paste all of `supabase/002_verify_academy.sql` > Run.
Every row should say `PASS`. It signs in as two of your existing users inside the database, checks that they cannot see each other's rows, and then rolls everything back. Do not go on if a row says `FAIL`.

**3. Add the Academy files.** Copy `assets/academy/` into the `assets/` folder at the root of your repo.

**4. Replace the dashboard.** Copy `dashboard/index.html` over yours. If you changed the dashboard after sending it to me, do not overwrite it. See "What changed in the dashboard" below.

**5. Commit steps 3 and 4 together and push.** Vercel deploys as usual.

**6. Check it live.** Open Academy with a free account, finish a lesson, refresh, then sign in on your phone. The lesson should still be complete.

If you deploy before running the SQL, Academy still works. Progress is then kept on that device and moves to the account once the tables exist.

**To undo:** restore the old `dashboard/index.html`. The Academy files and tables do nothing without it.

## What changed in the dashboard

Search for `academy` in the file. The changes are:

1. Sidebar: `.academy-nav-row` added to the featured-row styles, plus the Academy item above Prop Firm Center
2. `<div class="page" id="page-academy">` before the Prop Firm Center page
3. The "ACADEMY LOADER" block above `showPage`
4. Two small additions inside `showPage`
5. `clearAcademyLocalData()`, called on logout
6. `academy: 'Academy'` in the page titles

Do not add `'academy'` to `TRADEPRINT_PRO_PAGES`. That would put it behind Pro.

## Adding a lesson

Example: a lesson called "Pivot points" in Trading Fundamentals.

**1.** In `catalog.js`, add one line to a chapter of that course:

```js
['fnd-pivots', 'Pivot points', 'Levels calculated from yesterday', 'pivot points support resistance', 'conv', 4],
```

The order is: ID, title, summary, search words, kind, minutes.
Kinds: `std` established finance, `conv` market convention, `meth` trading methodology, `model` model or estimate, `vend` vendor-specific.

**2.** In `courses/fundamentals.js`, add the text inside `A.define('fundamentals', { ... })`:

```js
'fnd-pivots': `
GOAL: Calculate a daily pivot point.
The pivot is the average of yesterday's high, low and close.
@box example | One day
High 105, low 99, close 102. Pivot = **102**.
@end
@mistakes
- Treating a pivot as a guaranteed turning point.
@takeaways
- It is a reference level, not a signal.
@quiz
? High 110, low 100, close 105. What is the pivot?
* 105
- 110 :: That is only the high.
- 107.5 :: The low is part of the average too.
> (110 + 100 + 105) / 3 = 105.
@sources murphy
`,
```

**3.** In `dashboard/index.html`, change `TP_ACADEMY_VERSION` so browsers fetch the new files.

**4.** Open Academy, then run `await TPAcademy.check()` in the browser console. `[]` means everything is in order. Otherwise it lists what is missing.

### The one rule

**Never change or reuse a lesson ID.** Progress is saved under it. Titles, order, chapters and text can change freely. If you must replace a lesson, put the old ID in the last field, and completed lessons carry over:

```js
['fnd-pivots-2', 'Pivot points', '...', '...', 'conv', 4, ['fnd-pivots']],
```

## Writing a lesson

One line is one paragraph. A backtick inside the text must be written as `\``.

| Write | Get |
| --- | --- |
| `GOAL: ...` | The objective at the top |
| `## Heading`, `### Small heading` | Headings |
| `**bold**`, `*italic*`, `- item`, `1. item` | Text and lists |
| `\| a \| b \|` with a `\| --- \| --- \|` line | Table |
| `[text](https://...)` | Outside link |
| `[[lesson-id\|text]]` | Link to another lesson |
| `@visual figure-name` | A figure |
| `@tool calculator \| Why to open it` | Card that opens a Tradeprint tool |
| `@box scenario \| Title` ... `@end` | Box. Types: `scenario example note warn fail method` |
| `@mistakes`, `@takeaways` | The two closing lists |
| `@quiz` | `?` question, `*` right answer, `- wrong :: why`, `>` explanation |
| `@sources key, key` | Sources, by their key in `catalog.js` |

Tools: `calculator rules simulator strategies prop analytics calendar trades notes dashboard`.

**Figures** go in `A.figures({ ... })` at the top of the course file. The easiest way is to copy a similar one and change the numbers. A candle is `open,high,low,close`. All options are described at the top of `visuals.js`.

**Sources** go in the sources list in `catalog.js`. Only add links you have opened yourself.

## Adding a course

1. In `catalog.js`, copy an existing `A.course({ ... })` block and give it a new `id`, title, level (`Beginner`, `Intermediate` or `Advanced`), description, chapters and lessons. Reuse or draw a card illustration in `ART`.
2. Create `assets/academy/courses/<id>.js`. Copy `macro.js` as a starting point and change `A.define('macro'` to your ID.
3. Change `TP_ACADEMY_VERSION` and run `await TPAcademy.check()`.

No database change is needed for new lessons or courses.

## Things to review from time to time

- **Prop firm rules** (Topstep examples), **exchange margins** and **vendor terms**. The lessons say that these change and link to the official pages.
- **FINRA day trading rule** in the accounts lesson. Brokers have until October 20, 2027 to switch over.
- **Skylit.AI:** the recommendation is in the lesson "Tools and next steps" (`gex-tools`). If you ever get paid for it, add a disclosure there.
