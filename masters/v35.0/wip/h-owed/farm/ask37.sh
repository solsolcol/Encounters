#!/bin/bash
# THE SEAM playUnder TRIED ON EVERY OLDER CHAPTER (none of them changed: UNDER=1 declares it for them), every save a card; and the fixture's own proof
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=("fixture with the seam" "node fixturetest.mjs 2>&1 | tail -n 40")
cat $K/hand/24-ways-endings.diff $K/hand/30-play-under-the-card.diff > $K/w8/under.patch; git apply --check $K/w8/under.patch || exit 1
for p in "e5c4 e5c3" "e5c2 e5c1" e4c5 "e4c4 e4c3" "e4c2 e4c1" "e3c5 e3c4" "e3c3 e3c2" "e3c1 e2c5" "e2c4 e2c3" "e2c2 e2c1" "ch5 ch4" "ch3 ch2"; do A+=("under: $p" "UNDER=1 NODRAW=1 node waystest.mjs $p --card --out \$FARM_OUT/card"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w8/under.patch --mins 55 --rank 2 --on github --by H-OWED-under
