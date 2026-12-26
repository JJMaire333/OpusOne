# Handoff

## Goal

Make Black Swan work run more efficiently in Claude Code: the framing, PACE
limits and handoff routine happen automatically instead of being retyped, and
multi-part builds run in parallel.

## 1. Current state / active files

- `CLAUDE.md` - project guide and working protocol
- `.claude/settings.json` - deny rules and hooks
- `.claude/hooks/session-start.sh` - injects this file at session start
- `.claude/hooks/pace-guard.sh` - blocks a 3rd identical build/lint/test run
  made without a file edit
- `.claude/skills/blackswan/SKILL.md` - `/blackswan` frame, 15 lines max
- `.claude/skills/orchestrate/SKILL.md` - `/orchestrate` wave coordinator
- `.claude/agents/implementer.md`, `.claude/agents/scrum-master.md`

Baseline on 2026-12-26: `npm run build` passes. `npm run lint` fails with 325
errors and 22 warnings, all predating this work.

## 2. Changes made

Added the files above. No application code was changed.

Sources reviewed: BenjaminHolderbein/claude-orchestrate (waves, worktrees,
implementer contract - adapted), hediem/HookGuard (loop breaker and hook
wiring - reimplemented as one local script, not installed), sohei56/maul-team
(delegate-mode lead, state file as resume point, deny list - adapted),
VoltAgent scrum-master.md (cheap-model coordinator - kept, checklists dropped).

## 3. What failed, why, wrong assumptions ruled out

- Assumed lint could be a commit gate. Wrong: it already fails repo-wide, so
  the gate is build plus eslint on touched files only.
- Ruled out installing HookGuard itself: it needs a global npm install and a
  local SQLite store, neither of which survives a cloud session.
- Ruled out adopting maul-team whole: it needs tmux, Agent Teams and a Mac
  app, and its ceremonies cost more tokens than this one-app repo justifies.
- Unverified: the hooks were tested by piping sample input to the scripts,
  not yet inside a live session, because hooks load at session start.

## Next step

Start a new session in this repo and confirm (a) this file appears in context
without asking and (b) `/blackswan` and `/orchestrate` are listed. Then pick
the first real task; a candidate is clearing the 325 lint errors by file
group with `/orchestrate`.
