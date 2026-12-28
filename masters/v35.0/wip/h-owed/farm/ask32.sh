#!/bin/bash
# CONTINUE'S CARD in the five sister chapters as they are: on the second machine, now (their mends wait on these lists)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for p in e5c4 e5c3 e5c2 e5c1 e4c5; do A+=("card now: $p" "NODRAW=1 node waystest.mjs $p --card --out \$FARM_OUT/card"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/hand/24-ways-endings.diff --mins 30 --rank 1 --on card2 --twice --by H-OWED-five
