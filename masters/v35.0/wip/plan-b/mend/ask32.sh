#!/bin/bash
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters; W=$(ls $P/mend/m7/*.m.diff $P/mend/m7/lay.py $P/mend/m7/m7.sh | tr '\n' ',' | sed 's/,$//'); A=()
for k in e4c1; do A+=("motion $k mine" "bash farm-with/m7.sh $k"); done
exec python3 -I tools/farm/farm.py ask "${A[@]}" --patch $P/mend/m7/trial.diff --with "$W" --mins 30 --by PLAN-B --rank 3 --on github --build 241 --keep
