#!/bin/bash
# sweep.sh <chapter> : both frames in plain Node: nothing lacking, nothing new
O=${FARM_OUT:-/tmp/out}; mkdir -p $O; bad=0; for f in desk phone; do unset FRAME; [ $f = phone ] && export FRAME=phone; LANDMS=60000 PLAIN=1 PAGES=4 CH=$1 OUT=$O/$1-$f.json timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$1-$f.txt 2>&1 || bad=1; echo "$1 $f: $(tail -n 1 $O/$1-$f.txt | cut -c1-90)"; grep "NOT READ\| NEW " $O/$1-$f.txt | cut -c1-220 | sort | uniq -c | head -5; done; exit $bad
