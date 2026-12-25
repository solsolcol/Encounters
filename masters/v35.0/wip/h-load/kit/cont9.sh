#!/bin/bash
# cont9.sh : CONTINUE into the finale's rooms and the hand-over from episode 5 chapter 4: as it is, with title.diff, with everything; words in out/cont9.txt
source /root/env.sh; H=/root/h-load; O=$H/out; mkdir -p $O; [ -f "$O/cont9.txt" ] || : > $O/cont9.txt
sw() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n BASE=$H/base.json timeout 900 node tools/probes/startwait.mjs > $O/$n.log 2>&1; grep -h "after the press\|PAGEERR\|CONSOLE\|DID NOT\|DONE ITS" $O/$n.log | sed "s/^/$t /" >> $O/cont9.txt); }
[ -s $H/base.json ] || sw t9 q-base SAVE=room:n,b
for v in ${SPEEDS:-1 4}; do for s in room:n,b,c,l hers:P,1 ask:H,P,X,1,2,3; do k=${s%%:*}; sw t9 q-t-$k-$v SAVE=$s SLOW=$v & sw n9 q-n-$k-$v SAVE=$s SLOW=$v & wait; sw h9 q-h-$k-$v SAVE=$s SLOW=$v & sw h9 q-hd-$k-$v SAVE=$s SLOW=$v WAIT=done & wait; done
sw t9 q-t-from-$v FROM=e5c4 SLOW=$v & sw n9 q-n-from-$v FROM=e5c4 SLOW=$v & wait; sw h9 q-h-from-$v FROM=e5c4 SLOW=$v; done; echo DONE >> $O/cont9.txt
