#!/bin/bash
# every window with every chapter's own words on every page size: as it is live (226) and with the title as it was (225)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; W=$1; shift
A=(); for s in "phone 320x553,360x650,384x650,375x553" "phone 384x704,360x780,390x844,412x785" "phone 430x932,568x320,740x340,852x393" "desk 640x480,800x600,1024x640,1280x720,1920x1080"; do set -- $s; A+=("windows $W: $1 ${2%%,*} on" "CTX=$1 SIZES=$2 OUT=\$FARM_OUT/win node tools/hud/winsweep.mjs > /dev/null 2>&1; ls -la \$FARM_OUT/win | tail -3; python3 -I tools/hud/winreport.py \$FARM_OUT/win/*.jsonl"); done
P=(); [ "$W" = before ] && P=(--patch $K/w6/back225.diff)
python3 -I tools/farm/farm.py ask "${A[@]}" "${P[@]}" --mins 60 --rank 1 --on github --by H-OWED-win$W
