#!/bin/bash
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
X="NODRAW=1 node tools/exam/exam.mjs e5c5 --out exam-out --lanes 1 --screens"
python3 -I tools/farm/farm.py ask \
 "engine test" "node fixturetest.mjs" \
 "lamps: from the title, phone" "$X phone --only play-phone-A" \
 "lamps: from the title, desktop" "$X desktop --only play-desktop-A" \
 "lamps: Continue and the advance" "$X phone --only from-phone; $X phone --only in-phone; $X desktop --only in-desktop" \
 --patch $K/exam/exam-and-22.patch --mins 25 --rank 0 --on github --by H-OWED
