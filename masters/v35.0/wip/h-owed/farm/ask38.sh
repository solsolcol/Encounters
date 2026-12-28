#!/bin/bash
# the five Continue mends as one parcel over the tip, their proof on GitHub: every save a card on a phone and a desktop, and each chapter played whole and continued from every save that play wrote
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
cat $K/hand/24-ways-endings.diff $K/exam/exam-tools.patch $K/hand/31-continue-five.diff > $K/w8/five-all.patch; git apply --check $K/w8/five-all.patch || exit 1
for p in e4c5 e5c1 e5c2 e5c3 e5c4; do A+=("five: cards of $p" "export NODRAW=1; node waystest.mjs $p --card --out \$FARM_OUT/card; a=\$?; node waystest.mjs $p --card --desk --out \$FARM_OUT/card; exit \$((a+\$?))"); done
for p in e4c5 e5c1 e5c2 e5c3 e5c4; do A+=("five: played $p" "export NODRAW=1; node tools/exam/exam.mjs $p --screens phone --lanes 1 --only play-phone-A --out \$FARM_OUT | tail -n 14; node tools/exam/exam.mjs $p --screens phone --lanes 2 --only from-phone --out \$FARM_OUT | tail -n 30; grep -h 'the card' \$FARM_OUT/$p/from*/log.txt | cut -c10-260 | sort | uniq -c"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w8/five-all.patch --mins 55 --rank 1 --on github --by H-OWED-five
