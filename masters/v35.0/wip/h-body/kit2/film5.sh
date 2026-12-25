#!/bin/bash
# film5.sh <name> <dist> <SWAP or -> <chapter or -> : the moments main named from A and D, and the ones where a listener answers and her hands are held
source /root/env.sh; cd /root/enc; n=$1; export ENC_DIST=$2; [ "$3" != "-" ] && export SWAP="$3"; [ "$4" != "-" ] && export CHFILE="$4"; O=/root/h-body/v/$n; mkdir -p $O/phone $O/desk
node tools/gpu/rec.mjs $O/phone endA=0-2 endA=19-23 endA=123-129 endA=180-186 endD=0-2 endD=146.5-150 mirror=5-13 > $O/p1.log 2>&1 &
node tools/gpu/rec.mjs $O/phone knock=0-8 open=58-72 endA=33-46 endB=36-44 endC=60-66 endD=124-126 > $O/p2.log 2>&1 &
DESK=1 node tools/gpu/rec.mjs $O/desk endA=125-128 endA=181-186 mirror=6-12 endA=36-44 knock=3-8 > $O/d1.log 2>&1 &
wait; tail -qn 1 $O/*.log; echo FILMED $n
