#!/bin/bash
# pic.sh <chapter> <tag | head> <jobs.json> <phone|desk> : single full-size pictures on the third machine, by a lab whose clock always begins at the same moment
. /root/env.sh; cd /root/plan-b/enc; k=$1; t=$2; j=$3; x=$4; export BLIND=1 OUTW=0 TAG=$t; [ "$x" = desk ] && export DESK=1; O=/root/plan-b/st; mkdir -p "$O"; L=/root/plan-b/log/$k-$t-$x-$(basename $j .json).txt
if [ "$t" != head ]; then patch -s -o /root/plan-b/$k.$t.js $ENC_DIST/assets/$k.*.js farm-with/$k.$t.diff > /dev/null 2>&1; node --check /root/plan-b/$k.$t.js || { echo "NOT LAID $k $t" > $L; exit 1; }; export CHFILE=/root/plan-b/$k.$t.js; fi
a=$(date +%s); LAB=farm-with/$j timeout 900 node farm-with/lab3.mjs "$O" "$k:-" 2>&1 | cut -c1-1800 > $L; echo "DONE $(( $(date +%s) - a )) s $(ls $O/$k/*-$x-*-$t*.jpg 2>/dev/null | wc -l) pictures" >> $L
