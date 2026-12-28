#!/bin/bash
cd /home/user/Encounters || exit 1; S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; P=$S/ag/plan-c/seen; F=$S/ag/plan-c/cam/mv/filmpart.mjs; V="FPS=30 OUTW=0 SHOT=999"
J="$V node farm-with/filmpart.mjs \$FARM_OUT 'ch3:endC=20-28#1' 'ch5:endB=16-26#1' 'e2c1:endC=5-13#1' 'e2c3:endC=1.5-18.5#1'"
python3 -I tools/farm/farm.py ask "seen before" "$J" --with $F --on card1 --mins 30 --rank 4 --by PLAN-C-SB > $P/before.log 2>&1
python3 -I tools/farm/farm.py ask "seen after" "$J" --with $F --patch $P/seen.diff --on card1 --mins 30 --rank 4 --by PLAN-C-SA > $P/after.log 2>&1
