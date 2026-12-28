#!/bin/bash
# the saves whose phase goes on into its film or its question at once, counted too; and the measure broken on purpose
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for p in "e4c5 e2c4" "e4c2 e4c1 e3c2"; do A+=("counted: cards of $p" "export NODRAW=1; node waystest.mjs $p --card --out \$FARM_OUT/card; a=\$?; node waystest.mjs $p --card --desk --out \$FARM_OUT/card; exit \$((a+\$?))"); done
A+=("planted: a throw under the card" "export NODRAW=1; PLANT=1 node waystest.mjs ch5 ch4 --card --out \$FARM_OUT/p && exit 1; echo 'the planted throw was found'; exit 0")
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/hand/33-continue-over-play.diff --mins 40 --rank 1 ${ON:+--on $ON} --by H-OWED-counted
