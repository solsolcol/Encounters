#!/bin/bash
# cost.sh <chapter> <trial's tag> <jobs.json> <phone|desk> : what a frame costs the page's own thread at a quarter of this processor's speed, and how much it draws: as it is, mended, as it is, mended (so that a machine's own mood shows)
k=$1; T=$2; j=$3; x=$4; export BLIND=1 OUTW=0; [ "$x" = desk ] && export DESK=1; O=$FARM_OUT/shots; mkdir -p "$O"
cat $ENC_DIST/assets/$k.*.js > /tmp/pb.js; patch -s -o /tmp/$k.$T.js /tmp/pb.js farm-with/$k.$T.diff || { echo "the trial does not lie on the built chapter"; exit 1; }; node --check /tmp/$k.$T.js || exit 1
for r in 1 2; do for t in now $T; do export TAG=$t.$r; unset CHFILE; [ $t = now ] || export CHFILE=/tmp/$k.$T.js; LAB=farm-with/$j node farm-with/cost.mjs "$O" "$k:-" 2>&1 | grep "COST\|DID NOT\|ERR" | cut -c1-260; done; done
