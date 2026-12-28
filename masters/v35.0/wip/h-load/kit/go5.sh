#!/bin/bash
H=/root/h-load; C=fdd97b62cf0bab6a882b86bddcefff7e1f8fdee4; bash $H/kit/mk.sh t205 $C bare > $H/t205.mk.txt 2>&1 & bash $H/kit/mk.sh h5 $C bare PATCH all5.diff > $H/h5.mk.txt 2>&1 & wait
for t in t205 h5; do mkdir -p $H/$t/tools/probes; cp $H/kit/new/tools/probes/* $H/$t/tools/probes/; cp $H/kit/titletrace.mjs $H/$t/; done
head='#!/bin/bash
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; tt() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n timeout 560 node titletrace.mjs > $O/$n.log 2>&1; python3 -I $H/kit/titleread.py $O/$n ${LEAST:-9999} 70 > $O/$n.txt 2>&1; rm -rf "$O/$n"); }'
w() { printf '%s\n%s\n' "$head" "$2" > /root/jobs/.$1.sh; bash -n /root/jobs/.$1.sh && mv /root/jobs/.$1.sh /root/jobs/$1.sh; }
grep -q "BUILD_EXIT 0" $H/h5.mk.txt && grep -q "BUILD_EXIT 0" $H/t205.mk.txt || exit 1
w 02-hl-u1 'LEAST=40 tt h5 u1 SLOW=4 WAIT=done START=1'
w 02-hl-u2 'tt h5 u2 SLOW=4 WAIT=0 START=1 & tt t205 u3 SLOW=4 WAIT=0 START=1 & wait; tt h5 u4 WAIT=0 START=1 & tt t205 u5 WAIT=0 START=1 & wait; tt h5 u6 SLOW=4 WAIT=1000 START=1 & tt t205 u7 SLOW=4 WAIT=1000 START=1 & wait'
w 02-hl-u3 '(cd $H/h5; WAIT=done PHONE=1 ENC_DIST=$H/h5/dist OUT=$O/stall-5t timeout 700 node tools/probes/e5c5stall.mjs > $O/stall-5t.log 2>&1) & (cd $H/h5; TITLE=done LATER=1500 CH=e5c5 ENC_DIST=$H/h5/dist OUT=$O/wz-h5.json timeout 500 node tools/probes/worldprint.mjs > $O/wz-h5.txt 2>&1) & (cd $H/t205; LATER=1500 CH=e5c5 ENC_DIST=$H/t205/dist OUT=$O/wz-t205.json timeout 500 node tools/probes/worldprint.mjs > $O/wz-t205.txt 2>&1) & wait; (cd $H/h5; A=$O/wz-t205.json B=$O/wz-h5.json node tools/probes/worldprint.mjs) > $O/wzc5.txt 2>&1'
echo queued
