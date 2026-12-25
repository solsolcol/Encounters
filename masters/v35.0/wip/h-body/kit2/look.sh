#!/bin/bash
source /root/env.sh; cd /root/enc; export SWAP="p55zav=/root/h-body/a/z12.glb;p55cheryl=/root/h-body/a/c12.glb" CHFILE=/root/h-body/a/ch12.js ENC_DIST=/root/h-body/d; O=/root/h-body/v/p12; mkdir -p $O/phone $O/desk
node tools/gpu/rec.mjs $O/phone endD=128.6-134 open=77.5-88 endA=104-108 open=46-52 > $O/p1.log 2>&1 &
DESK=1 node tools/gpu/rec.mjs $O/desk endD=128.6-134 open=77.5-88 open=60-76 > $O/d1.log 2>&1 &
wait; tail -qn 1 $O/*.log; echo LOOKED
