#!/bin/bash
# THE SEAM DECLARED IN ALL TWENTY-FOUR, a card a save (the plain phases and the plays' own), with the check that looks again at what moves by itself
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
python3 -I $K/w8/declare.py e5c4 e5c3 e5c2 e5c1 e4c5 e4c4 e4c3 e4c2 e4c1 e3c5 e3c4 e3c3 e3c2 e3c1 e2c5 e2c4 e2c3 e2c2 e2c1 ch5 ch4 ch3 ch2 ch1 | tail -n 1; cp $K/hand/32-play-under-declared.diff $K/w8/declared-all24.diff
cat $K/hand/24-ways-endings.diff $K/hand/30-play-under-the-card.diff $K/w8/declared-all24.diff > $K/w8/all24.patch; git apply --check $K/w8/all24.patch || exit 1
for p in "e5c4 e5c3" "e4c4 e4c3" "e4c2 e4c1" "e3c5 e3c4" "e3c3 e3c2" "e3c1 e2c5" "e2c4 e2c3" "e2c2 e2c1" "ch5 ch4" "ch3 ch2 ch1"; do A+=("declared: cards of $p" "export NODRAW=1; node waystest.mjs $p --card --out \$FARM_OUT/card; a=\$?; node waystest.mjs $p --card --desk --out \$FARM_OUT/card; exit \$((a+\$?))"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w8/all24.patch --mins 55 --rank 1 ${ON:+--on $ON} --by H-OWED-decl24
