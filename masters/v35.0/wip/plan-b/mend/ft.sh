#!/bin/bash
# ft.sh <chapter> <trial's tag | head>[,<another> ...] <jobs.json> <phone|desk> : single full-size pictures of a chapter's films with a trial laid on the built chapter, on one of the farm's machines (no card). Laid there by farm.py --with, with lab.mjs, the trial's .diff and the jobs
k=$1; T=$2; j=$3; x=$4; export BLIND=1 OUTW=0; [ "$x" = desk ] && export DESK=1; O=$FARM_OUT/shots; mkdir -p "$O"
for t in ${T//,/ }; do export TAG=$t; unset CHFILE
  if [ "$t" != head ]; then cat $ENC_DIST/assets/$k.*.js > /tmp/pb.js; patch -s -o /tmp/$k.$t.js /tmp/pb.js farm-with/$k.$t.diff || { echo "the trial does not lie on the built chapter"; exit 1; }; export CHFILE=/tmp/$k.$t.js; node --check $CHFILE || exit 1; fi
  q=farm-with/$j; [ "$t" = head ] && [ -f farm-with/head-$j ] && q=farm-with/head-$j; LAB=$q node farm-with/lab.mjs "$O" "$k:-" 2>&1 | cut -c1-3500; done
n=$(ls "$O/$k" 2> /dev/null | wc -l); echo "$n pictures"; [ "$n" -gt 0 ]
