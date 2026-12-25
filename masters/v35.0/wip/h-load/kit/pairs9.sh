#!/bin/bash
# pairs9.sh : the wait from START to the first picture, before and after, side by side, taking turns; words in out/pairs9.txt
source /root/env.sh; H=/root/h-load; O=$H/out; mkdir -p $O; [ -f "$O/pairs9.txt" ] || : > $O/pairs9.txt
sw() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n timeout 900 node tools/probes/startwait.mjs > $O/$n.log 2>&1; grep -h "after the press\|PAGEERR\|CONSOLE\|DID NOT" $O/$n.log | sed "s/^/$t /" >> $O/pairs9.txt); }
for r in 1 2 3; do for c in ${CHS:-e4c3 e5c5 e3c5 ch1}; do for s in ${SPEEDS:-1 4}; do
  if [ $((r % 2)) = 1 ]; then sw ${A:-t9} p$r-$c-$s-a CH=$c SLOW=$s & sleep 0.3; sw ${B:-n9} p$r-$c-$s-b CH=$c SLOW=$s & wait; else sw ${B:-n9} p$r-$c-$s-b CH=$c SLOW=$s & sleep 0.3; sw ${A:-t9} p$r-$c-$s-a CH=$c SLOW=$s & wait; fi; done; done; done; echo DONE >> $O/pairs9.txt
