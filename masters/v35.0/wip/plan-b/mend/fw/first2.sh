#!/bin/bash
# first2.sh <chapter> : the programs, pictures and shapes first made after the curtain, today and mended, both screens
k=$1; O=${FARM_OUT:-/tmp}; T=/tmp/pb-$k; mkdir -p $T; e=src/chapters/${k:0:2}/$k.js; bash farm-with/laid.sh $k || exit 1
for F in phone desk; do for w in today mended; do C=""; [ $w = mended ] && C=$e; CHFILE=$C FRAME=$F PAGES=${PAGES:-4} OUT=$O/$k-$F-$w.json timeout 1500 node farm-with/firsts.mjs $k > $O/$k-$F-$w.txt 2>&1; echo "$k $F $w: $(tail -n 1 $O/$k-$F-$w.txt | cut -c1-140)"; grep "NOT READ\|PAGEERROR" $O/$k-$F-$w.txt | head -4 | cut -c1-200; done; done
python3 -I farm-with/firstcmp.py $O $k
