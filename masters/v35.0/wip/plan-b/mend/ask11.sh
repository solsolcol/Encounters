#!/bin/bash
# ask11.sh "<chapter> <tag> [base]" ... : the net and the count on GitHub's machines
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters; A=(); W=$(ls $P/mend/fw/* | tr '\n' ',' | sed 's/,$//')
for x in "$@"; do A+=("net $x" "bash farm-with/net9.sh $x"); done
exec python3 -I tools/farm/farm.py ask "${A[@]}" --with "$W" --mins 40 --by PLAN-B --rank 3 --on github --keep
