#!/bin/bash
# ask12.sh "<chapter> <tag|head> <phone|desk>" ... : the motion check's page in plain Node on GitHub's machines (ten at the most in one ask)
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters; A=(); W=$(ls $P/mend/fw/* | tr '\n' ',' | sed 's/,$//')
for x in "$@"; do A+=("mot $x" "bash farm-with/mot.sh $x"); done
exec python3 -I tools/farm/farm.py ask "${A[@]}" --with "$W" --mins 30 --by PLAN-B --rank 3 --on github --keep
