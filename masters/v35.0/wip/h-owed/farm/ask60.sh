#!/bin/bash
# WHAT NOBODY HAD YET TRIED IN THE FINALE, on the live build's commit ($1): a job a way and a screen
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for s in ${SCREENS:-phone desktop}; do for w in ${WHAT:-away turn mute bag off fails skips idle}; do A+=("tried: $w, $s" "NODRAW=1 node tools/exam/broken.mjs ${KEY:-e5c5} --what $w --screens $s --lanes 1 --out \$FARM_OUT"); done; done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/exam/exam-tools.patch --commit $1 --mins 45 --rank 1 ${ON:+--on $ON} --by H-OWED-tried
