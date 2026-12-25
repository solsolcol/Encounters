#!/bin/bash
# THE SEAM DECLARED FOR REAL in the five: each played whole by taps and continued from every save its play writes; the engine's harnesses that come by the card
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
cat $K/hand/24-ways-endings.diff $K/exam/exam-tools.patch $K/hand/30-play-under-the-card.diff $K/hand/32-play-under-declared.diff > $K/w8/declared5.patch; git apply --check $K/w8/declared5.patch || exit 1
for p in e5c4 e4c5 e5c2 e5c1 e5c3; do A+=("declared: played $p" "export NODRAW=1; node tools/exam/exam.mjs $p --screens phone --lanes 1 --only play-phone-A --out \$FARM_OUT | tail -n 14; node tools/exam/exam.mjs $p --screens phone --lanes 2 --only from-phone --out \$FARM_OUT | tail -n 40; grep -h 'the card' \$FARM_OUT/$p/from*/log.txt | cut -c10-260 | sort | uniq -c"); done
A+=("declared: resume state restart" "node runtests.mjs resume state restart menu") ; A+=("declared: ways of five" "NODRAW=1 node waystest.mjs e4c5 e5c1 e5c2 e5c3 e5c4 --out \$FARM_OUT/ways")
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w8/declared5.patch --mins 55 --rank 1 ${ON:+--on $ON} --by H-OWED-decl5
