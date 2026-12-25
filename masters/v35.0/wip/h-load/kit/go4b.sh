#!/bin/bash
H=/root/h-load; bash $H/kit/mk.sh h4b 5c0cc7afcc6693e85a0d9734cc3413b369e4f9a5 bare PATCH one-deskb.diff,hand2b.diff,hand4b.diff > $H/h4b.mk.txt 2>&1 & bash $H/kit/mk.sh h4p 5c0cc7afcc6693e85a0d9734cc3413b369e4f9a5 prof PATCH one-deskb.diff,hand2b.diff,hand4b.diff > $H/h4p.mk.txt 2>&1 & wait
for t in h4b h4p b204 h2b; do mkdir -p $H/$t/tools/probes; cp $H/kit/new/tools/probes/* $H/$t/tools/probes/; cp $H/kit/titletrace.mjs $H/$t/; done
mkdir -p $H/b204/masters/v33.0/parts; cp $H/kit/a_twins.js $H/b204/masters/v33.0/parts/a_twins.js
head='#!/bin/bash
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; sw() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n BASE=$H/base.json timeout 400 node tools/probes/startwait.mjs > $O/$n.log 2>&1; grep -h "after the press\|PAGEERR\|CONSOLE\|DID NOT\|DONE ITS" $O/$n.log | sed "s/^/$t /" >> $O/sw4.txt); }'
w() { printf '%s\n%s\n' "$head" "$2" > /root/jobs/.$1.sh; bash -n /root/jobs/.$1.sh && mv /root/jobs/.$1.sh /root/jobs/$1.sh; }
: > $H/out/sw4.txt
w 02-hl-t1 '(cd $H/b204; ENC_DIST=$H/b204/dist timeout 300 node tools/twins.mjs --write) > $O/twins.txt 2>&1; cp $H/b204/masters/v33.0/parts/a_twins.js $O/a_twins.new.js'
grep -q "BUILD_EXIT 0" $H/h4p.mk.txt && w 02-hl-r1 '(cd $H/h4p; ENC_DIST=$H/h4p/dist SLOW=4 OUT=$O/tt4 timeout 500 node titletrace.mjs) > $O/tt4.log 2>&1; python3 -I $H/kit/titleread.py $O/tt4 40 60 > $O/tt4.txt 2>&1; rm -f $O/tt4/trace.json'
grep -q "BUILD_EXIT 0" $H/h4b.mk.txt && { w 02-hl-r2 'sw h4b x0 SLOW=4 & sw b204 y0 SLOW=4 & wait; sw h4b x1 SLOW=4 WAIT=1000 & sw b204 y1 SLOW=4 WAIT=1000 & wait; sw h4b xd SLOW=4 WAIT=done SHOTS=1 & sw h4b xd1 WAIT=done & wait; sw h4b x01 & sw b204 y01 & wait'
w 02-hl-r3 '(cd $H/h4b; WAIT=done PHONE=1 ENC_DIST=$H/h4b/dist OUT=$O/stall-4t timeout 700 node tools/probes/e5c5stall.mjs > $O/stall-4t.log 2>&1) & (cd $H/h4b; TITLE=done LATER=1500 CH=e5c5 ENC_DIST=$H/h4b/dist OUT=$O/wz-h4b.json timeout 500 node tools/probes/worldprint.mjs > $O/wz-h4b.txt 2>&1) & wait; (cd $H/h4b; A=$O/wy-b204-e5c5.json B=$O/wz-h4b.json node tools/probes/worldprint.mjs) > $O/wzc.txt 2>&1'; }
echo queued
