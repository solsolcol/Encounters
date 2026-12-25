#!/bin/bash
# the five sister chapters with their mend, PLAYED: to the sealed card by real taps, then Continue from every save that play wrote, its card watched and a minute played on
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for k in e4c5 e5c1 e5c2 e5c3 e5c4; do cat $S/accepted/continue-$k.diff; done > $K/w7/five-only.patch; cat $K/exam/exam-tools.patch $K/w7/five-only.patch > $K/w7/five-play.patch; git apply --check $K/w7/five-play.patch || exit 1
for p in ${1:-e5c4 e5c3 e5c2 e5c1 e4c5}; do A+=("played with the mend: $p" "export NODRAW=1; node tools/exam/exam.mjs $p --screens phone --lanes 1 --only play-phone-A --out \$FARM_OUT | tail -n 14; node tools/exam/exam.mjs $p --screens phone --lanes 3 --only from-phone --out \$FARM_OUT | tail -n 30; grep -h 'the card' \$FARM_OUT/$p/from*/log.txt | cut -c10-260 | sort | uniq -c"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w7/five-play.patch --mins 55 --rank 2 --on card2 --by H-OWED-fiveplay
