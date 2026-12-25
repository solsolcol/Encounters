#!/bin/bash
# chk.sh <e5c3|e5c2|e5c1> <assembled file> <out name> [film ...]: the motion check on a chapter of mine, both frames unless FRAMES says one; words in $W/run/<out>-<frame>.txt
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; K=$1; F=$2; O=$3; shift 3; mkdir -p $W/run; cd $W/tree
for fr in ${FRAMES:-desk phone}; do X=; [ $fr = phone ] && X=phone; CH=$K FRAME=$X QUICK=1 PAGES=${PAGES:-2} LENS=${LENS:+$W/run/$O-$fr.lens.json} ENC_DIST=${ENC_DIST:-/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/dist-base} CHROMIUM_PATH=/opt/pw-browsers/chromium CHFILE=$F OUT=$W/run/$O-$fr.json sh tools/bslot.sh timeout 900 node tools/filmcheck/filmcheck.mjs "$@" > $W/run/$O-$fr.txt 2>&1; echo "== $fr: $(tail -n 1 $W/run/$O-$fr.txt | cut -c1-200)"; done
