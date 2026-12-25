#!/bin/bash
# gather.sh <ask> ... : the pictures an ask has left, brought home into st8/<chapter>/
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters
for a in "$@"; do timeout 150 python3 -I tools/farm/farm.py files $a > /dev/null 2>&1; for f in $(find $FARMDIR/$a -name "*.jpg" 2>/dev/null); do k=$(basename $(dirname $f)); mkdir -p $P/mend/st8/$k; mv $f $P/mend/st8/$k/; done; done; for d in $P/mend/st8/*/; do echo "$(basename $d) $(ls $d | wc -l)"; done | tr '\n' ' '
