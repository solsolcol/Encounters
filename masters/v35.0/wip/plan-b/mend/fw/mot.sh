#!/bin/bash
# mot.sh <chapter> <tag|head> <phone|desk> : the motion check's own page over every film of one chapter, stepped in plain Node on one of GitHub's machines (motnode.mjs), of the chapter's file with my difference laid on it or as it is
k=$1; t=$2; x=$3; export ENC_ROOT=$PWD; O=$FARM_OUT; F=""; T=farm-with/table-$k.js; [ -f $T ] || T=tools/filmcheck/films/$k.js
if [ "$t" != head ]; then python3 -I farm-with/lay.py $ENC_DIST/assets/$k.*.js farm-with/$k.$t.diff /tmp/$k.$t.js && node --check /tmp/$k.$t.js || { echo "NOT LAID $k $t"; exit 1; }; F="--file /tmp/$k.$t.js"; fi
timeout 1500 node farm-with/motnode.mjs $k $x --table $T $F --out $O/mot-$k-$x-$t.json 2>&1 | cut -c1-300; ls -la $O | tail -1; [ -s $O/mot-$k-$x-$t.json ]
