#!/bin/bash
# ask9.sh <log> "<chapter> <tag> <screen>" ... : pictures by my lab on GitHub's machines (ten at the most in one ask: a longer list is given four at a time)
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters; A=(); W=$(ls $P/mend/fw/* | tr '\n' ',' | sed 's/,$//')
for x in "$@"; do set -- $x; A+=("pic $1 $2 $3" "bash farm-with/farmpic.sh $1 $2 z-$1.json $3"); done
exec python3 -I tools/farm/farm.py ask "${A[@]}" --with "$W" --mins 40 --by PLAN-B --rank 3 --on github --keep
