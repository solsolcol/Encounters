#!/bin/bash
# runs.sh : my three trees' measures asked of the second rented machine
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-load; A=$(cat $W/at.txt); cd /home/user/Encounters; export FARMDIR=$W/farm; F="python3 -I tools/farm/farm.py ask"
G=$W/kit/titletrace.mjs,$W/kit/titleread.py,$W/newT/tools/probes/startwait.mjs,$W/newT/tools/probes/worldprint.mjs
D2=${ON:-card2}; tt() { echo "cp farm-with/*.mjs . && cp farm-with/startwait.mjs farm-with/worldprint.mjs tools/probes/; $1 OUT=/tmp/tt-\$\$ timeout 600 node titletrace.mjs; python3 -I farm-with/titleread.py /tmp/tt-\$\$ ${2:-50} ${3:-40}; rm -rf /tmp/tt-\$\$"; }
sw() { echo "cp farm-with/startwait.mjs farm-with/worldprint.mjs tools/probes/; $1 OUT=\$FARM_OUT/sw timeout 500 node tools/probes/startwait.mjs"; }
O="--commit $A --with $G --on $D2 --no-wait --mins 15"
$F "press at once 4" "$(tt 'WAIT=0 START=1 SLOW=4' 9999)" "press at once 1" "$(tt 'WAIT=0 START=1 SLOW=1' 9999)" "press at 1 s 4" "$(tt 'WAIT=1000 START=1 SLOW=4' 9999)" --by HL-BASE $O 2>&1 | grep ASKED | cut -c1-120
$F "press at once 4" "$(tt 'WAIT=0 START=1 SLOW=4' 9999)" "twins" "node tools/twins.mjs; echo EXIT \$?" --patch $W/hand2b/v.diff --by HL-2BV $O 2>&1 | grep ASKED | cut -c1-120
$F "title 4" "$(tt 'WAIT=done START=1 SLOW=4' 40 70)" "press at once 4" "$(tt 'WAIT=0 START=1 SLOW=4' 9999)" "press at once 1" "$(tt 'WAIT=0 START=1 SLOW=1' 9999)" "press at 1 s 4" "$(tt 'WAIT=1000 START=1 SLOW=4' 9999)" "shots phone" "$(sw 'WAIT=done SLOW=4 SHOTS=1')" "shots desk" "$(sw 'WAIT=0 DESK=1 SHOTS=1')" --patch $W/hand4b/all.diff --by HL-ALL $O 2>&1 | grep ASKED | cut -c1-120
