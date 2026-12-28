#!/bin/bash
H=/root/h-load; C=ee5128b5a70cec508a5a975450b0d897871f6c9a; bash $H/kit/mk.sh h8 $C bare PATCH all8.diff > $H/h8.mk.txt 2>&1
grep -q "BUILD_EXIT 0" $H/h8.mk.txt || exit 1
for t in t7 h8; do mkdir -p $H/$t/tools/probes; cp $H/kit/new/tools/probes/* $H/$t/tools/probes/; cp $H/kit/otherpaths.mjs $H/$t/tools/probes/; cp $H/kit/titletrace.mjs $H/$t/; cp $H/kit/twins.mjs $H/$t/tools/twins.own && mv $H/$t/tools/twins.own $H/$t/tools/twins.mjs; done
head='#!/bin/bash
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; tt() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n timeout 560 node titletrace.mjs > $O/$n.log 2>&1; python3 -I $H/kit/titleread.py $O/$n ${LEAST:-9999} 70 > $O/$n.txt 2>&1; rm -rf "$O/$n"); }'
w() { printf '%s\n%s\n' "$head" "$2" > /root/jobs/.$1.sh; bash -n /root/jobs/.$1.sh && mv /root/jobs/.$1.sh /root/jobs/$1.sh; }
w 02-hl-x1 'export LEAST=45; tt h8 x1 SLOW=4 WAIT=done START=1 & tt t7 x2 SLOW=4 WAIT=60000 & wait'
w 02-hl-x2 '(cd $H/t7; ENC_DIST=$H/t7/dist node tools/twins.mjs --page --json) > $O/twins7.txt 2>&1; (cd $H/h8; ENC_DIST=$H/h8/dist node tools/twins.mjs --page --json) > $O/twins8.txt 2>&1'
w 02-hl-x3 '(cd $H/h8; WAIT=done PHONE=1 ENC_DIST=$H/h8/dist OUT=$O/stall-8t timeout 700 node tools/probes/e5c5stall.mjs > $O/stall-8t.log 2>&1) & (cd $H/h8; TITLE=done LATER=1500 CH=e5c5 ENC_DIST=$H/h8/dist OUT=$O/wz-h8.json timeout 500 node tools/probes/worldprint.mjs > $O/wz-h8.txt 2>&1) & wait; (cd $H/t7; LATER=1500 CH=e5c5 ENC_DIST=$H/t7/dist OUT=$O/wz-t7.json timeout 500 node tools/probes/worldprint.mjs > $O/wz-t7.txt 2>&1); (cd $H/h8; A=$O/wz-t7.json B=$O/wz-h8.json node tools/probes/worldprint.mjs) > $O/wzc8.txt 2>&1'
echo queued
