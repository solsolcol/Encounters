#!/bin/bash
cd /home/user/Encounters; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam
one() { k=$1; e=$2; shift 2; python3 -I tools/farm/farm.py film $k "$@" --patch $C/cam10-s3.diff --every $e --pairs 10 --out $C/st/$k --by PLAN-C-CAM > $C/st/$k.log 2>&1; echo "EXIT $?" >> $C/st/$k.log; }
one ch3 3 intro=30-30.5 endA=12-12.5 endC=15-18.5 & sleep 22
one e2c2 1 endA=13-13.5 endB=6-6.5 endD=13-13.5 & sleep 22
one e2c5 1 endA=26-26.5 endB=25-25.5 endC=11-11.5 endD=18-18.5 & sleep 22
one e2c3 1 endC=13-13.5 & sleep 22
one e2c1 1 endC=9-9.5 &
wait; echo ALL_DONE > $C/st/done
