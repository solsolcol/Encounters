#!/bin/bash
# #177's last piece: every window on the desktop's five sizes, a size a job (as one job it ran past its hour)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for z in 640x480 800x600 1024x640 1280x720 1920x1080; do A+=("windows now: desk $z alone" "CTX=desk SIZES=$z OUT=\$FARM_OUT/win node tools/hud/winsweep.mjs > /dev/null 2>&1; ls -la \$FARM_OUT/win | tail -3; python3 -I tools/hud/winreport.py \$FARM_OUT/win/*.jsonl"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --mins 55 --rank 1 --on github --by H-OWED-windesk
