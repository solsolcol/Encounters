#!/bin/bash
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
X="NODRAW=1 node tools/exam/exam.mjs e5c5 --out exam-out --lanes 1 --screens"
python3 -I tools/farm/farm.py ask \
 "three: first look on ten pages" "NODRAW=1 OUT=exam-out/first node tools/exam/first.mjs" \
 "three: phone A" "$X phone --only play-phone-A" "three: small A" "$X small --only play-small-A" "three: desktop A" "$X desktop --only play-desktop-A" \
 "three: floors" "NODRAW=1 node tools/exam/reach.mjs e5c5 --out exam-out/reach" \
 --patch $K/exam/exam-and-20.patch --mins 20 --rank 0 --on github --by H-OWED
