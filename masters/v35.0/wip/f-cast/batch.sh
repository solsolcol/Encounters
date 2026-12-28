#!/bin/sh
# batch.sh: several of the small measures in one turn of the shared queue
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast; cd /home/user/Encounters
for p in "$@"; do k=${p%%:*}; s=${p##*:}; [ -f $F/meas/$k/plan.log ] && continue; timeout 400 sh $F/meas.sh $k $s > $F/meas/$k.txt 2>&1; echo "$k $(head -1 $F/meas/$k.txt | cut -c1-170)" >> $F/meas/all.txt; done
