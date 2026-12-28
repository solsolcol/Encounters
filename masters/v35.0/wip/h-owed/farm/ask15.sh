#!/bin/bash
# every ending of every older chapter, by Continue at its question and with the opening skipped at five seconds, against the same after a whole sitting: what differs, by the lists
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
A=(); for p in "ch1 ch2" "ch3 ch4" "ch5 e2c1" "e2c2 e2c3" "e2c4 e2c5" "e3c1 e3c2" "e3c3 e3c4" "e3c5 e4c1" "e4c2 e4c3" "e4c4 e4c5" "e5c1 e5c2" "e5c3 e5c4"; do A+=("ends: $p" "NODRAW=1 node waystest.mjs $p --endings ABCD --out exam-out/ends"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/hand/24-ways-endings.diff --mins 30 --rank 2 --on github --by H-OWED
