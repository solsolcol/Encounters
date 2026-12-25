#!/bin/bash
# stills2.sh · the moments the pushes and the focus are for, today beside new, phone and desktop, one ask a chapter (GitHub's free machines)
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam
one() { k=$1; e=$2; shift 2; python3 -I tools/farm/farm.py film $k "$@" --patch $C/cam10-s2.diff --every $e --pairs 10 --out $C/st/$k --by PLAN-C-CAM > $C/st/$k.log 2>&1; echo "EXIT $?" >> $C/st/$k.log; }
one ch3 8 intro=30-30 endA=12-12 endC=14-22 & sleep 22
one ch2 10 intro=17-27 endB=15-15 & sleep 22
one ch4 1 intro=8-8 endC=13-13 endD=42-42 & sleep 22
one e2c2 1 endA=13-13 endB=6-6 endD=13-13 & sleep 22
one e2c3 1 endC=13-13 & sleep 22
one e2c1 1 endC=9-9 & sleep 22
one e2c5 1 endA=26-26 endB=25-25 endC=11-11 endD=18-18 &
wait; echo ALL_DONE > $C/st/done
