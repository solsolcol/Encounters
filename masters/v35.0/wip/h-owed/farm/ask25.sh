#!/bin/bash
# the finale whole on what is live (226), three screens, nothing drawn: every ending, every Continue, the chapter twice
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
A=(); for s in phone small desktop; do A+=("finale 226 whole: $s" "NODRAW=1 node tools/exam/exam.mjs e5c5 --screens $s --lanes 3 --out \$FARM_OUT | tail -n 40"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/exam/exam-tools.patch --mins 40 --rank 0 --on github --by H-OWED-finale
