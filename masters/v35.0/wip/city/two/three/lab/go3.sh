#!/bin/bash
# go3.sh <cut file> <script.py> <P dir or -> <D dir or -> : the script's jobs on a phone's page and a desktop's, each on its own page, over build 239's folder with the cut
cd /root/city; . /root/env.sh; one() { D=$1; rm -rf $D; mkdir -p $D/in $D/out $D/pic; python3 -I three/lab/$SCR $D $2; if [ $2 = P ]; then POOL=0 CHFILE=$F ENC_DIST=${DIST:-/root/dist} node look.run.mjs /root/city/$D > $D.log 2>&1; else DESK=1 DPR=1.5 POOL=0 CHFILE=$F ENC_DIST=${DIST:-/root/dist} node look.run.mjs /root/city/$D > $D.log 2>&1; fi; echo "$D DONE $(ls $D/pic | wc -l) $(date -u +%H:%M:%S)" >> go3.log; }
F=$1; SCR=$2; echo "BEGIN $(date -u +%H:%M:%S) $F $SCR" >> go3.log; [ "$3" != - ] && one $3 P & [ "$4" != - ] && one $4 D & wait; echo "ALL $(date -u +%H:%M:%S)" >> go3.log
