#!/bin/bash
# one.sh <name> <dist build> : hsame with whatever is in the environment (CHFILE, GAMEFILE, SWAP), beside 190's first run
source /root/enc/tools/gpu/env.sh; N=$1; B=$2; Q="${Q:-open=9,14,21.5,45,62,77,84,98 knock=10,18,26 mirror=3,12,21,30 mirrorB=6,18 endA=5,14,60 endB=6 endC=6 play=0,1.5}"
cd /root/h-speed/$B/enc; rm -f tools/gpu/hsame.mjs; cp /root/h-speed/g/hsame.mjs tools/gpu/hsame.mjs; rm -rf /root/h-speed/same/$N; ENC_DIST=/root/h-speed/$B/enc/dist OUT=/root/h-speed/same/$N timeout 600 node tools/gpu/hsame.mjs $Q > /root/h-speed/same/$N.txt 2>&1; tail -n 1 /root/h-speed/same/$N.txt
echo "== 190 beside $N"; /root/mp/bin/python /root/h-speed/g/hsame.py /root/h-speed/same/a /root/h-speed/same/$N | grep -v MISSING
