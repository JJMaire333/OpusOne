#!/usr/bin/env bash
# SessionStart: inject handoff.md so every session resumes from "Next step"
# without the user asking for it. Output on stdout becomes session context.
set -u
root="${CLAUDE_PROJECT_DIR:-$(pwd)}"
f="$root/handoff.md"
[ -f "$f" ] || exit 0
echo "=== handoff.md (resume from 'Next step'; verify active files before editing) ==="
head -c 6000 "$f"
echo
echo "=== working tree ==="
git -C "$root" status -sb 2>/dev/null | head -15
exit 0
