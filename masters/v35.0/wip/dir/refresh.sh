#!/bin/bash
# refresh.sh <the others' diffs, in order>: my copy brought to MAIN's newest commit, the others' newest pieces laid (in the index), then mine over them (first run save.sh)
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir; cd $D/tree || exit 1; T=$(git -C /home/user/Encounters rev-parse HEAD); P="masters/v32.0/parts"
git reset -q --hard HEAD; rm -f $P/z_shots.js $P/c_yhome.js; git checkout -q --detach $T; git log --oneline -1 | cut -c1-80
bash $D/base.sh "$@" || exit 1
python3 $D/meet.py; git add -u .; python3 -I tools/assemble.py --chapter e5c3 | tail -1 | cut -c1-60; git add src/chapters/e5/e5c3.js; python3 $D/allow.py; git add docs/inventory/allow.json
M="$P/c_yfilm.js $P/c_cast.js $P/z_tail.js"; git ls-files -s -- $M > $D/save/base-index.txt
git apply --3way $D/save/parts.diff 2>&1 | grep -v "Falling\|cleanly" | head
# (the index goes back to the others' own versions of those files, so that `git diff` is mine alone)
while read mode sha stage path; do git update-index --cacheinfo "$mode,$sha,$path"; done < $D/save/base-index.txt
cp $D/save/own/$P/*.js $P/; cp $D/save/own/docs/V35.0-E5C4.md docs/; grep -rln "^<<<<<<<" $P src/main.js | head; git diff --stat | tail -5 | cut -c1-120
