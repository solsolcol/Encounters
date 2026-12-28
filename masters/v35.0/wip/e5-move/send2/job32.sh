#!/bin/bash
. /root/env.sh; cd /root/enc; M=/root/e5-move; D=/root/dist; T0=$(date +%s); mkdir -p $M/new3f $M/pb $M/new2; rm -f $M/job32.log
rec() { local o=$1; CHFILE=$2 ENC_DIST=$D DESK=$3 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $o "${@:4}" >> $M/rec32-$3.log 2>&1; }
( rec $M/new3f $M/c3f.js "" e5c3:endC e5c3:endD; rec $M/new2 $M/c2b.js "" e5c2:intro e5c2:endA e5c2:endC; rec $M/pb $M/pb-v30.0.js "" e5c2:intro e5c2:endA e5c2:endC ) & ( rec $M/new3f $M/c3f.js 1 e5c3:endC e5c3:endD; rec $M/new2 $M/c2b.js 1 e5c2:intro e5c2:endA e5c2:endC; rec $M/pb $M/pb-v30.0.js 1 e5c2:intro e5c2:endA e5c2:endC ) & wait
cd $M; rm -rf j3b j2; python3 jpairs.py j3b c3again.json; python3 jpairs.py j2 c2list.json; rm -f j32.zip; python3 -c "
import zipfile,os
z=zipfile.ZipFile('j32.zip','w')
for d in ('j3b','j2'):
    for r,_,F in os.walk(d):
        for f in F: z.write(os.path.join(r,f))
z.close()"; echo "JOB32 $(( $(date +%s) - T0 )) s" > job32.log
