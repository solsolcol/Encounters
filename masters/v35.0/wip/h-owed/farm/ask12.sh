#!/bin/bash
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
W="NODRAW=1 node waystest.mjs"; T="--nopic --out exam-out/ways"
python3 -I tools/farm/farm.py ask "ways ch2 ch3 ch4" "$W ch2 ch3 ch4 $T" "ways ch5 e2c1 e2c2" "$W ch5 e2c1 e2c2 $T" "ways e2c3 e2c4 e2c5" "$W e2c3 e2c4 e2c5 $T" "ways e3c1 e3c2 e3c3" "$W e3c1 e3c2 e3c3 $T" "ways e3c4 e3c5 e4c1" "$W e3c4 e3c5 e4c1 $T" "ways e4c2 e4c3" "$W e4c2 e4c3 $T" "ways e4c4 e4c5" "$W e4c4 e4c5 $T" "ways e5c1 e5c2" "$W e5c1 e5c2 $T" "ways e5c3 e5c4" "$W e5c3 e5c4 $T" --patch $K/exam/exam-tools.patch --mins 25 --rank 1 --on github --by H-OWED
