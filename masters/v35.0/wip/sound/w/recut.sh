#!/bin/bash
# recut.sh <commit> [engine|all] : my piece laid over a commit, in an index of its own (nothing of the tree is touched); the diff to OUT/sound-<engine|all>.diff
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/sound/trial || exit 1; TIP=$1; W=$S/ag/sound/w/recut; rm -rf $W; mkdir -p $W/src $W/docs
git show $TIP:src/main.js > $W/src/main.js && python3 $S/ag/sound/w/engine.py $W >/dev/null || exit 1
git show $TIP:docs/SEAMS.md > $W/docs/SEAMS.md && python3 $S/ag/sound/w/seams.py $W >/dev/null || exit 1
export GIT_INDEX_FILE=$W/index; git read-tree $TIP
for f in src/main.js docs/SEAMS.md; do git update-index --add --cacheinfo 100644,$(git hash-object -w $W/$f),$f; done
unset GIT_INDEX_FILE; git diff --binary -- fixturetest.mjs chaptertest.mjs tools/probes/mixrender.mjs src/films/hear.mjs tools/films > $W/rest.diff; export GIT_INDEX_FILE=$W/index
git apply --cached --3way $W/rest.diff 2>&1 | grep -v "^Applied\|^Performing\|cleanly" ; git diff --cached --binary $TIP > $S/ag/sound/OUT/sound-engine.diff; git diff --cached --stat $TIP | tail -12
