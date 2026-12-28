#!/bin/bash
# THE SEAM ALONE on the five (UNDER=1 declares it; no chapter touched), with the saves their plays really write, phone and desktop; and their plays continued from every save, declared for real
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
cat $K/hand/24-ways-endings.diff $K/exam/exam-tools.patch $K/hand/30-play-under-the-card.diff > $K/w8/under5.patch; git apply --check $K/w8/under5.patch || exit 1
for p in e5c4 e4c5 e5c2 e5c1 e5c3; do A+=("seam alone: cards of $p" "export NODRAW=1 UNDER=1; node waystest.mjs $p --card --out \$FARM_OUT/card; a=\$?; node waystest.mjs $p --card --desk --out \$FARM_OUT/card; exit \$((a+\$?))"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w8/under5.patch --mins 40 --rank 1 ${ON:+--on $ON} --by H-OWED-seam5
