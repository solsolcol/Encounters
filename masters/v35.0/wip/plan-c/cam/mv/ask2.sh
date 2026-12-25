#!/bin/bash
# ask2.sh · episode 2 chapter 2's talks once more, the player standing before the encik
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; V="FPS=30 OUTW=0 SHOT=999"
J="$V node farm-with/filmpart.mjs \$FARM_OUT 'e2c2:endA=4-16#1' 'e2c2:endD=2-14#1'; DESK=1 $V node farm-with/filmpart.mjs \$FARM_OUT 'e2c2:endB=1-13#1' 'e2c2:endC=1-13#1'"
python3 -I tools/farm/farm.py ask "encik before" "$J" --with $C/mv/filmpart.mjs --on card1 --mins 30 --rank 4 --by PLAN-C-ENC0 > $C/mv/before2.log 2>&1
python3 -I tools/farm/farm.py ask "encik after" "$J" --with $C/mv/filmpart.mjs --patch $C/cam10-s3.diff --on card1 --mins 30 --rank 4 --by PLAN-C-ENC1 > $C/mv/after2.log 2>&1
