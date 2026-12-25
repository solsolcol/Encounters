#!/bin/bash
# stills3.sh · one second of each film the pushes and the focus are for, today beside new, phone and desktop (a stretch must have a length: 13-13.5, never 13-13)
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam
one() { k=$1; shift; python3 -I tools/farm/farm.py film $k "$@" --patch $C/cam10-s3.diff --every 1 --pairs 10 --out $C/st/$k --by PLAN-C-CAM > $C/st/$k.log 2>&1; echo "EXIT $?" >> $C/st/$k.log; }
one ch4 intro=8-8.5 endC=13-13.5 endD=42-42.5 & sleep 22
one e2c2 endA=13-13.5 endB=6-6.5 endD=13-13.5 & sleep 22
one e2c5 endA=26-26.5 endB=25-25.5 endC=11-11.5 endD=18-18.5 & sleep 22
one e2c3 endC=13-13.5 & sleep 22
one e2c1 endC=9-9.5 &
wait; echo ALL_DONE > $C/st/done
