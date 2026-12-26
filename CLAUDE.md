# Opus One (Black Swan BSM)

React 19 + Vite 8 + Tailwind 4 single-page app, Supabase backend, Vercel
serverless functions in `api/`, one Supabase edge function
(`supabase/functions/stripe-webhook`).

## Commands

- `npm run dev` - local dev server
- `npm run lint` - ESLint
- `npm run build` - production build (the check Vercel runs)

There is no test suite. "Green" means `npm run build` passes and
`npx eslint <files you touched>` reports nothing new. Repo-wide lint already
fails (325 errors at 2026-12-26), so do not use it as a gate.

## Working protocol

- Start every non-trivial task with the `/blackswan` frame (at most 15 lines),
  then run its TEST FIRST step before building.
- Multi-unit builds go through `/orchestrate` (parallel `implementer`
  subagents in worktrees).
- PACE: 2 attempts primary, 2 alternate, 1 contingency, then stop with a
  5-line diagnostic. A hook blocks a third identical build/lint/test run made
  without a file change.
- `handoff.md` is the resume point. It is injected at session start: read it,
  check the active files, continue from "Next step". Update it at the end.

## Repo facts

- `src/views/SystemView.jsx` is 2,600 lines. Grep for the section you need;
  do not read it whole.
- `OpusOneApp.jsx` (138 KB, repo root) is imported by nothing. `*.bak` files
  and the empty `ddg_*` files are leftovers too. None are live code.
- Never print the contents of `.env` or `supabase_keys.txt`.
