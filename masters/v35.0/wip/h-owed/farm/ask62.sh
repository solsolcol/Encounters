#!/bin/bash
# WHAT CAME OF PLAYING THE FINALE AS PEOPLE LIVE (hand/34), over the tip: the fixture, the names and the parts, the slots, and the ways that found each
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
B="NODRAW=1 node tools/exam/broken.mjs e5c5 --lanes 2 --out \$FARM_OUT"
python3 -I tools/farm/farm.py ask "fixture, as people live" "node fixturetest.mjs" "names and parts, as people live" "node tools/namescan.mjs | tail -n 2; node chaptertest.mjs | tail -n 2; python3 -I tools/clashscan.py 2>/dev/null | tail -n 2; python3 -I tools/relbuild.py --same | tail -n 2" \
 "the slots shut, and the thumb" "NODRAW=1 node tools/exam/slitscan.mjs e5c5; $B --what thumb,soon --screens phone" "the sound taken, mended" "$B --what int --screens phone,desktop" "the window left, mended" "$B --what away --screens desktop,phone" "the sound off by the other thumb" "WALKING=1 $B --what mute,night --screens phone" \
 --patch $K/exam/exam-and-34.patch --mins 45 --rank 1 ${ON:+--on $ON} --by H-OWED-live
