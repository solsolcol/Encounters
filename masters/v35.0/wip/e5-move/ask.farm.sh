#!/bin/bash
# ask.farm.sh <key> [what...]: the farm's checks of out/new/<key>-whole.diff: motion (both frames, their whole answer kept as json) and, with "all": inventory, net, data, seen
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; W=$S/ag/e5-move; K=$1; cd /home/user/Encounters; git apply --check $W/out/new/$K-whole.diff || { echo "DOES NOT LIE ON THE TIP"; exit 1; }
A=(); [ "$2" != rest ] && A+=("motion $K desk" "OUT=\$FARM_OUT/desk.json PLAIN=1 CH=$K node tools/filmcheck/filmcheck.mjs" "motion $K phone" "OUT=\$FARM_OUT/phone.json FRAME=phone PLAIN=1 CH=$K node tools/filmcheck/filmcheck.mjs")
[ -n "$2" ] && A+=("inventory $K" "node tools/inventory.mjs $K --run" "net $K" "node tools/net/net.mjs check $K --words 200" "data $K" "node chaptertest.mjs && python3 -I tools/assemble.py --same $K && node tools/clashscan.mjs" "seen $K" "node tools/net/seen.mjs $K --new src/chapters/e4/$K.js")
setsid nohup python3 -I tools/farm/farm.py ask "${A[@]}" --mins 40 --patch $W/out/new/$K-whole.diff --by E5-MOVE > $W/run/farm-$K.txt 2>&1 &
