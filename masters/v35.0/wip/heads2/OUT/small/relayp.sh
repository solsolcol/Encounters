#!/bin/bash
# relayp.sh <commit> <DIR3's final diff> <my Pim diff> : tp laid anew: the commit + the opening in the index, Pim's piece in the files
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/heads2/tp || exit 1; git reset -q; git ls-files -z -- masters/v35.0/wip | git update-index -z --skip-worktree --stdin; git checkout -q -f -- . ; git clean -fdq -e node_modules -e dist .; git checkout -q --detach $1 2>&1 | tail -1; git ls-files -z -- masters/v35.0/wip | git update-index -z --skip-worktree --stdin; rm -rf masters/v35.0/wip; git log -1 --format='on %h %s' | cut -c1-110; git status --porcelain | head -3
git apply --3way --index --whitespace=nowarn "$2" 2>&1 | grep -v "Falling\|cleanly\|^warning" | head; echo "-- the opening"; git diff --name-only --diff-filter=U
