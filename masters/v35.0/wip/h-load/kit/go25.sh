#!/bin/bash
# go25.sh <tree> : the title that lays the saved finale, traced, pressed, left standing, and the saves' harness; each a seat of its own
source /root/env.sh; N=$1; H=/root/h-load; O=$H/out/s25; mkdir -p $O; cd $H/$N; cp $H/kit/own/pressanswer2.mjs tools/probes/pressanswer2.mjs; cp $H/kit/titletrace.mjs $H/kit/titlestands.mjs $H/kit/titleread.py .; export ENC_DIST=dist BASE=$H/base.json
(SAVE=room:n,b SLOW=4 MOST=400000 OUT=$O/tr-$N timeout 2400 node titletrace.mjs > $O/$N-trace.txt 2>&1; echo "EXIT $?" >> $O/$N-trace.txt; timeout 600 python3 -I titleread.py $O/tr-$N 40 34 > $O/$N-read.txt 2>&1; rm -f $O/tr-$N/trace.json) &
(timeout 2400 node resumetest.mjs > $O/$N-resume.txt 2>&1; echo "EXIT $?" >> $O/$N-resume.txt) &
(SAVE=room:n,b MINS=10 SLOW=1 timeout 2400 node titlestands.mjs > $O/$N-stands.txt 2>&1; echo "EXIT $?" >> $O/$N-stands.txt) &
wait
