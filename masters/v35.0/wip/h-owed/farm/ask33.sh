#!/bin/bash
# the five small mends, each by the harness's card: every phase a save can carry
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for k in e4c5 e5c1 e5c2 e5c3 e5c4; do cat $S/accepted/continue-$k.diff; done > $K/w7/five-only.patch; cat $K/hand/24-ways-endings.diff $K/w7/five-only.patch > $K/w7/five.patch; git apply --check $K/w7/five.patch || exit 1
for p in ${1:-e5c4 e5c3 e5c2 e5c1 e4c5}; do A+=("card mended: $p" "NODRAW=1 node waystest.mjs $p --card --out \$FARM_OUT/card"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w7/five.patch --mins 30 --rank 1 --on card2 --by H-OWED-five2
