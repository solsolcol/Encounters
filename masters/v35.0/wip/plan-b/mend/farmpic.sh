#!/bin/bash
# farmpic.sh <chapter> <tag|head> <jobs.json> <phone|desk> : my lab's single pictures on one of GitHub's machines, of the chapter's file with my difference laid on it (or as it is)
k=$1; t=$2; j=$3; x=$4; export BLIND=1 OUTW=0 TAG=$t; [ "$x" = desk ] && export DESK=1; O=$FARM_OUT/shots; mkdir -p "$O"
if [ "$t" != head ]; then python3 -I farm-with/lay.py $ENC_DIST/assets/$k.*.js farm-with/$k.$t.diff /tmp/$k.$t.js && node --check /tmp/$k.$t.js || { echo "NOT LAID $k $t"; exit 1; }; export CHFILE=/tmp/$k.$t.js; fi
LAB=farm-with/$j node farm-with/lab3.mjs "$O" "$k:-" 2>&1 | cut -c1-1200; n=$(ls "$O/$k" 2>/dev/null | wc -l); echo "$n pictures of $k $t $x"; [ "$n" -gt 0 ]
