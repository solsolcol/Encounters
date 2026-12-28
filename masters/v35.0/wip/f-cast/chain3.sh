#!/bin/sh
# chain3.sh: the tree chapter once more (its score's clock was missing from the stand-in page the first time), after chain2's scans
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast; cd $F/run; while ! grep -q SCANSDONE all.log; do sleep 6; done
[ -f out/e5c4.json ] || { sh $F/../heavy.sh timeout 1500 node --max-old-space-size=2600 scanch.mjs e5c4 > out/e5c4.log 2>&1; echo "e5c4 again exit $?" >> all.log; }; echo CHAIN3DONE >> all.log
