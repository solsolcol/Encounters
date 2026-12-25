#!/bin/bash
# ask10.sh "<chapter> <tag|head> <screen>" ... : the motion check on GitHub's machines
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters; A=(); W=$(ls $P/mend/fw/* | tr '\n' ',' | sed 's/,$//')
for x in "$@"; do set -- $x; A+=("motion $1 $2 $3" "bash farm-with/motion8.sh $1 $2 $3"); done
exec python3 -I tools/farm/farm.py ask "${A[@]}" --with "$W" --mins 40 --by PLAN-B --rank 4 --on github --keep
