#!/bin/bash
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters; W=$P/mend/k1/e4c5.k2.diff,$P/mend/k1/farmpic.sh,$P/mend/k1/lay.py,$P/mend/k1/lab3.mjs,$P/mend/k1/kD.json
exec python3 -I tools/farm/farm.py ask "k2 e4c5 D desk" "bash farm-with/farmpic.sh e4c5 k2 kD.json desk" "k2 e4c5 D phone" "bash farm-with/farmpic.sh e4c5 k2 kD.json phone" --with "$W" --mins 20 --by PLAN-B --rank 3 --on github --build 241 --keep
