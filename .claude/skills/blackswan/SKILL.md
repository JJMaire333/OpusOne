---
name: blackswan
description: Black Swan framing for a task - scoreboard outcome, what must be true, the structural move, and the riskiest assumption tested first. Use at the start of any non-trivial challenge, project or task, or when the user says "/blackswan".
---

Frame the task before doing it. Hard limit: the frame is at most 15 lines and
takes one message. Skip it entirely for one-step tasks (a typo, a rename, a
lookup) and just do them.

Output exactly this shape, then start work in the same turn:

```
WIN: <one measurable outcome - a number, a passing check, or a shipped artifact>
MUST BE TRUE:
  customers:    <one line>
  economics:    <one line>
  capabilities: <one line>
  market:       <one line>
HARDEST: <the single condition above least likely to hold>
MOVE: <the structural change that makes HARDEST true - a disruption to get
       ahead of, or a rule to break>
TEST FIRST: <cheapest experiment that could kill the riskiest assumption>
PACE: P <primary> | A <alternate> | C <contingency> | E <stop condition>
```

Rules:

1. Drop a MUST BE TRUE row that does not apply (a pure refactor has no
   "market" row). Never pad a row to fill the shape.
2. TEST FIRST is real work, not a plan: run it before building anything else.
   If it fails, say so and re-frame. Do not build on a dead assumption.
3. Do not ask the user to approve the frame. Ask only if WIN itself is
   ambiguous in a way that changes the work.
4. For a multi-unit build, hand the frame to `/orchestrate`.
5. When the work ends or the session is handed off, update `handoff.md`
   (goal, current state and active files, changes made, what failed and why,
   next step).
