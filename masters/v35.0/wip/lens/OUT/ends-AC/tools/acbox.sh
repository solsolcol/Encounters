#!/bin/bash
# acbox.sh <address of ac.txz> <tag> <films, by commas> [shots]: on the card: a copy of DIR's folder, my text files laid over it, built, the films boarded on both screens, the pictures home
T=/root/lens/ac; O=/root/lens/$2; mkdir -p /root/lens; date -u +%H:%M:%S
[ -d $T ] || cp -al /root/dir/enc $T; cd $T || exit 1; curl -sSf "$1" -o /root/lens/ac.txz || exit 1; tar tJf /root/lens/ac.txz | while read f; do rm -f "$f"; done; tar xJf /root/lens/ac.txz; rm -f hellnote.html wrapped.html bundle.js; rm -rf dist
ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > /root/lens/ac.log 2>&1; tail -n 1 /root/lens/ac.log | cut -c1-160; [ -f dist/index.html ] || { grep -n "REFUSED\|Error\|FOUND\|GONE" /root/lens/ac.log | head -8 | cut -c1-300; exit 1; }; date -u +%H:%M:%S
rm -rf $O; mkdir -p $O; . /root/env.sh 2>/dev/null; for F in $(echo $3 | tr ',' ' '); do for K in phone desk; do (REAL_GPU=1 ENC_DIST=dist OUT=$O/$K node tools/films/board.mjs e5c4 $F one=$K ${4:+shots=$4} > $O/$F-$K.log 2>&1; echo "$F $K done $(date -u +%H:%M:%S)" >> $O/done.txt) & done; done; wait; cat $O/done.txt; find $O -name "*.jpg" | wc -l
