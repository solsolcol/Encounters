#!/bin/bash
# mirror.sh <masters folder, e.g. v32.0>: a copy of one chapter's parts in $H/w, everything else of the project linked, so a chapter can be put together with my pieces and the shared tree is never touched
R=/home/user/Encounters; H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-sets; W=$H/w; M=$1; mkdir -p $W/masters
for f in $(ls -A $R | grep -v "^masters$\|^\.git$\|^dist$"); do [ -e $W/$f ] || ln -s $R/$f $W/$f; done
for f in $(ls -A $R/masters); do [ "$f" = "$M" ] || [ -e $W/masters/$f ] || ln -s $R/masters/$f $W/masters/$f; done
[ -L $W/masters/$M ] && rm $W/masters/$M; mkdir -p $W/masters/$M; for f in $(ls -A $R/masters/$M | grep -v "^parts$"); do [ -e $W/masters/$M/$f ] || ln -s $R/masters/$M/$f $W/masters/$M/$f; done
mkdir -p $W/masters/$M/parts; for p in $R/masters/$M/parts/*; do n=$(basename $p); cmp -s $p $W/masters/$M/parts/$n || cp $p $W/masters/$M/parts/$n; done
