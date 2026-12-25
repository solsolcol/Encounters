#!/bin/bash
# the two chapters my player stood still in, on the tip as it is live (224): the smell order's own button, the eyes level when he looks round
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
R='NODRAW=1 timeout 1500 node tools/exam/exam.mjs KEY --screens phone --only play-phone-A --out $FARM_OUT; grep "late \|silent\|two lines" $FARM_OUT/KEY/play-phone-A/log.txt | cut -c1-160'
A=(); for k in e5c1 e4c5 e5c3; do A+=("live 224: $k" "${R//KEY/$k}"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/exam/exam-tools.patch --mins 30 --rank 0 --on github --by H-OWED
