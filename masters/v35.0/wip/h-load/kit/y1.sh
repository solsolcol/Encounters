#!/bin/bash
# y1.sh : on the first machine: CONTINUE and the hand-over, today's build and everything (h8); the loading line's pictures
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; [ -f $O/sw9.txt ] || : > $O/sw9.txt
sw() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n BASE=$H/base.json timeout 2600 node tools/probes/startwait.mjs > $O/$n.log 2>&1; grep -h "after the press\|PAGEERR\|CONSOLE\|DID NOT\|DONE ITS" $O/$n.log | sed "s/^/$t /" >> $O/sw9.txt); }
case $1 in
 shots) sw h8 z-shots WAIT=0 SLOW=4 SHOTS=1 & sw h8 z-shotd WAIT=0 DESK=1 SHOTS=1 & wait;;
 cont) for s in room:n,b,c,l hers:P,1 ask:H,P,X,1,2,3; do k=${s%%:*}; sw t7 y-t-$k SAVE=$s SLOW=4 & sw h8 y-n-$k SAVE=$s SLOW=4 & wait; done; sw t7 y-t-from FROM=e5c4 SLOW=4 & sw h8 y-n-from FROM=e5c4 SLOW=4 & wait; sw h8 y-n-roomd SAVE=room:n,b,c,l SLOW=4 WAIT=done;;
esac; echo "$1 DONE" >> $O/sw9.txt
