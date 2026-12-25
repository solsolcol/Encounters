#!/bin/bash
# film8.sh <name> <dist> : the rest of what the judge is shown
source /root/env.sh; cd /root/enc; n=$1; export ENC_DIST=$2; O=/root/h-body/v/$n
node tools/gpu/rec.mjs $O/phone knock=12-31 endD=6-19 endC=134-142 > $O/phone-4.log 2>&1 &
node tools/gpu/rec.mjs $O/phone endC=104-131 endB=134-141 mirror=25-32 > $O/phone-5.log 2>&1 &
DESK=1 node tools/gpu/rec.mjs $O/desk knock=12-31 endB=134-141 endD=6-19 > $O/desk-4.log 2>&1 &
DESK=1 node tools/gpu/rec.mjs $O/desk endC=104-131 mirror=25-32 endC=134-142 > $O/desk-5.log 2>&1 &
wait; tail -qn 1 $O/*-[45].log; echo FILMED8 $n
