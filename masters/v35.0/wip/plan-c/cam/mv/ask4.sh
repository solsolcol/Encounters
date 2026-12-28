#!/bin/bash
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; V="FPS=30 OUTW=0 SHOT=999"
J="$V node farm-with/filmpart.mjs \$FARM_OUT 'ch3:endC=8-20#1' 'ch1:endB=0-9#1' 'ch1:endC=0-7#1'; DESK=1 $V node farm-with/filmpart.mjs \$FARM_OUT 'e2c4:endD=1-13#1' 'ch3:endC=8-20#1'"
python3 -I tools/farm/farm.py ask "third before" "$J" --with $C/mv/filmpart.mjs --on card1 --mins 30 --rank 4 --by PLAN-C-MV4 > $C/mv/before4.log 2>&1
python3 -I tools/farm/farm.py ask "third after" "$J" --with $C/mv/filmpart.mjs --patch $C/cam10-s6.diff --on card1 --mins 30 --rank 4 --by PLAN-C-MV5 > $C/mv/after4.log 2>&1
