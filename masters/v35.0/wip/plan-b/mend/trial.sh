#!/bin/bash
# trial.sh <chapter> <head | a trial's tag (farm-with/<chapter>.<tag>.diff)> <lab: jobs.json | film: film=from-to,...> <phone|desk|both> : one version of a chapter on the card: single pictures (lab.mjs) or stretches of its films at full size (filmpart.mjs)
# what it makes is kept in /root/pb/shots/<chapter>.<tag>/ until it is sent home
k=$1; t=$2; j=$3; s=${4:-both}; [ -f /root/env.sh ] && source /root/env.sh; export ENC_DIST=${PBDIST:-/root/dist} TAG=$t ROOM=2500 BLIND=1; O=/root/pb/shots/$k.$t; mkdir -p $O
if [ $t != head ]; then cat $ENC_DIST/assets/$k.*.js > /tmp/pb.$$.js; patch -s -o /root/pb/ch/$k.$t.js /tmp/pb.$$.js farm-with/$k.$t.diff || exit 1; rm -f /tmp/pb.$$.js; export CHFILE=/root/pb/ch/$k.$t.js; node --check $CHFILE || exit 1; fi
for x in phone desk; do [ "$s" = both ] || [ "$s" = $x ] || continue; ( [ $x = desk ] && export DESK=1
  case $j in *.json) LAB=farm-with/$j node farm-with/lab.mjs $O $k:- 2>&1 | cut -c1-9000;;
  *) export OUTW=0 SHOT=900; rm -f $O/$k/*-$x-p*.json; for f in ${j//,/ }; do n=${f%%=*}; r=${f#*=}; FROM=${r%-*} TO=${r#*-} PART=${r//./_} node tools/farm/filmpart.mjs $O $k:$n 2>&1 | cut -c1-500; done;; esac ) & done; wait
