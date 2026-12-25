#!/bin/bash
# the five again, with the two places the plays found: every save a card (phone and desktop), e4c5, e5c1, e5c2, e5c4 continued from every save their plays write, and chapter 2's one order without the mend, as a control
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
cat $K/hand/24-ways-endings.diff $K/exam/exam-tools.patch $K/hand/31-continue-five.diff > $K/w8/five-all.patch; git apply --check $K/w8/five-all.patch || exit 1
for p in e5c4 e4c5 e5c2 e5c1 e5c3; do A+=("five: cards of $p" "export NODRAW=1; node waystest.mjs $p --card --out \$FARM_OUT/card; a=\$?; node waystest.mjs $p --card --desk --out \$FARM_OUT/card; exit \$((a+\$?))"); done
for p in e5c4 e4c5 e5c2 e5c1; do A+=("five: played $p" "export NODRAW=1; node tools/exam/exam.mjs $p --screens phone --lanes 1 --only play-phone-A --out \$FARM_OUT | tail -n 14; node tools/exam/exam.mjs $p --screens phone --lanes 2 --only from-phone --out \$FARM_OUT | tail -n 40; grep -h 'the card' \$FARM_OUT/$p/from*/log.txt | cut -c10-260 | sort | uniq -c"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w8/five-all.patch --mins 55 --rank 1 ${ON:+--on $ON} --by H-OWED-five
