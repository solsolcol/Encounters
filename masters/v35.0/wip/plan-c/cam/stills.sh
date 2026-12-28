#!/bin/bash
# stills.sh · today's film beside the film with the camera's layer, every six seconds where a picture can differ, phone and desktop, one ask a chapter (GitHub's free machines)
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam
one() { k=$1; shift; python3 -I tools/farm/farm.py film $k "$@" --patch $C/cam10.diff --every 6 --pairs 10 --out $C/st/$k --by PLAN-C-CAM > $C/st/$k.log 2>&1; echo "EXIT $?" >> $C/st/$k.log; }
one e2c5 intro=18-30 endA=12-36 endB=12-30 endC=6-12 endD=6-24 & sleep 25
one ch3 intro=12-42 endA=6-12 endB=6-18 endC=6-24 endD=6-18 & sleep 25
one ch5 intro=12-36 endA=6-30 endB=6-30 endC=6-18 endD=6-42 & sleep 25
one e2c2 endA=6-12 endB=6-12 endC=6-18 endD=6-12 & sleep 25
one ch2 intro=12-24 endB=6-18 endC=6-6 endD=6-6 & sleep 25
one ch4 intro=12-24 endA=12-42 endB=6-30 endC=6-36 endD=6-42 & sleep 25
one e2c3 intro=6-42 endA=6-6 endB=6-6 endC=6-12 endD=6-6 & sleep 25
one e2c1 intro=6-66 endA=6-18 endB=12-12 endC=6-12 & sleep 25
one e2c4 intro=12-18 endC=12-12 &
wait; echo ALL_DONE > $C/st/done
