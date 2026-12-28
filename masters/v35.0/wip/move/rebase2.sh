#!/bin/bash
# rebase2.sh <key>: my second tree (t2) again on the newest tip: its patch off, the tip's files out, the patch on, the chapter made again
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/move/t2; T=claude/vigilant-maxwell-frsy11
git add -A docs masters src tools; git diff --cached --binary HEAD > /tmp/move-t2.diff; cp /tmp/move-t2.diff $S/ag/move/.t2-before-rebase.diff
git reset -q --hard HEAD; H=$(git -C /home/user/Encounters rev-parse $T); git checkout -q --detach $H; git log --oneline -1 | cat
git apply --3way --exclude='src/chapters/*' /tmp/move-t2.diff 2>&1 | grep -v "cleanly\|Falling back" || true
git status --short | grep "^U\|^AA" || true; git reset -q
python3 -I tools/assemble.py --chapter $1
