#!/bin/bash
H=/root/h-load; C=ee5128b5a70cec508a5a975450b0d897871f6c9a; bash $H/kit/mk.sh t7 $C bare > $H/t7.mk.txt 2>&1 & bash $H/kit/mk.sh n7 $C bare PATCH dk-ank.diff,dk-title.diff > $H/n7.mk.txt 2>&1 & wait
grep -q "BUILD_EXIT 0" $H/t7.mk.txt && grep -q "BUILD_EXIT 0" $H/n7.mk.txt || exit 1
for t in t7 n7; do mkdir -p $H/$t/tools/probes; cp $H/kit/new/tools/probes/* $H/$t/tools/probes/; cp $H/kit/otherpaths.mjs $H/$t/tools/probes/; cp $H/kit/titletrace.mjs $H/$t/; done
rm -rf "/workspace/h-load/n7"; mkdir -p /workspace/h-load/n7/assets; (cd $H/n7/dist; for f in $(find . -type f); do cmp -s $f $H/t7/dist/$f || { mkdir -p /workspace/h-load/n7/$(dirname $f); cp $f /workspace/h-load/n7/$f; }; done); find /workspace/h-load/n7 -type f | head -20 > $H/n7.changed.txt
head='#!/bin/bash
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; mkdir -p $O/p7; tt() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n timeout 560 node titletrace.mjs > $O/$n.log 2>&1; python3 -I $H/kit/titleread.py $O/$n ${LEAST:-9999} 70 > $O/$n.txt 2>&1; rm -rf "$O/$n"); }
op() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/p7/$n timeout 560 node tools/probes/otherpaths.mjs > $O/p7/$n.txt 2>&1; echo "EXIT $?" >> $O/p7/$n.txt); }'
w() { printf '%s\n%s\n' "$head" "$2" > /root/jobs/.$1.sh; bash -n /root/jobs/.$1.sh && mv /root/jobs/.$1.sh /root/jobs/$1.sh; }
w 02-hl-w1 'for m in plain dimall noworker losttitle lostcurtain; do op t7 a-e5c5-$m MODE=$m PLAY=1 & op n7 b-e5c5-$m MODE=$m PLAY=1 & wait; done'
w 02-hl-w2 'for c in e5c5 e3c5 ch1 e4c3; do for r in 1 2; do tt t7 c7-t-$c-$r CH=$c SLOW=4 WAIT=0 START=1 & tt n7 c7-n-$c-$r CH=$c SLOW=4 WAIT=0 START=1 & wait; done; done'
w 02-hl-w3 'for c in e3c5 ch1 e4c3; do op t7 a-$c-plain CH=$c PLAY=1 & op n7 b-$c-plain CH=$c PLAY=1 & wait; done; for m in dimall noworker lostcurtain; do op n7 b-ch1-$m CH=ch1 MODE=$m PLAY=1; done'
echo queued
