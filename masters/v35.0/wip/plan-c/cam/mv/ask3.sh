#!/bin/bash
# ask3.sh · the second round of moving pieces: the encik from where one speaks to him, Ma at the door, the chair, the sleeper
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; V="FPS=30 OUTW=0 SHOT=999"
J="$V node farm-with/filmpart.mjs \$FARM_OUT 'e2c2:endA=4-16#1' 'ch2:endB=8-20#1' 'e2c1:endC=1-13#1' 'ch3:intro=26-38#1'; DESK=1 $V node farm-with/filmpart.mjs \$FARM_OUT 'e2c2:endB=1-13#1' 'e2c2:endD=2-14#1' 'ch3:intro=26-38#1' 'ch2:endB=8-20#1'"
python3 -I tools/farm/farm.py ask "second before" "$J" --with $C/mv/filmpart.mjs --on card1 --mins 30 --rank 4 --by PLAN-C-MV2 > $C/mv/before3.log 2>&1
python3 -I tools/farm/farm.py ask "second after" "$J" --with $C/mv/filmpart.mjs --patch $C/cam10-s5.diff --on card1 --mins 30 --rank 4 --by PLAN-C-MV3 > $C/mv/after3.log 2>&1
