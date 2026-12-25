#!/bin/bash
# ask.farm.sh <key> [m][i][n][d][s][b] : the farm's checks of out/new/<key>-whole.diff: m motion (both frames, the whole answer kept as json), i inventory, n net, d data, s seen, b the known lists written again (kept in FARM_OUT). Unsaid: m
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; W=$S/ag/e5-move; K=$1; Q=${2:-m}; cd /home/user/Encounters; git apply --check $W/out/new/$K-whole.diff || { echo "DOES NOT LIE ON THE TIP"; exit 1; }
A=(); F="node tools/filmcheck/filmcheck.mjs"
[[ $Q == *m* ]] && A+=("chapter $K moves, desk" "OUT=\$FARM_OUT/desk.json PLAIN=1 CH=$K $F" "chapter $K moves, phone" "OUT=\$FARM_OUT/phone.json FRAME=phone PLAIN=1 CH=$K $F")
[[ $Q == *b* ]] && A+=("chapter $K list, desk" "PLAIN=1 CH=$K $F --rebase; cp tools/filmcheck/$K/baseline.json \$FARM_OUT/" "chapter $K list, phone" "FRAME=phone PLAIN=1 CH=$K $F --rebase; cp tools/filmcheck/$K/baseline-phone.json \$FARM_OUT/")
[[ $Q == *i* ]] && A+=("inventory $K" "node tools/inventory.mjs $K --run")
[[ $Q == *n* ]] && A+=("net $K" "node tools/net/net.mjs check $K --words 200")
[[ $Q == *d* ]] && A+=("chapter $K data" "node chaptertest.mjs && python3 -I tools/assemble.py --same $K && node tools/clashscan.mjs")
[[ $Q == *s* ]] && A+=("net seen $K" "node tools/net/seen.mjs $K --new src/chapters/e4/$K.js")
setsid nohup python3 -I tools/farm/farm.py ask "${A[@]}" --mins 40 --patch $W/out/new/$K-whole.diff --by E5-MOVE ${ON:+--on $ON} > $W/run/farm-$K-$Q.txt 2>&1 &
