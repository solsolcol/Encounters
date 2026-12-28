#!/bin/bash
# level.sh: everything of mine cut again on the branch as it stands NOW (the engine, its test, the seam's row, both chapters' diffs): run it before any hand-over, or a diff takes back what others laid meanwhile
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; cd /home/user/Encounters; T=origin/claude/vigilant-maxwell-frsy11; git fetch -q origin claude/vigilant-maxwell-frsy11; git log $T --oneline -1 | cut -c1-90
git show $T:src/films/over.mjs | cmp -s - $L/over.laid.mjs && git show $T:src/films/heads.mjs | cmp -s - $L/heads.laid.mjs || { echo "STOP: src/films changed on the branch"; exit 1; }
git archive $T src package.json | tar x -C $L/t2 --exclude=src/chapters; git show $T:src/main.js > $L/main.laid.js; git show $T:src/films/looks.mjs > $L/looks.laid.mjs; python3 $L/mend4.py && python3 $L/mend5.py && python3 $L/fix4.py && node --check $L/t2/fixturetest.mjs || exit 1
for c in "$@"; do python3 $L/ch/mkdiff.py $c | tr '\n' ';'; echo; done
grep "^-" $L/ch/$1/mends.diff | grep -v "^---" | wc -l
