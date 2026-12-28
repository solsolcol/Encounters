#!/bin/bash
# chkp.sh <key> <assembled file> <out name> [film ...]: the motion check in plain Node (no browser, no slot); FRAMES=desk|phone, REBASE=1 writes the list
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; K=$1; F=$2; O=$3; shift 3; cd $W/tree
for fr in ${FRAMES:-desk phone}; do X=; [ $fr = phone ] && X=phone
 (PLAIN=1 CH=$K FRAME=$X QUICK=1 PAGES=${PAGES:-2} ENC_DIST=${ENC_DIST:-$(ls -d /home/user/e55-s2*a | tail -1)} CHFILE=$F OUT=$W/run/$O-$fr.json timeout 1200 node tools/filmcheck/filmcheck.mjs "$@" > $W/run/$O-$fr.txt 2>&1; echo "== $fr: $(tail -n 1 $W/run/$O-$fr.txt | cut -c1-200)" >> $W/run/$O.done) &
done; wait; cat $W/run/$O.done
