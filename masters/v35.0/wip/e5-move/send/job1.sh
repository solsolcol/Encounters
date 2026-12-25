#!/bin/bash
# E5-MOVE's films: my e5c3 and e5c2 played whole, phone and desktop, beside H-BASE's as they are; then full-size stills of the stretches that changed, before and after, a tenth of a second apart
source /root/env.sh; cd /root/enc; M=/root/e5move; O=$M/new; mkdir -p $O; D=/root/dist199; T0=$(date +%s)
rec() { CHFILE=$1 ENC_DIST=$D DESK=$2 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $O "${@:3}" >> $M/rec-$2.log 2>&1; }
( rec $M/c3d.js "" e5c3:door e5c3:lift e5c3:endA e5c3:endC e5c3:endD; rec $M/c2b.js "" e5c2:intro e5c2:endC ) & ( rec $M/c3d.js 1 e5c3:door e5c3:lift e5c3:endA e5c3:endC e5c3:endD; rec $M/c2b.js 1 e5c2:intro e5c2:endC ) & wait
echo "REC $(( $(date +%s) - T0 )) s" >> $M/job1.log; ls -la $O/e5c3 $O/e5c2 >> $M/job1.log
