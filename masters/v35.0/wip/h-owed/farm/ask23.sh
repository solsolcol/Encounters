#!/bin/bash
# the older chapters' "before" on what is live, whole, phone, answer A, with the player as it is taught now
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
A=(); for p in "e2c3 e4c1" "e2c5 e3c1" "e4c4 e4c3" "ch1 ch2" "ch3 ch4" "ch5 e2c1" "e2c2 e2c4" "e3c2 e3c3" "e3c4 e3c5"; do A+=("before: $p" "for k in $p; do NODRAW=1 timeout 1200 node tools/exam/exam.mjs \$k --screens phone --only play-phone-A --out \$FARM_OUT; grep 'silent' \$FARM_OUT/\$k/play-phone-A/log.txt | cut -c1-120; done"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/exam/exam-tools.patch --mins 45 --rank 3 --on github --by H-OWED-before
