#!/bin/bash
# the endings whose lists differ really, drawn three ways: is it SEEN?
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for p in "e3c4 A" "e4c1 C" "e4c3 A" "e4c5 A" "ch5 D"; do set -- $p; A+=("endings drawn: $1 $2" "unset NODRAW; node waystest.mjs $1 --endings $2 --out \$FARM_OUT/ends"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/hand/24-ways-endings.diff --mins 58 --rank 3 ${ON:+--on $ON} --by H-OWED-endpics
