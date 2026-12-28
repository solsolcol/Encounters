#!/bin/bash
H=/root/h-load; C=fdd97b62cf0bab6a882b86bddcefff7e1f8fdee4; bash $H/kit/mk.sh h6 $C bare PATCH all5.diff > $H/h6.mk.txt 2>&1 & bash $H/kit/mk.sh h6p $C prof PATCH all5.diff > $H/h6p.mk.txt 2>&1 & wait
for t in t205 h6 h6p; do mkdir -p $H/$t/tools/probes; cp $H/kit/new/tools/probes/* $H/$t/tools/probes/; cp $H/kit/titletrace.mjs $H/$t/; done
head='#!/bin/bash
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; tt() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n timeout 560 node titletrace.mjs > $O/$n.log 2>&1; python3 -I $H/kit/titleread.py $O/$n ${LEAST:-9999} 70 > $O/$n.txt 2>&1; rm -rf "$O/$n"); }'
w() { printf '%s\n%s\n' "$head" "$2" > /root/jobs/.$1.sh; bash -n /root/jobs/.$1.sh && mv /root/jobs/.$1.sh /root/jobs/$1.sh; }
grep -q "BUILD_EXIT 0" $H/h6.mk.txt || exit 1
w 02-hl-v1 'LEAST=45 tt h6p v1 SLOW=4 WAIT=done START=1'
w 02-hl-v2 'LEAST=45 tt h6 v2 SLOW=4 WAIT=done START=1; tt h6 v3 SLOW=4 WAIT=0 START=1 & tt t205 v4 SLOW=4 WAIT=0 START=1 & wait'
echo queued
