#!/bin/sh
# gitsave.sh "<message>" <path...>   (v28.0) add, commit and push ONLY the paths given, one saver at a time (several
# helpers work in one tree: the lock keeps their commits from colliding). The message begins with the version.
# Never `git add -A` from a helper: another helper's half-written files are in the same tree.
msg=$1; shift
[ $# -gt 0 ] || { echo "gitsave: no paths"; exit 2; }
exec 8>/tmp/encounters-git.lock; flock 8
cd "$(dirname "$0")/.." || exit 2
# (27 Nov 2026, R9: the session that wrote this was bricked when GitHub's `main` went, and its branch name and session
# link were written in here. The branch is the one checked out, and the session is this machine's own: a new session
# saves to its own branch, never to an old one, without anyone editing this file.)
br=$(git rev-parse --abbrev-ref HEAD)
[ "$br" != HEAD ] || { echo "gitsave: no branch checked out"; exit 2; }
sid=${CLAUDE_CODE_REMOTE_SESSION_ID#cse_}
sess=${ENC_SESSION_URL:-https://claude.ai/code/session_${sid:-unknown}}
# (27 Nov 2026, Chad's R13: "Yes, keep it updated") every branch named in tools/mirror-branches.txt is brought up to
# this commit too, so a NEW session, made from the repository's default branch, starts from the latest work. Only ever
# a fast-forward: a branch that has moved on its own is never forced, it is reported.
mirror() {
  [ -f tools/mirror-branches.txt ] || return 0
  grep -v '^#' tools/mirror-branches.txt | while read -r m; do
    [ -n "$m" ] && [ "$m" != "$br" ] || continue
    ok=0; for i in 1 2; do if git push -q origin "HEAD:refs/heads/$m"; then ok=1; break; fi; sleep 4; done
    [ $ok = 1 ] || echo "gitsave: could not bring $m up to date (never forced: has it moved on its own?)"
  done
}
# (a path already staged as deleted, by git rm, is not added again: `git add` refuses it; the commit records it)
for p in "$@"; do if [ -e "$p" ] || git ls-files --error-unmatch -- "$p" >/dev/null 2>&1; then git add -A -- "$p" || exit 1; fi; done
# (25 Dec 2026: a remark in the middle of a line of one tool swallowed the rest of that line, and for seven minutes the build refused every tip, and with it every helper's check) WHAT THE BUILD WOULD REFUSE
# DOES NOT GO OUT: the scripts this commit changes go through the build's own scan first, a fraction of a second
js=$(git diff --cached --name-only --diff-filter=AM -- "$@" | grep -E '^(src/.*|masters/v[0-9.]+/parts/.*|tools/.*)\.js$')
if [ -n "$js" ]; then say=$(node tools/swallowscan.mjs $js 2>&1) || { echo "gitsave: NOT SAVED, the build would refuse it:"; echo "$say" | tail -n 8; git reset -q -- "$@"; exit 3; }; fi
# (25 Dec 2026, L-CAM's find: a disk that filled for a minute cut the assembling off, the chapter's parts went out without the file they make, and for eight minutes nobody's check could build) A CHAPTER'S PARTS GO OUT
# WITH THE FILE THEY MAKE: two seconds, asked only when parts or a chapter's file are in the commit
if git diff --cached --name-only -- "$@" | grep -qE '^masters/(up|v[0-9.]+)/([a-z0-9]+/)?(parts|script|pinned)/|^masters/v[0-9.]+/assemble\.py$|^src/chapters/'; then say=$(python3 -I tools/assemble.py --same --brief 2>&1) || { echo "gitsave: NOT SAVED, a chapter is not the file its parts make (python3 -I tools/assemble.py --chapter <key>):"; echo "$say" | tail -n 6; git reset -q -- "$@"; exit 4; }; fi
# (2 Jan 2027: a chapter went out without its parts, which stood changed in a folder this save had not named, and eighteen machines found in turn that it does not build) AND NEITHER HALF IS LEFT BEHIND: what is changed here of a chapter's file or its parts is in the save, or the save says which is not
if git diff --cached --name-only -- "$@" | grep -qE '^masters/(up|v[0-9.]+)/([a-z0-9]+/)?(parts|script|pinned)/|^masters/v[0-9.]+/assemble\.py$|^src/chapters/'; then half=$(git diff --name-only | grep -E '^masters/(up|v[0-9.]+)/([a-z0-9]+/)?(parts|script|pinned)/|^masters/v[0-9.]+/assemble\.py$|^src/chapters/'); [ -z "$half" ] || { echo "gitsave: NOT SAVED, half of a chapter would be left behind; name these too:"; echo "$half" | head -n 12; git reset -q -- "$@"; exit 3; }; fi
# (25 Dec 2026: a helper's broken command line committed into this tree instead of its own copy, and the next push carried it out. The hook, tools/hooks/pre-commit, laid here, refuses every commit in this tree but this one)
cmp -s tools/hooks/pre-commit .git/hooks/pre-commit 2>/dev/null || { [ -d .git/hooks ] && cp tools/hooks/pre-commit .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit; }
ENC_SAVE=1 git commit -q -m "$msg

Co-Authored-By: ${ENC_COAUTHOR:-Claude Opus 5.5} <noreply@anthropic.com>
Claude-Session: $sess" -- "$@" && { for i in 1 2 3 4; do git push -q -u origin "$br" && break; sleep $((i * 4)); done; mirror; git log --oneline -1; }
