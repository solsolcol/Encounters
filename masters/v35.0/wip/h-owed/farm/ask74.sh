#!/bin/bash
# THE CONTROL: the new tests and the new ways over the engine AS IT IS: each must fail (thumbBagUnderStick, thumbOnceLooking, thumbLateClick, soundComesBack, stillKeyTaken)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
B="NODRAW=1 node tools/exam/broken.mjs e5c5 --lanes 2 --out \$FARM_OUT"
python3 -I tools/farm/farm.py ask "control36: the new tests on the engine as it is" "node fixturetest.mjs && exit 1; echo 'they fail on it, as they must'; exit 0" "control36: the other thumb on the engine as it is" "WALKING=1 $B --what mute --screens phone && exit 1; echo 'it does nothing there, as told'; exit 0" --patch $K/exam/tests-only.patch --mins 45 --rank 1 ${ON:+--on $ON} --by H-OWED-control
