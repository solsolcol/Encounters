#!/bin/bash
W=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; cd $W/tree; N="$1"
python3 -I tools/assemble.py --chapter e5c4 > ../asm.log 2>&1 || { tail -3 ../asm.log; exit 1; }
git add -A masters/v32.0/parts src/chapters/e5; git diff --binary --cached HEAD > ../OUT/village-all.diff
cd /home/user/Encounters; timeout 100 python3 -I tools/farm/farm.py ask "$N" "bash farm-with/both.sh" --patch $W/OUT/village-all.diff --with $W/w/looks.js,$W/w/both.sh --by LENS --on card2 --mins 25 --keep --no-wait 2>&1 | grep "ASKED\|taken\|rror" | cut -c1-160
