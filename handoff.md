# Handoff

## Goal
Research the OSINT4All start.me page and define how to build an agent dedicated to finding information about anything. Target outcome: a sourced, confidence-rated dossier from any question (see docs/osint-agent-research.md).

## 1. Current state, active files
- `docs/osint-agent-research.md`: research, scoreboard, what-must-be-true, structural move (a machine-readable tool registry), architecture, build order.
- `handoff.md`: this file.
- Existing OSINT code: `api/osint.js` (single-shot edge fetcher), `src/utils/neural_kernel.js`, `src/components/FridayAgent.jsx`.
- Branch: `claude/pensive-edison-dk40x6`. Nothing committed or pushed yet.

## 2. Changes made
- Added the two files above. No source code changed.

## 3. What failed and why, assumptions ruled out, next step
- **Failed:** reading https://start.me/p/L1rEYQ/osint4all. The sandbox returns `getaddrinfo ENOTFOUND start.me`, so the host is not in the network allowlist.
- **Wrong assumption:** that the page could be fetched or scraped directly. It cannot from here. Its contents are unknown, and the research doc says so.
- **Ruled out:** guessing the page's contents from general OSINT knowledge.
- **Unchecked:** `supabase_keys.txt` is tracked in git. It was not opened. It may hold more than the public anon key.
- **Next step:**
  1. Get the page contents: allow `start.me` in the environment, or paste or export the links.
  2. Convert the links into registry rows (capability, input, output, adapter).
  3. Build the 30-question benchmark and run the bare-agent baseline. This is the riskiest assumption, so it comes first.

## New-session checklist
1. Read handoff.md
2. Check the current files
3. Continue from the next step
