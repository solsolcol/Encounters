#!/bin/sh
# shots.sh <out dir> <view names...>: my telling views at film second 43, desktop lab `hotel`
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd $S; export LABHOME=$S; O=$1; shift; L=${LABN:-hotel}; mkdir -p $O
for n in "$@"; do case $n in
 t1) e="-14,1.6,115.5"; l="0,16,83"; f=62;; t2) e="-60,1.7,95.5"; l="0,16,86"; f=40;; t3) e="3,1.6,99.5"; l="1,20,83"; f=70;; p1) e="-3,1.65,97.5"; l="0,3.2,83"; f=62;; p2) e="-14,1.6,92"; l="-7,2.6,83"; f=60;; p3) e="13.5,1.6,96"; l="9,3.4,83"; f=60;;
 v1) e="-40,1.7,95.3"; l="-10,8.5,103.5"; f=60;; v2) e="-8,1.6,90.5"; l="12,10.0,103.5"; f=65;; v3) e="-110,1.2,95.3"; l="-60,5,99"; f=60;; r1) e="-64,1.5,95.6"; l="-50,1.2,96"; f=60;; r2) e="24,1.5,95.2"; l="36,3.6,97"; f=62;; w1) e="6,1.7,92.5"; l="12,7,85"; f=70;;
 esac
 timeout 260 python3 view.py $L 43.0 "$e" "$l" $f $O/$n.jpg > $O/$n.log 2>&1; echo "$n $(ls -la $O/$n.jpg 2>/dev/null | awk '{print $5}') $(date -u +%H:%M:%S)"; done
