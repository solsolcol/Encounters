#!/bin/bash
. /root/env.sh; cd /root/enc; M=/root/e5-move; D=/root/dist; T0=$(date +%s); rm -f $M/rec5-*.log $M/job5.log $M/new2/e5c1/intro-phone.*
rec() { local o=$1; CHFILE=$2 ENC_DIST=$D DESK=$3 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $o "${@:4}" >> $M/rec5-$(basename $o)-$3-$4.log 2>&1; }
rec $M/new2 $M/c1l.js "" e5c1:intro & wait
cd $M; rm -rf j5; python3 jpairs.py j5 c1list3.json; rm -f j5.zip; python3 -c "
import zipfile,os
z=zipfile.ZipFile('j5.zip','w')
for r,_,F in os.walk('j5'):
    for f in F: z.write(os.path.join(r,f))
z.close()"; curl -sS -o /dev/null -w "PUT %{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" --data-binary @j5.zip "$(cat out5.txt)" > put5.log; echo "JOB5 $(( $(date +%s) - T0 )) s" > job5.log
