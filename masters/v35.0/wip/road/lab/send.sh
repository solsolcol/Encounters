#!/bin/bash
# send.sh <N> : my whole working tree to the card, as a farm's ask that does nothing but carry it
R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; L=$R/lab; cd $R/tree && git add -N masters/v32.0/parts src/light tools/light tools/net/allow 2>/dev/null; git diff --binary HEAD -- masters src docs/SEAMS.md fixturetest.mjs tools/light > ../road.wip.diff; cd /home/user/Encounters && timeout 200 python3 -I tools/farm/farm.py ask "road take $1" 'ls farm-with' --light --patch $R/road.wip.diff --with $L/rl.mjs,$L/v2.json,$L/gpu54.js,$L/gpu.json --by ROAD --on card1 2>&1 | grep ASKED
