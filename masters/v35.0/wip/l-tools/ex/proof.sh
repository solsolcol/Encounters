#!/bin/bash
# proof.sh <chapter> : with the new lists in the tree: five runs a frame (the curtain 0, 0, 97, 300, 0 pictures longer) say the same rows to the last digit and nothing new; a browser says the same as plain Node; the gate as the deploy asks it
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; H=$(cd "$(dirname "$0")" && pwd); bad=0; export CH=$k
L=$(grep -oE "$k\.[0-9a-f]{10}\.js" tools/gpu/list.txt | head -1); N=$(basename $(ls ${ENC_DIST:-dist}/assets/$k.*.js | head -1)); [ "$L" = "$N" ] && echo "LIVE $k: $N" || echo "NOT THE LIVE FILE $k: this tree's $N, the live one's $L"
for f in desk phone; do unset FRAME; [ $f = phone ] && export FRAME=phone; L=""; i=0; new=0
  for e in 0 0 97 300 0; do i=$((i+1)); j=$O/$k-$f-$i.json; EARLY=$e OUT=$j PLAIN=1 timeout 600 node tools/filmcheck/filmcheck.mjs > $O/$k-$f-$i.txt 2>&1 || { new=$((new+1)); grep " NEW \|did not\|rror" $O/$k-$f-$i.txt | cut -c1-180 | head -3; }; [ -s $j ] && L="$L $j"; done
  python3 -I $H/same.py $L > $O/$k-$f-same.txt 2>&1 || bad=1; [ $new = 0 ] || bad=1; echo "FIVE $k $f: $(tail -n 1 $O/$k-$f-same.txt | cut -c1-100); $new of 5 runs not clean"; grep "NOT THE SAME" -A 4 $O/$k-$f-same.txt | head -10 | cut -c1-180
  j=$O/$k-$f-b.json; OUT=$j BROWSER=1 QUICK=1 PAGES=3 timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$k-$f-b.txt 2>&1 || bad=1; python3 -I $H/same.py $O/$k-$f-1.json $j > $O/$k-$f-bsame.txt 2>&1 && w="THE SAME ROWS" || { w="other rows"; grep "first:\|here:" $O/$k-$f-bsame.txt | head -6 | cut -c1-160; }; echo "BROWSER $k $f: $w · $(tail -n 1 $O/$k-$f-b.txt | cut -c1-110)"; done
echo "PROOF $k: $([ $bad = 0 ] && echo right || echo NOT RIGHT)"; exit $bad
