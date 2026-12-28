#!/bin/bash
# THE MENDS (hand/34 and 35) by the ways that found them, the second playing, and the other three endings as people live
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
B="NODRAW=1 node tools/exam/broken.mjs e5c5 --lanes 2 --out \$FARM_OUT"; A=()
A+=("mended: slots" "NODRAW=1 node tools/exam/slitscan.mjs e5c5,e2c1,ch5,e4c4") A+=("mended: the sound taken" "$B --what int --screens phone,desktop") A+=("mended: the window left, desktop" "$B --what away --screens desktop") A+=("mended: the other thumb; three hours" "WALKING=1 $B --what mute,night,thumb --screens phone")
A+=("the night played a second time" "$B --what second --screens phone,desktop")
for e in B C D; do A+=("ending $e as people live" "$B --end $e --what away,turn,skiplast,thumb --screens phone"); done
A+=("mended: names and parts" "node chaptertest.mjs | tail -n 1; node tools/namescan.mjs | tail -n 2; node tools/clashscan.mjs | tail -n 2; python3 -I tools/assemble.py --same --brief | tail -n 2; python3 -I tools/hud/cssscan.py | tail -n 1")
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/exam/exam-and-34.patch --mins 45 --rank 1 --on github --by H-OWED-mended
