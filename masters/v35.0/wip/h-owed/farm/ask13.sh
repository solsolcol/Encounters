#!/bin/bash
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
two() { echo "for k in $1; do NODRAW=1 timeout 1500 node tools/exam/exam.mjs \$k --screens phone --only play-phone-A --out \$FARM_OUT; grep 'late \\|silent' \$FARM_OUT/\$k/play-phone-A/log.txt | cut -c1-120; done"; }
exec python3 -I tools/farm/farm.py ask "heard: e5c3 e5c2" "$(two 'e5c3 e5c2')" "heard: e5c4 e5c1" "$(two 'e5c4 e5c1')" "heard: e4c5 e4c2" "$(two 'e4c5 e4c2')" --patch $K/exam/exam-and-late.patch --mins 30 --rank 0 --on github --by H-OWED
