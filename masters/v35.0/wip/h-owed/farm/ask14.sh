#!/bin/bash
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
python3 -I tools/farm/farm.py ask "endings: e5c5 C and D, what differs" "NODRAW=1 node waystest.mjs e5c5 --endings CD --out exam-out/ends" "endings: e5c5 A and B, what differs" "NODRAW=1 node waystest.mjs e5c5 --endings AB --out exam-out/ends" --patch $K/exam/exam-tools.patch --mins 20 --rank 0 --on github --by H-OWED
