#!/bin/bash
# go.sh <name> [film ...] : assemble the tree, ask the motion check of the named films (none: all) on both frames in plain Node. FRAMES="desk phone"  FILE=<a chapter already assembled>
. /root/env.sh; cd /root/e5n/tree; N=$1; shift; F=${FILE:-/root/e5n/$N.js}
[ -n "$FILE" ] || python3 -I masters/v28.0/assemble.py --out $F 2>&1 | tail -1 | cut -c1-260
rm -f ../run/$N.done
for fr in ${FRAMES:-desk phone}; do X=; [ $fr = phone ] && X=phone
 (PLAIN=1 CH=${CH:-e4c5} FRAME=$X QUICK=1 PAGES=${PAGES:-9} ENC_DIST=/root/farm/base/dist CHFILE=$F OUT=/root/e5n/run/$N-$fr.json timeout 1200 node tools/filmcheck/filmcheck.mjs "$@" > ../run/$N-$fr.txt 2>&1; echo "== $fr: $(tail -n 1 ../run/$N-$fr.txt | cut -c1-200)" >> ../run/$N.done) &
done; wait; cat ../run/$N.done
