#!/bin/bash
# THE SLOTS, every chapter: six jobs
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
R="NODRAW=1 LANES=2 node tools/exam/slitscan.mjs"
python3 -I tools/farm/farm.py ask "slots, the finale and e5" "$R e5c5,e5c4,e5c3,e5c2,e5c1" "slots, e4" "$R e4c5,e4c4,e4c3,e4c2,e4c1" "slots, e3" "$R e3c5,e3c4,e3c3,e3c2,e3c1" "slots, e2" "$R e2c5,e2c4,e2c3,e2c2,e2c1" "slots, e1" "$R ch5,ch4,ch3,ch2,ch1" --patch $K/exam/exam-tools.patch --mins 40 --rank 1 --on ${ON:-github} --by H-OWED-slots
