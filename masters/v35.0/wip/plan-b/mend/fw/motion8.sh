#!/bin/bash
# motion8.sh <chapter> <tag|head> <phone|desk> : the motion check of one older chapter as it is or as it will be, on one of GitHub's machines; everything it found is left in FARM_OUT
k=$1; t=$2; x=$3; export CH=$k QUICK=1 PAGES=3; [ "$x" = phone ] && export FRAME=phone
if [ "$t" != head ]; then python3 -I farm-with/lay.py $ENC_DIST/assets/$k.*.js farm-with/$k.$t.diff /tmp/$k.$t.js && node --check /tmp/$k.$t.js || { echo "NOT LAID $k $t"; exit 1; }; export CHFILE=/tmp/$k.$t.js; fi
mkdir -p $FARM_OUT; OUT=$FARM_OUT/motion-$k-$x-$t.json node tools/filmcheck/filmcheck.mjs > $FARM_OUT/motion-$k-$x-$t.txt 2>&1; e=$?; grep "NEW " $FARM_OUT/motion-$k-$x-$t.txt | cut -c1-170 | head -40; tail -n 2 $FARM_OUT/motion-$k-$x-$t.txt | cut -c1-240; [ $e -le 1 ]
