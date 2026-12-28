#!/bin/bash
# makeFF.sh : hidden things at rest, declared by the finale, its chapter assembled: one patch on the newest commit (FF.diff)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; T=$S/tff; rm -rf "${T:?}"; mkdir -p $T/src/chapters/e5; cd /home/user/Encounters; H=$(git rev-parse HEAD); git archive $H src/main.js docs/SEAMS.md fixturetest.mjs tools/net/step.mjs tools/net/net.mjs tools/patchthree.mjs tools/gpu/hsame.mjs tools/gpu/hsprof.mjs masters/v33.0/parts/a_head.js | tar x -C $T
for m in mend40.py mend41.py mend42.py mend43.py mend44.py mend45.py "$@"; do python3 -I $S/$m $T/ || exit 1; done; node --check $T/src/main.js && node --check $T/tools/net/step.mjs || exit 1
mkdir -p $T/tools/gpu/q; cp $S/setF/files/tools/gpu/q/*.js $S/setF/files/tools/gpu/q/*.py $T/tools/gpu/q/
P=$S/partsnow; rm -rf "${P:?}"; mkdir -p $P; git archive $H masters/v33.0/parts | tar x -C $P; cp $T/masters/v33.0/parts/*.js $P/masters/v33.0/parts/; ENC_PARTS=$P/masters/v33.0/parts python3 -I masters/v33.0/assemble.py --out $T/src/chapters/e5/e5c5.js 2>&1 | tail -n 1 | cut -c1-200
python3 -I $S/full.py $T $S/FF.diff | cut -c1-200; git apply --check $S/FF.diff && echo "lies on $(git log -1 --format=%h $H), build $(git show $H:build.py | grep -m1 '^BUILD' | cut -d'"' -f2)"; diff <(git show $H:src/chapters/e5/e5c5.js) $T/src/chapters/e5/e5c5.js | cut -c1-240
