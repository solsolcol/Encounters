#!/bin/bash
# CONTINUE'S CARD, every chapter, every phase a save can carry, as they are (lists alone)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for p in "e5c5" "e5c4" "e5c3" "e5c2" "e5c1" "e4c5" "e4c4 e4c3" "e4c2 e4c1" "e3c5 e3c4" "e3c3 e3c2" "e3c1 e2c5" "e2c4 e2c3" "e2c2 e2c1" "ch5 ch4 ch3 ch2 ch1"; do A+=("card: $p" "NODRAW=1 node waystest.mjs $p --card --out \$FARM_OUT/card"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/hand/24-ways-endings.diff --mins 40 --rank 1 --on github --by H-OWED-cards
