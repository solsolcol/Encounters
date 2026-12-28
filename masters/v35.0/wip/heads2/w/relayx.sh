#!/bin/bash
# relayx.sh: relay2.sh for another copy of mine: TREE=<its folder> relayx.sh <commit> <diff> ...
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/heads2/$TREE || exit 1; git reset -q; git ls-files -z -- masters/v35.0/wip | git update-index -z --skip-worktree --stdin; git checkout -q -f -- . ; git clean -fdq -e node_modules -e dist .; git checkout -q --detach $1 2>&1 | tail -1; git ls-files -z -- masters/v35.0/wip | git update-index -z --skip-worktree --stdin; rm -rf masters/v35.0/wip; git log -1 --format='on %h %s' | cut -c1-110; git status --porcelain | head -3
for D in "${@:2}"; do git apply $EXC --3way --index --whitespace=nowarn "$D" 2>&1 | grep -v "Falling\|cleanly\|^warning" | head -20; echo "-- $D"; git diff --name-only --diff-filter=U | sort -u; done
