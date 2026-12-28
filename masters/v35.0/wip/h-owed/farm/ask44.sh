#!/bin/bash
# #177's last two: the lesson's card of chapter 1 at 320 x 553 (one case of 1,060 said its words meet, none before: caught in its motion?), three times over; the photographs' window at 568 x 320, with pictures
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
A+=("windows: chapter 1's card at 320x553, three times" "for i in 1 2 3; do CTX=phone ONLY=complete SIZES=320x553,360x650 SHOTS=1 DPR=2 OUT=\$FARM_OUT/c\$i node tools/hud/winsweep.mjs > /dev/null 2>&1; python3 -I tools/hud/winreport.py \$FARM_OUT/c\$i/*.jsonl; done")
A+=("windows: the photographs at 568x320" "CTX=phone ONLY=gallery SIZES=568x320,740x340 SHOTS=1 DPR=2 OUT=\$FARM_OUT/g node tools/hud/winsweep.mjs > /dev/null 2>&1; python3 -I tools/hud/winreport.py \$FARM_OUT/g/*.jsonl")
python3 -I tools/farm/farm.py ask "${A[@]}" --mins 40 --rank 1 --on github --by H-OWED-win177
