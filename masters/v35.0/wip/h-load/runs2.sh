#!/bin/bash
# runs2.sh : the page's own time, on GitHub's machines (one a job, nobody else on it; the pictures are drawn in software there, by another process, and are not counted)
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-load; A=$(cat $W/at.txt); cd /home/user/Encounters; export FARMDIR=$W/farm; F="python3 -I tools/farm/farm.py ask"; G=$W/kit/titletrace.mjs,$W/kit/titleread.py
tt() { echo "cp farm-with/titletrace.mjs . ; $1 MOST=900000 OUT=/tmp/tt timeout 1500 node titletrace.mjs; python3 -I farm-with/titleread.py /tmp/tt ${2:-50} ${3:-40}"; }
O="--commit $A --with $G --on github --no-wait --mins 35"
$F "own title 4" "$(tt 'WAIT=60000 SLOW=4' 50 60)" "own at once 4" "$(tt 'WAIT=0 START=1 SLOW=4' 9999)" "own at 1 s 4" "$(tt 'WAIT=1000 START=1 SLOW=4' 9999)" --by HL-GBASE $O 2>&1 | grep ASKED | cut -c1-120
$F "own title 4" "$(tt 'WAIT=done START=1 SLOW=4' 40 80)" "own at once 4" "$(tt 'WAIT=0 START=1 SLOW=4' 9999)" "own at 1 s 4" "$(tt 'WAIT=1000 START=1 SLOW=4' 9999)" --patch $W/hand4b/all.diff --by HL-GALL $O 2>&1 | grep ASKED | cut -c1-120
