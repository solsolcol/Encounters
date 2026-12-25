#!/bin/bash
K=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed; cd /home/user/Encounters
p() { echo "NODRAW=1 node tools/exam/exam.mjs e5c5 --screens phone --only again-phone- --pairs $1 --lanes 2 --out \$FARM_OUT"; }
exec python3 -I tools/farm/farm.py ask "endings A B" "$(p BA,AB)" "endings C D" "$(p DC,CD)" "endings B C" "$(p CB,BC)" "endings A D" "$(p DA,AD)" --patch $K/exam/exam-tools.patch --mins 40 --rank 1 --on github --by H-OWED
