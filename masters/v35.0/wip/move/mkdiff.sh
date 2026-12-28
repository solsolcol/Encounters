#!/bin/bash
# mkdiff.sh <out.diff>: all my tree has over its commit, as one patch (new files too); and whether it lies on the branch as it is now
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/move/tree; git add -N $(git ls-files --others --exclude-standard | grep -v '^node_modules$') 2>/dev/null; git diff --binary HEAD -- . ':!node_modules' > "$1"; ls -la "$1"; git diff --stat HEAD -- . ':!node_modules' | tail -20
T=$(mktemp -d); GIT_INDEX_FILE=$T/i git read-tree claude/vigilant-maxwell-frsy11 && GIT_INDEX_FILE=$T/i git apply --cached --check "$1" && echo "lies on $(git log --oneline -1 claude/vigilant-maxwell-frsy11 | cut -c1-60)"; rm -rf $T
