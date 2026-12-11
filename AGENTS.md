# AGENTS.md

Guidance for AI coding agents working on this repository.

## Project overview

**JSLingo** (UI-branded **DevLingo — "From first line to first client"**) is a Duolingo-style, gamified web-development learning app with live code execution in the browser. Learners progress through bite-sized lessons, earn XP and gems, keep a timezone-safe streak, compete in weekly leagues against simulated bots, and unlock achievements. Code exercises run in a real in-browser editor (CodeSandbox Sandpack) with a live webpage/console preview.

- Single-page app:   React 18 + Vite 6, plain JSX (no TypeScript in app code; a stray `Home.tsx` scaffold file exists but is unused).
- No backend server in this repo — persistence is Supabase (Postgres + Auth + RLS) when configured, with a localStorage write-behind queue; the app is fully functional offline/local-only without Supabase credentials.
- Deployed as a static site on Vercel (SPA rewrite in `vercel.json`), and is PWA-ready via `vite-plugin-pwa` (manifest name "DevLingo", theme color `#58CC02`).

### Naming note

The package/repo is named `jslingo`, but the shipped UI, PWA manifest, and `index.html` title say **DevLingo**. This is intentional in the current code; keep both in sync when renaming.

## Repository layout

```
app/                          ← the actual project root (this file lives here)
├── index.html                Vite entry (mounts src/main.jsx)
├── package.json              scripts: dev / build / preview only
├── vite.config.js            React plugin + VitePWA config, dev server on port 3000
├── tailwind.config.js        Duolingo-inspired design tokens (see Code style)
├── postcss.config.js         Tailwind + autoprefixer
├── vercel.json               SPA rewrite: all routes → /index.html
├── components.json           shadcn/ui scaffold config (leftover from template; no src/components/ui exists)
├── supabase/schema.sql       Full DB schema + RLS policies; run once in Supabase SQL editor
├── public/                   PWA icons (icon-192.png, icon-512.png)
├── js/game.js, js/three.min.js
│                             UNRELATED legacy artifact: "Hollow Courts", a standalone
│                             Three.js exploration game. Not imported or served by the app.
└── src/
    ├── main.jsx              Entry: HashRouter + StrictMode (hash routing, not browser routing)
    ├── App.jsx               AuthProvider (Supabase session or local fallback user), routes
    ├── index.css             Tailwind layers + component classes (btn-green, btn-blue, code-panel, …)
    ├── data/
    │   ├── curriculum.js     Core JS track (units 1–5), helpers (getLesson, isLessonUnlocked),
    │   │                     exercise factory shorthands (q, p, f, bug, w), review-lesson builder
    │   ├── fullstackCurriculum.js  Units 6–15 (Node.js, APIs/DBs, React, deployment, …) — generated JSON-style data
    │   └── careerCurriculum.js     Units 16–17 (freelancing / client work)
    ├── state/gameStore.js    Zustand + persist store: XP, gems, hearts, streaks, leagues,
    │                         achievements, activity log, cloud hydration
    ├── lib/
    │   ├── xp.js             XP math: exerciseXP, lessonXP, levelFromXP
    │   ├── dates.js          Timezone-safe day/week helpers (date-fns-tz) — streak logic lives here
    │   ├── bots.js           Deterministic seeded league-bot cohorts (createCohort, tickBots, TIERS)
    │   ├── supabase.js       Supabase client; isSupabaseConfigured gate; LOCAL_USER fallback
    │   ├── deviceMode.js     Mobile/pc detection + persisted preference (`jslingo-device-mode`)
    │   ├── sync.js           localStorage write-behind queue → Supabase upserts (offline-tolerant)
    │   └── utils.ts          shadcn cn() helper (leftover; unused by app code)
    ├── pages/                PathPage (lesson map), LessonPage, LeaguePage, PracticePage,
    │                         ProfilePage, LoginPage; Home.tsx is unused scaffold
    └── components/
        ├── exercises/        One component per exercise kind: Quiz, PredictOutput, FillBlank,
        │                     FindBug, WriteCode
        ├── sandpack/         LessonSandpack (editor+preview/console), GraderBar (auto-grader),
        │                     ConsolePane, PreviewPane
        ├── path/             LessonPath, UnitSection, LessonNode (the Duolingo-style map)
        ├── league/           LeaguePanel, LeagueRow
        ├── layout/           AppShell, Sidebar, TopBar
        ├── visuals/          Confetti, EventLoopVisualizer, VariableTracer
        └── common/           MascotOwl, HintBox, HeartsModal, StreakFreezeModal,
                              AnswersModal, SettingsPanel, UsernameModal
```

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 18, react-router-dom v6 (`HashRouter`), lucide-react icons |
| Build | Vite 6, `@vitejs/plugin-react`, `vite-plugin-pwa` (Workbox) |
| Styling | Tailwind CSS v3 + PostCSS/autoprefixer, Nunito + JetBrains Mono fonts |
| Code execution | `@codesandbox/sandpack-react` (template `vanilla`), dark theme |
| State | Zustand v5 with `persist` middleware |
| Backend | Supabase (`@supabase/supabase-js` v2): Postgres, Auth, RLS |
| Dates | date-fns v3 + date-fns-tz |
| Misc | canvas-confetti |
| Hosting | Vercel (static, SPA rewrite) |

