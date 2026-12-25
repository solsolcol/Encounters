#!/bin/bash
# fin2.sh <letters> <old cut> <new cut> <old engine dist> <new engine dist> <list.py> <tag> : the same shots, in the same order, on two cuts and two engines: <letter>1/pic the old, <letter>/pic the new
cd /root/city; . /root/env.sh
for d in $(echo $1 | grep -o .); do X=""; [ $d = D ] && X="DESK=1 DPR=1.5"; for W in $d ${d}1; do mkdir -p $W/in $W/out $W/pic; rm -f /root/city/$W/in/*.json /root/city/$W/out/*.txt /root/city/$W/pic/*.png; done; python3 -I me/$6 $d $7 > /dev/null; cp $d/in/*.json ${d}1/in/
 (env $X POOL=0 CHFILE=/root/city/cut/$3.js ENC_DIST=/root/city/$5 node look.mjs /root/city/$d > $d.log 2>&1) & (env $X POOL=0 CHFILE=/root/city/cut/$2.js ENC_DIST=/root/city/$4 node look.mjs /root/city/${d}1 > ${d}1.log 2>&1) & wait; echo "$d done $(date -u +%H:%M:%S)"; done; echo "FIN DONE $(date -u +%H:%M:%S)"
