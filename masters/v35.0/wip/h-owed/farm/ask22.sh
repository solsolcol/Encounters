#!/bin/bash
# all 25 by every way in, and every ending by the three ways to it, with the burner given back (21), the balcony's lamp lit from the first (26), the lift's line (25): nothing may differ
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
A=(); for p in "ch2 ch3" "ch4 ch5" "e2c1 e2c2" "e2c3 e2c4" "e2c5 e3c1" "e3c2 e3c3" "e3c4 e3c5" "e4c1 e4c2" "e4c3 e4c4" "e4c5 e5c1" "e5c2 e5c3" "e5c4 e5c5" "ch1"; do W=""; [ "$p" = ch1 ] || W="NODRAW=1 node waystest.mjs $p --out exam-out/ways; "; A+=("every way: $p" "$W NODRAW=1 node waystest.mjs $p --endings ABCD --out exam-out/ends"); done
A+=("leaktest with the lamps counted" "node leaktest.mjs")
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w6/ask22.patch --mins 40 --rank 2 --on github --by H-OWED
