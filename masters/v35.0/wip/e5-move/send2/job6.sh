#!/bin/bash
. /root/env.sh; cd /root/enc; M=/root/e5-move; D=/root/dist; T0=$(date +%s); rm -f $M/rec6-*.log $M/job6.log $M/new2/e5c1/intro-phone.* $M/new2/e5c1/endC-*
rec() { local o=$1; CHFILE=$2 ENC_DIST=$D DESK=$3 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $o "${@:4}" >> $M/rec6-$(basename $o)-$3-$4.log 2>&1; }
rec $M/new2 $M/c1p.js "" e5c1:intro & rec $M/new2 $M/c1p.js "" e5c1:endC & rec $M/new2 $M/c1p.js 1 e5c1:endC & wait
cd $M; cp new2/e5c1/intro-phone.* new2/e5c1/endC-* /workspace/e5-move/new2/e5c1/; cp c1p.js c1last.json /workspace/e5-move/; rm -rf j6; python3 jpairs.py j6 c1last.json; rm -f j6.zip; python3 -c "
import zipfile,os
z=zipfile.ZipFile('j6.zip','w')
for r,_,F in os.walk('j6'):
    for f in F: z.write(os.path.join(r,f))
z.close()"; curl -sS -o /dev/null -w "PUT %{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" --data-binary @j6.zip "$(cat out6.txt)" > put6.log; echo "JOB6 $(( $(date +%s) - T0 )) s" > job6.log
