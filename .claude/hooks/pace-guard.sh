#!/usr/bin/env bash
# PreToolUse PACE loop breaker.
# Re-running the same build/lint/test command with no file edit in between
# cannot change the result. Third identical run is blocked (exit 2) and the
# agent is told to escalate Primary -> Alternate instead of retrying.
# Any Edit/Write resets the counter. Fails open on any internal error.
set -u
command -v jq >/dev/null 2>&1 || exit 0
input="$(cat)"
tool="$(printf '%s' "$input" | jq -r '.tool_name // empty' 2>/dev/null)" || exit 0
sid="$(printf '%s' "$input" | jq -r '.session_id // "nosession"' 2>/dev/null | tr -cd 'A-Za-z0-9_-')"
state="${TMPDIR:-/tmp}/pace-guard-${sid:-nosession}"

case "$tool" in
  Edit|Write|NotebookEdit) rm -f "$state"; exit 0 ;;
  Bash) ;;
  *) exit 0 ;;
esac

cmd="$(printf '%s' "$input" | jq -r '.tool_input.command // empty' 2>/dev/null)"
# Only commands whose outcome depends on the code: build, lint, test, deploy.
printf '%s' "$cmd" | grep -Eq '(^|[;&| ])(npm|npx|pnpm|yarn|vite|eslint|vitest|node|deno|supabase|vercel)( |$)' || exit 0

hash="$(printf '%s' "$cmd" | cksum | cut -d' ' -f1)"
prev_hash=""; count=0
[ -f "$state" ] && read -r prev_hash count < "$state"
if [ "$hash" = "$prev_hash" ]; then count=$((count + 1)); else count=1; fi
printf '%s %s\n' "$hash" "$count" > "$state" 2>/dev/null || exit 0

if [ "$count" -ge 3 ]; then
  echo "PACE guard: this exact command has already run twice with no file change in between, so a third run cannot produce a different result. Escalate: Primary -> Alternate (different approach), then Contingency (minimal deterministic path), then Emergency (stop, 5-line diagnostic). Edit a file or change the command to continue." >&2
  exit 2
fi
exit 0
