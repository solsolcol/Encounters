#!/bin/bash
# the whole parcel cut again over the newest tip: the seam (hand/30), its declarations in all 24 (hand/32), the harness (hand/24) -> hand/33-continue-over-play.diff
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; cd /home/user/Encounters; ALL="e5c4 e5c3 e5c2 e5c1 e4c5 e4c4 e4c3 e4c2 e4c1 e3c5 e3c4 e3c3 e3c2 e3c1 e2c5 e2c4 e2c3 e2c2 e2c1 ch5 ch4 ch3 ch2 ch1"
git diff --quiet HEAD -- masters/v30.0 || { echo "masters/v30.0 is being changed by somebody: wait"; exit 1; }
timeout 100 python3 -I tools/assemble.py --chapter e5c2 --out $K/w8/made-e5c2.js > $K/w8/made.log 2>&1 || { tail -n 2 $K/w8/made.log; exit 1; }
python3 -I $K/w8/seam.py && python3 -I $K/w8/declare.py ${1:-$ALL} | tail -n 1 && sh $K/w6/mkways.sh | tail -n 1
cat $K/hand/30-play-under-the-card.diff $K/hand/32-play-under-declared.diff $K/hand/24-ways-endings.diff > $K/hand/33-continue-over-play.diff
git apply --check $K/hand/33-continue-over-play.diff && echo "THE PARCEL: $(wc -c < $K/hand/33-continue-over-play.diff) bytes, $(sha1sum $K/hand/33-continue-over-play.diff | cut -c1-12), $(grep -c '^diff --git' $K/hand/33-continue-over-play.diff) files, over $(git rev-parse --short HEAD)"
