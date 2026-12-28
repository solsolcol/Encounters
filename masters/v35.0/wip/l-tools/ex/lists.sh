#!/bin/bash
# lists.sh <chapter> : its known lists laid from the file that is live today, both frames at once, and one run more with the curtain 97 pictures longer: 0 new
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; L=$(grep -oE "$k\.[0-9a-f]{10}\.js" tools/gpu/list.txt | head -1); N=$(basename $(ls ${ENC_DIST:-dist}/assets/$k.*.js | head -1)); [ "$L" = "$N" ] && echo "LIVE $k: $N, the very file" || { echo "NOT THE LIVE FILE $k: this tree's $N, the live one's $L"; exit 1; }
one() { f=$1; s=""; unset FRAME; [ $f = phone ] && { export FRAME=phone; s=-phone; }; B=tools/filmcheck/$k/baseline$s.json; b=0
  PLAIN=1 CH=$k timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $O/$k-$f-rebase.txt 2>&1; w=$(grep "BASELINE WRITTEN\|refused\|rror" $O/$k-$f-rebase.txt | tail -n 1 | cut -c1-120); cp $B $O/$k-baseline$s.json
  EARLY=97 PLAIN=1 CH=$k OUT=$O/$k-$f-e97.json timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$k-$f-e97.txt 2>&1 || b=1; echo "$k $f: $w | +97: $(tail -n 1 $O/$k-$f-e97.txt | cut -c1-100) | looked $(node -e "console.log(JSON.stringify(JSON.parse(require('fs').readFileSync('$O/$k-$f-e97.json','utf8')).looked||{}))")"; grep " NEW " $O/$k-$f-e97.txt | cut -c1-200 | head -4; return $b; }
one desk & p=$!; one phone; a=$?; wait $p && [ $a = 0 ] && echo "LISTS $k: right" || { echo "LISTS $k: NOT RIGHT"; exit 1; }
