#!/bin/bash
# ask.sh · twelve seconds of seventeen films, moving, on the first rented machine: as they are, and with the camera's layer (for a blind judge)
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam
PH='e2c5:endA=14-26#1 e2c2:endA=4-16#1 e2c3:endC=5-17#1 ch3:endC=8-20#1 ch2:intro=14-26#1 ch4:endD=33-45#1 e2c1:endC=1-13#1 ch5:endB=18-30#1 e2c4:endC=5-17#1'
DK='e2c5:endB=24-36#1 e2c2:endB=1-13#1 ch3:endA=5-17#1 ch4:endC=4-16#1 ch5:intro=26-38#1 e2c4:intro=8-20#1 ch3:intro=24-36#1 e2c2:endD=2-14#1'
P="FPS=30 OUTW=0 SHOT=999 node farm-with/filmpart.mjs \$FARM_OUT $PH"; D="DESK=1 $(echo "$P" | sed "s/\$FARM_OUT.*/\$FARM_OUT/") $DK"
python3 -I tools/farm/farm.py ask "cam before phone" "$P" "cam before desk" "$D" --with tools/farm/filmpart.mjs --on card1 --mins 45 --rank 4 --by PLAN-C-MV0 > $C/mv/before.log 2>&1
python3 -I tools/farm/farm.py ask "cam after phone" "$P" "cam after desk" "$D" --with tools/farm/filmpart.mjs --patch $C/cam10-s3.diff --on card1 --mins 45 --rank 4 --by PLAN-C-MV1 > $C/mv/after.log 2>&1
