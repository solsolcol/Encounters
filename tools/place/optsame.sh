#!/bin/bash
# optsame.sh <chapter> <option> <out folder> <film>=<s>,... [...] · THE SAME MOMENTS WITH ONE SAVING OFF (1 Jan 2027, Chad's R404, R405: faster, the picture the same to the last point). Three pages of the same build, one after another: as it is, with ?opt=<option>:0, as it is again (what differs between the first and the third is the moment's own life, and is not counted); then leansame.py says the worst spot and the mean, in steps of 255.
#   ENC_DIST=<build> [DESK=1|SIDE=1] bash tools/place/optsame.sh e5c1 picTwins /tmp/tw opening=5,12 phase:=0,1
c=$1; o=$2; case "$o" in *:*) ;; *) o=$o:0;; esac; D=$3; shift 3;      # (<option> alone: that saving off; <option>:1: one that is off, on)
 HERE=$(cd "$(dirname "$0")/../.." && pwd); PY=${PY:-python3}; cd "$HERE" || exit 2
K=1 SAME=1 AS=1 timeout 700 node tools/place/see.mjs $c $D/a "$@" > $D.a.log 2>&1; OPTQ=$o K=1 SAME=1 AS=1 timeout 700 node tools/place/see.mjs $c $D/b "$@" > $D.b.log 2>&1; K=1 SAME=1 AS=1 timeout 700 node tools/place/see.mjs $c $D/c "$@" > $D.c.log 2>&1
mkdir -p $D/all; for f in $D/a/*-1.jpg; do [ -s "$f" ] || continue; n=$(basename "$f" -1.jpg); cp "$f" "$D/all/$n-1.jpg"; cp "$D/b/$n-1.jpg" "$D/all/$n-2.jpg" 2>/dev/null; cp "$D/c/$n-1.jpg" "$D/all/$n-3.jpg" 2>/dev/null; done
echo "$c $o: $($PY tools/place/leansame.py $D/all 2>&1 | tail -1) | pictures $(ls $D/all/*-1.jpg 2>/dev/null | wc -l) $(ls $D/all/*-2.jpg 2>/dev/null | wc -l) $(ls $D/all/*-3.jpg 2>/dev/null | wc -l) | faults $(cat $D.a.log $D.b.log $D.c.log | grep -c 'CONSOLE ERROR\|PAGEERROR\|BROKEN')"
