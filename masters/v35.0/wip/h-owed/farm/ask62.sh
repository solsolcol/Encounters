#!/bin/bash
# THE TWO SMALL MENDS (hand/34), over the tip: the fixture, the names, and the ways that found them
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
B="NODRAW=1 node tools/exam/broken.mjs e5c5 --lanes 2 --out \$FARM_OUT --screens"
python3 -I tools/farm/farm.py ask "fixture, with the thumb and the sound" "node fixturetest.mjs" "names, with the thumb and the sound" "node tools/namescan.mjs && node chaptertest.mjs | tail -n 3" "the sound taken, mended, phone" "$B phone --what int,poke" "the sound off and on under a walking thumb, mended" "OTHERTHUMB=1 $B phone --what mute,away" --patch $K/exam/exam-and-34.patch --mins 40 --rank 1 ${ON:+--on $ON} --by H-OWED-thumb
