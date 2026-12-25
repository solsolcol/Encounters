#!/bin/sh
# batch2.sh: the measuring steps on the people whose rigs carry other bone names or several pieces, through norm.mjs's measuring copy (what a small change of the recipe would do)
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast; cd /home/user/Encounters
for p in "$@"; do k=${p%%:*}; s=${p##*:}; W=$F/meas/$k-n; [ -f $W/plan.log ] && continue; mkdir -p $W; node $F/norm.mjs assets/$k.glb $W/norm.glb > $W/norm.log 2>&1 || { echo "$k-n norm failed: $(tail -1 $W/norm.log | cut -c1-160)" >> $F/meas/all.txt; continue; }
  timeout 400 sh $F/meas.sh $k-n $s $W/norm.glb > $F/meas/$k-n.txt 2>&1; echo "$k-n $(head -1 $F/meas/$k-n.txt | cut -c1-220)" >> $F/meas/all.txt; rm -f $W/norm.glb; done
