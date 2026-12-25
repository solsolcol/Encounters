#!/bin/bash
# what chapter 1's burner, left burning, does to each of the older 23 for whoever comes from the title: every moment with it and without, on a phone
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
F=$1; A=(); for k in ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4; do A+=("lamp: $k, ${2:-phone}" "SORT=1 node waystest.mjs $k --lamp $F --out \$FARM_OUT/lamp"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/hand/24-ways-endings.diff --mins 60 --rank 4 --on github --by H-OWED-lamp
