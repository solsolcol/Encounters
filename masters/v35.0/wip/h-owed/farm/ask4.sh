#!/bin/bash
K=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed; cd /home/user/Encounters
two() { echo "for k in $1; do NODRAW=1 timeout 1500 node tools/exam/exam.mjs \$k --screens phone --only play-phone-A --out \$FARM_OUT; grep 'late \\|silent' \$FARM_OUT/\$k/play-phone-A/log.txt | cut -c1-120; done"; }
exec python3 -I tools/farm/farm.py ask "sound" "node runtests.mjs sound" "late e5c3 e5c2" "$(two 'e5c3 e5c2')" "late e4c3 e4c2" "$(two 'e4c3 e4c2')" "late e5c4 e5c1" "$(two 'e5c4 e5c1')" "finale desktop" "NODRAW=1 node tools/exam/exam.mjs e5c5 --screens desktop --out \$FARM_OUT" "finale twice" "NODRAW=1 node tools/exam/exam.mjs e5c5 --screens phone,small --only again --out \$FARM_OUT" --patch $K/exam/exam-and-bag4.patch --mins 30 --rank 1 --on github --by H-OWED
