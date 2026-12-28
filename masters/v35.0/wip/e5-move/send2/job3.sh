#!/bin/bash
. /root/env.sh; cd /root/enc; M=/root/e5-move; D=/root/dist; T0=$(date +%s); mkdir -p $M/new3 $M/pb; rm -f $M/job3.log
rec() { local o=$1; CHFILE=$2 ENC_DIST=$D DESK=$3 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $o "${@:4}" >> $M/rec3-$3.log 2>&1; }
( rec $M/new3 $M/c3e.js "" e5c3:lift e5c3:endA e5c3:endC e5c3:endD; rec $M/pb $M/pb-v31.0.js "" e5c3:lift ) & ( rec $M/new3 $M/c3e.js 1 e5c3:lift e5c3:endA e5c3:endC e5c3:endD; rec $M/pb $M/pb-v31.0.js 1 e5c3:lift ) & wait
cd $M; rm -rf j3 j3lift; python3 jpairs.py j3 c3list.json; python3 jpairs.py j3lift c3lift.json; echo "JOB3 $(( $(date +%s) - T0 )) s" > job3.log
