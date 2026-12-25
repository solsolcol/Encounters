#!/bin/bash
. /root/env.sh; cd /root/enc; M=/root/e5-move; D=/root/dist; T0=$(date +%s); rm -rf $M/new2; mkdir -p $M/new2; rm -f $M/rec4-*.log $M/job4.log
rec() { local o=$1; CHFILE=$2 ENC_DIST=$D DESK=$3 OUTW=0 SHOT=3 node tools/gpu/recany.mjs $o "${@:4}" >> $M/rec4-$(basename $o)-$3-$4.log 2>&1; }
A="e5c1:intro e5c1:keepsake e5c1:cord e5c1:home"; B="e5c1:endA e5c1:endB"; C="e5c1:endC e5c1:endD"
rec $M/new2 $M/c1k.js "" $A & rec $M/new2 $M/c1k.js 1 $A & rec $M/new2 $M/c1k.js "" $B & rec $M/new2 $M/c1k.js 1 $B & rec $M/new2 $M/c1k.js "" $C & rec $M/new2 $M/c1k.js 1 $C &
( cd /root/plan-b/net2; for k in "e5c1 c1k.js" "e5c3 c3g.js"; do set -- $k; ENC_ROOT=/root/enc timeout 600 node tools/net/seen.mjs $1 --new $M/$2 --build /root/dist --jobs 4 > $M/seen2-$1.txt 2>&1; done ) &
wait
cd $M; rm -rf j4; python3 jpairs.py j4 c1list2.json; rm -f j4.zip; python3 -c "
import zipfile,os
z=zipfile.ZipFile('j4.zip','w')
for r,_,F in os.walk('j4'):
    for f in F: z.write(os.path.join(r,f))
for f in ('seen2-e5c1.txt','seen2-e5c3.txt'):
    if os.path.exists(f): z.write(f)
z.close()"; curl -sS -o /dev/null -w "PUT %{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" --data-binary @j4.zip "$(cat out3.txt)" > put4.log; echo "JOB4 $(( $(date +%s) - T0 )) s" > job4.log
