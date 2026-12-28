#!/bin/bash
# THE PROOF OF THE PARCEL (hand/33: the seam, declared in all 24, the harness): every save a card on both screens; the five played whole and continued from every save their plays write; the harnesses that come by a card; the fixture
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
cat $K/hand/33-continue-over-play.diff $K/exam/exam-tools.patch > $K/w8/proof.patch; git apply --check $K/w8/proof.patch || exit 1
A+=("parcel: fixture" "node fixturetest.mjs 2>&1 | tail -n 40")
for p in e5c4 e4c5 e5c2 e5c1 e5c3; do A+=("parcel: played $p" "export NODRAW=1; node tools/exam/exam.mjs $p --screens phone --lanes 1 --only play-phone-A --out \$FARM_OUT | tail -n 14; node tools/exam/exam.mjs $p --screens phone --lanes 2 --only from-phone --out \$FARM_OUT | tail -n 40; grep -h 'the card' \$FARM_OUT/$p/from*/log.txt | cut -c10-260 | sort | uniq -c"); done
A+=("parcel: resume state restart menu" "node runtests.mjs resume state restart menu")
for p in "e5c4 e5c3" "e5c2 e5c1 e4c5" "e4c4 e4c3" "e4c2 e4c1" "e3c5 e3c4" "e3c3 e3c2" "e3c1 e2c5" "e2c4 e2c3 e2c2 e2c1" "ch5 ch4 ch3 ch2 ch1"; do A+=("parcel: cards of $p" "export NODRAW=1; node waystest.mjs $p --card --out \$FARM_OUT/card; a=\$?; node waystest.mjs $p --card --desk --out \$FARM_OUT/card; exit \$((a+\$?))"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w8/proof.patch --mins 58 --rank 1 ${ON:+--on $ON} --by H-OWED-parcel
