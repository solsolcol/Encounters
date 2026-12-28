#!/bin/bash
# m7.sh <chapter> : PLAN-B's file of it under the motion check's new reading and L-TOOLS' own lists, both screens at once, in plain Node
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; python3 -I farm-with/lay.py ${ENC_DIST:-dist}/assets/$k.*.js farm-with/$k.m.diff /tmp/$k.m.js && node --check /tmp/$k.m.js || { echo "NOT LAID $k"; exit 1; }; sha1sum /tmp/$k.m.js | cut -c1-12
one() { [ $1 = phone ] && export FRAME=phone; CH=$k PLAIN=1 CHFILE=/tmp/$k.m.js OUT=$O/$k-$1.json timeout 1500 node tools/filmcheck/filmcheck.mjs > $O/$k-$1.txt 2>&1; r=$?; grep " NEW " $O/$k-$1.txt | cut -c1-230 | head -30; echo "$k $1: $(tail -n 1 $O/$k-$1.txt | cut -c1-230)"; return $r; }
one desk & p=$!; one phone; a=$?; wait $p; b=$?; echo "M7 $k desk $b phone $a"; exit $((a | b))
