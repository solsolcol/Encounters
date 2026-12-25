#!/bin/sh
# recut.sh : the whole parcel cut again on the project's newest commit (t/ is made anew; see.diff)
set -e; cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/see; P=/home/user/Encounters; git -C $P rev-parse ${1:-HEAD} > base.txt; B=$(cat base.txt); rm -rf ./t; mkdir t
for f in src/main.js masters/v33.0/parts/b_world.js masters/v33.0/parts/a_head.js tools/patchthree.mjs fixturetest.mjs docs/SEAMS.md docs/WORKFLOW.md tools/gpu/hsame.mjs tools/gpu/still.mjs tools/probes/e5c5whole.mjs; do mkdir -p t/$(dirname $f); git -C $P show $B:$f > t/$f; done
for m in m0 m1 m2 m3; do python3 -I $m.py t/ > recut.log 2>&1 || { cat recut.log; echo "STOPPED at $m"; exit 1; }; done
python3 -I sure.py t/src/main.js t/masters/v33.0/parts/b_world.js > recut.log 2>&1 || { cat recut.log; echo "STOPPED at sure"; exit 1; }
python3 -I ../setN/lay.py t/ > recut.log 2>&1 || { cat recut.log; echo "STOPPED at set N"; exit 1; }
cp unseen.mjs t/tools/gpu/unseen.mjs; [ -f costs.md ] && cp costs.md t/docs/V35.0-COSTS.md
sh mkdiff.sh; node --check t/src/main.js && node --check t/tools/gpu/unseen.mjs && node --check t/fixturetest.mjs && node --check t/tools/patchthree.mjs && node --check t/tools/gpu/still.mjs && node --check t/tools/gpu/hsame.mjs && node --check t/tools/probes/e5c5whole.mjs && echo "cut on $B: $(sha1sum see.diff | cut -c1-12)"
