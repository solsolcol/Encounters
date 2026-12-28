#!/bin/bash
. /root/env.sh; cd /root/enc; M=/root/e5-move; D=/root/dist; T0=$(date +%s); mkdir -p $M/new1 $M/pb; rm -f $M/job1.log $M/rec1-*.log
rec() { local o=$1; CHFILE=$2 ENC_DIST=$D DESK=$3 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $o "${@:4}" >> $M/rec1-$(basename $o)-$3.log 2>&1; }
F="e5c1:intro e5c1:keepsake e5c1:cord e5c1:home e5c1:endA e5c1:endB e5c1:endC e5c1:endD"
rec $M/new1 $M/c1g.js "" $F & rec $M/new1 $M/c1g.js 1 $F & rec $M/pb $M/pb-v29.0.js "" $F & rec $M/pb $M/pb-v29.0.js 1 $F & wait
cd $M; rm -rf j1; python3 jpairs.py j1 c1list.json; rm -f j1.zip; python3 -c "
import zipfile,os
z=zipfile.ZipFile('j1.zip','w')
for d in ('j1',):
    for r,_,F in os.walk(d):
        for f in F: z.write(os.path.join(r,f))
z.close()"; echo "JOB1 $(( $(date +%s) - T0 )) s" > job1.log
