#!/bin/bash
# steps.sh <chapter.js> <film> ...: the seconds the feet land, one person at a time
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; C=$1; shift; cd $S/t2; for f in "$@"; do sed "1i window.__FN = ['$f'];" $S/q/steps1.js > $S/q/_s1_$f.js; CHFILE=$C CH=e5c4 ENC_DIST=$S/b1 nice node tools/filmcheck/ask.mjs $S/q/_s1_$f.js > $S/out/steps-$f.txt 2>&1; echo "$f $(wc -c < $S/out/steps-$f.txt)"; done
