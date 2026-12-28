#!/bin/bash
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
python3 -I tools/farm/farm.py ask "ways: e5c5, lists, phone" "NODRAW=1 node waystest.mjs e5c5 --nopic --at opening=3,84.5+play+A --out exam-out/ways" "ways: e5c5, lists, desktop" "NODRAW=1 node waystest.mjs e5c5 --nopic --desk --at opening=3,84.5+play+A --out exam-out/ways" --patch $K/exam/exam-tools.patch --mins 20 --rank 0 --on github --by H-OWED
