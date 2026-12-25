#!/bin/bash
# THE PARCEL hand/36 (34 + 35): the fixture (its phone and its desktop), the slots, and the ways that found each fault, over it
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
B="NODRAW=1 node tools/exam/broken.mjs e5c5 --lanes 2 --out \$FARM_OUT"
python3 -I tools/farm/farm.py ask "live36b: fixture" "node fixturetest.mjs" "live36b: slots" "NODRAW=1 node tools/exam/slitscan.mjs e5c5,e2c1,ch5,e4c4" "live36b: the sound taken" "$B --what int --screens phone,desktop" "live36b: the window left" "$B --what away --screens desktop,phone" "live36b: the other thumb" "WALKING=1 $B --what mute,thumb,night --screens phone" \
 --patch $K/exam/exam-and-36.patch --mins 45 --rank 1 ${ON:+--on $ON} --by H-OWED-36