## Build and run commands

Run from `app/` (the directory containing `package.json`):

```bash
npm install
npm run dev        # vite --host 0.0.0.0, port 3000
npm run build      # production build → dist/
npm run preview    # vite preview --host 0.0.0.0
```

- There is **no `test`, `lint`, or `typecheck` script**. `eslint.config.js` exists (flat config, TS files only) but eslint is not in devDependencies and not wired into npm scripts. Do not add test scaffolding unless asked.
- An `.env.example` is referenced in the README but does not exist; create your own `.env` (gitignored) with:
  ```
  VITE_SUPABASE_URL=...
  VITE_SUPABASE_ANON_KEY=...
  ```
- Without those variables (`isSupabaseConfigured === false` in `src/lib/supabase.js`), the app runs in local-only mode as `LOCAL_USER` ("local-john"): no login required, progress stored in localStorage only, and no cloud sync. This is the default dev experience.

## Runtime architecture

- **Routing**: `HashRouter` in `src/main.jsx`; `vercel.json` rewrites everything to `index.html`. Routes: `/login`, `/` (path map), `/lesson/:lessonId` (lazy-loaded), `/league`, `/practice`, `/profile`. All app routes sit behind `Protected` (requires a session — either Supabase or the local fallback user).
- **Auth & hydration**: `AuthProvider` in `src/App.jsx` handles Supabase email/password signup/login, persisted sessions + `onAuthStateChange`, or the localStorage-gated local user when Supabase is absent (`jslingo-signed-out` key). Signup passes `username` in auth metadata; `handle_new_user()` creates the profile. On login, `gameStore.hydrateFromCloud` merges the Supabase profile/lessons/achievements with any pending local queue entries.
- **State & sync**: `useGameStore` (Zustand, persisted to localStorage) is the source of truth on the client. Every mutation enqueues an upsert via `enqueueSync` (`src/lib/sync.js`), which flushes to Supabase when online and retries on the `online` event — an offline-tolerant write-behind queue. Skip-sync for the local user is keyed on `userId === 'local-john'`.
- **Gamification rules** (in `src/lib/xp.js`, `src/lib/dates.js`, `src/state/gameStore.js`):
  - Exercise XP: 2 for first attempt, 1 otherwise, 0 when the top hint tier was used.
  - Lesson XP: 10 (15 for review lessons), +5 perfect, +5 first lesson of the day, halved (min 5) on repeats.
  - Levels: level N requires 100·N XP cumulative steps.
  - Streaks are computed per-user-timezone via `lib/dates.js` (`todayIn`, `nextStreak`) — always use these helpers, never raw `new Date()` day math, to avoid midnight-reset bugs.
  - Leagues: 10 tiers (Bronze → Diamond), weekly cohorts of 29 deterministic seeded bots (`lib/bots.js`) that accrue XP over the week; week boundaries computed in the user's timezone.
  - 14 achievements, evaluated in `withAchievements` in `gameStore.js`.
