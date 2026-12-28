#!/bin/bash
# rebase.sh <key> <assembled.js>: the lists of a chapter written again (both frames), its allow list standing
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; cd $W/tree
for F in desk phone; do
  L=$W/run/rebase-$1-$F.txt
  FRAME=$F CH=$1 CHFILE=$2 QUICK=1 PAGES=2 CHROMIUM_PATH=/opt/pw-browsers/chromium ENC_DIST=${ENC_DIST:-$W/dist-base} timeout 900 sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs --rebase > $L 2>&1
  echo "== $F: $(grep -c 'NEW ' $L) new; $(tail -n 1 $L | cut -c1-160)"
done
