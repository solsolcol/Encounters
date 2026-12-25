#!/bin/bash
# film7.sh <name> <dist> : everything a judge may be shown, on a phone and on a desktop
source /root/env.sh; cd /root/enc; n=$1; export ENC_DIST=$2; O=/root/h-body/v/$n; rm -rf $O; mkdir -p $O/phone $O/desk
for s in phone desk; do D=; [ $s = desk ] && D=1
DESK=$D node tools/gpu/rec.mjs $O/$s open=9-22 open=47-71 knock=0-12 > $O/$s-1.log 2>&1 &
DESK=$D node tools/gpu/rec.mjs $O/$s mirror=0-15 endA=30-48 endA=120-131 endB=33-45 endB=126-134 > $O/$s-2.log 2>&1 &
DESK=$D node tools/gpu/rec.mjs $O/$s endC=4-30 endC=57-69 endD=0-6 endD=118-136 > $O/$s-3.log 2>&1 &
done; wait; tail -qn 1 $O/*.log; echo FILMED7 $n
