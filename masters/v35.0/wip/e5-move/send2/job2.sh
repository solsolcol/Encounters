#!/bin/bash
. /root/env.sh; cd /root/enc; M=/root/e5-move; D=/root/dist; T0=$(date +%s)
for i in $(seq 1 400); do [ -s $M/job1.log ] && break; sleep 2; done
rec() { local o=$1; CHFILE=$2 ENC_DIST=$D DESK=$3 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $o "${@:4}" >> $M/rec2-$(basename $o)-$3.log 2>&1; }
rm -f $M/rec2-*.log; rec $M/new1 $M/c1h.js "" e5c1:endC & rec $M/new1 $M/c1h.js 1 e5c1:endC &
( cd /root/plan-b/net2; for k in "e5c3 c3f.js" "e5c2 c2b.js" "e5c1 c1h.js"; do set -- $k; ENC_ROOT=/root/enc timeout 600 node tools/net/seen.mjs $1 --new $M/$2 --build /root/dist --jobs 4 > $M/seen-$1.txt 2>&1; done ) &
wait
cd $M; rm -rf j1c; python3 jpairs.py j1c c1listC.json; rm -f j1c.zip; python3 -c "
import zipfile,os
z=zipfile.ZipFile('j1c.zip','w')
for r,_,F in os.walk('j1c'):
    for f in F: z.write(os.path.join(r,f))
for f in ('seen-e5c3.txt','seen-e5c2.txt','seen-e5c1.txt'):
    if os.path.exists(f): z.write(f)
z.close()"; curl -sS -o /dev/null -w "PUT %{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" --data-binary @j1c.zip "$(cat out2.txt)"; echo "JOB2 $(( $(date +%s) - T0 )) s" > job2.log
