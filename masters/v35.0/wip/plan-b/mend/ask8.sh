#!/bin/bash
# ask8.sh : the pictures of the second round, today's and the mended, on GitHub's free machines
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; mkdir -p $FARMDIR; cd /home/user/Encounters; A=(); W=$(ls $P/mend/fw/* | tr '\n' ',' | sed 's/,$//')
for x in "e5c1 p2" "e4c3 p1" "e5c3 n1" "e5c2 o1" "e4c1 w1" "e4c4 f6" "e4c5 r8"; do set -- $x; for s in phone desk; do for t in $2 head; do A+=("pic $1 $t $s" "bash farm-with/farmpic.sh $1 $t z-$1.json $s"); done; done; done
exec python3 -I tools/farm/farm.py ask "${A[@]}" --with "$W" --mins 40 --by PLAN-B --rank 3 --on github "$@"
