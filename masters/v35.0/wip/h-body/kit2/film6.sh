#!/bin/bash
# film6.sh <name> <dist> : everybody's walks, as they are seen
source /root/env.sh; cd /root/enc; n=$1; export ENC_DIST=$2; O=/root/h-body/v/$n; mkdir -p $O/phone $O/desk
node tools/gpu/rec.mjs $O/phone open=45-53 open=71-79 endA=99-107 endA=127-133 endA=181-190 > $O/w1.log 2>&1 &
node tools/gpu/rec.mjs $O/phone endD=126-134 endC=4-24 endB=28-34 > $O/w2.log 2>&1 &
wait; tail -qn 1 $O/w*.log; echo WALKS $n