- **Lessons & grading**:
  - Curriculum is static data: units 1–5 (core JS, `curriculum.js`), 6–15 (full-stack, `fullstackCurriculum.js`), 16–17 (career, `careerCurriculum.js`). Lessons are linearly unlocked (`isLessonUnlocked`: previous lesson completed). Review lessons are generated by sampling earlier exercises.
  - Five exercise kinds: `quiz`, `predict-output`, `fill-blank`, `find-bug`, `write-code`, each rendered by its component in `src/components/exercises/`.
  - `write-code` exercises run in Sandpack (`LessonSandpack`) and are auto-graded by `GraderBar`: `source` checks are regexes against the `/index.js` code; `console`/`test`/`dom` checks execute inside a hidden sandboxed iframe (injected probe overrides `console.log`, supports exact/regex console matching and DOM assertions: exists/count/text/attr) and report back via `postMessage` with a 3.5 s timeout.

## Code style guidelines

- JavaScript/JSX with ES modules (`"type": "module"`); React function components with hooks. No TypeScript in app code.
- The codebase is written in a **compact, dense style**: minimal whitespace, multiple statements per line, arrow functions, inline logic in JSX. Match the surrounding density rather than reformatting.
- Styling is Tailwind-only. Use the design tokens in `tailwind.config.js` instead of raw hex values: `primary` `#58CC02` (Duolingo green), `dark-green`, `blue` `#1CB0F6`, `red`, `orange`, `purple`, `yellow`, `surface`, `ink`, `muted`, `line`; fonts `font-sans` (Nunito) and `font-mono` (JetBrains Mono); the 3D "press" shadows `shadow-press`, `shadow-press-blue`, `shadow-press-gray`. Shared component classes (`.btn-green`, `.btn-blue`, `.code-panel`, …) live in `src/index.css`.
- Icons come from `lucide-react`; brand/marketing colors follow the Duolingo-inspired palette.
- Accessibility is taken seriously: buttons have `aria-label`s, result lists use `aria-live`, and interactive elements use `type="button"`. Preserve these when editing components.
- New curriculum content goes in the `src/data/*Curriculum.js` files using the existing factory helpers (`q` quiz, `p` predict-output, `f` fill-blank, `bug` find-bug, `w` write-code) and the `consoleFiles`/`domFiles` Sandpack file builders. Exercise IDs follow `u{unit}-l{n}` / `u{unit}-r{n}` (review).

## Testing instructions

- **There is no automated test suite** and no test runner installed. Verification is manual:
  1. `npm run build` must succeed.
  2. `npm run dev`, then walk the affected flow in the browser (default local mode needs no login/Supabase).
  3. For grading changes, run a `write-code` lesson and confirm the checks pass with the lesson's `solutionFiles` code and fail with the `starterFiles` code.
- When adding streak/league/date logic, test across a timezone boundary (the helpers in `src/lib/dates.js` accept explicit timezones — use them).

## Database (Supabase)

`supabase/schema.sql` is run once in the Supabase SQL editor. Tables (all with RLS policies restricting rows to `auth.uid()`):

- `profiles` — one row per user, auto-created by the `on_auth_user_created` trigger (`handle_new_user()`); holds username, device-mode preference, xp, gems, streak, hearts, league tier, timezone, streak-freeze/repair state.
- `activity_days`, `lesson_progress`, `exercise_progress`, `achievements`, `league_weeks`, `league_bots`.

The client only ever upserts (see `src/lib/sync.js`); keep `onConflict` keys aligned with the schema's primary keys.

## Security considerations

- **Never commit `.env`** — it is gitignored and contains the Supabase anon key. Only the `VITE_SUPABASE_*` anon-key variables belong in client code; the anon key is safe to expose only because RLS policies on every table restrict access to the owning user.
- Grading code executes learner-written JavaScript inside a sandboxed iframe (`sandbox="allow-scripts"`) and the Sandpack preview uses a similarly restricted sandbox attribute list. Do not widen these sandbox permissions or inject learner code into the main document.
- All user-authored content (usernames, code) is rendered through React (escaped) — keep it that way; avoid `dangerouslySetInnerHTML`.
- Achievements/unlocks are computed client-side; treat cloud data as untrusted input when hydrating (`hydrateFromCloud` merges rather than blindly overwrites).

## Known quirks / housekeeping

- `js/game.js` + `js/three.min.js` ("Hollow Courts") and `src/pages/Home.tsx`, `src/lib/utils.ts`, `components.json`, `info.md` are leftovers not used by the app — don't wire new features into them.
- `gameStore` has stub actions (`refreshHearts`, `wrongAnswer` are no-ops) — hearts currently do not gate lessons in the store.
- The README's feature list (hearts/refill, practice-to-refill) describes intent; verify current behavior in `gameStore.js` before relying on it.
