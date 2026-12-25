#!/bin/bash
# join.sh <out.diff> [diffs...]: my library as it stands (tree/) and those pieces, as one patch over the branch's newest; says what does not lie
cd /home/user/Encounters; P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; O=$1; shift; I=$(mktemp -u /tmp/pla-index.XXXXXX); export GIT_INDEX_FILE=$I; B=$(git rev-parse HEAD); git read-tree $B
for f in "$@"; do git apply --cached "$f" 2>/dev/null || echo "NOT $(basename $f)"; done; for f in $(cd $P/tree && ls src/people/*.mjs); do h=$(git hash-object -w $P/tree/$f); git update-index --add --cacheinfo "100644,$h,$f"; done; git diff --cached --no-color $B > "$O"; rm -f $I; echo "over $(git rev-parse --short $B): $(grep '^+++' "$O" | cut -c7- | tr '\n' ' ') $(wc -c < "$O")"
