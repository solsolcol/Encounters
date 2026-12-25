#!/bin/bash
# final.sh <chapter> : its known lists laid from the file that is live today, both frames, and held against two runs more (one with the curtain 97 pictures longer): nothing new, nothing named that is not there; then the gate's own way
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; bad=0; L=$(grep -oE "$k\.[0-9a-f]{10}\.js" tools/gpu/list.txt | head -1); N=$(basename $(ls ${ENC_DIST:-dist}/assets/$k.*.js | head -1)); [ "$L" = "$N" ] && echo "LIVE $k: $N, the very file" || { echo "LIVE $k: this tree's $N IS NOT THE LIVE ONE'S $L"; bad=1; }
for f in desk phone; do s=""; unset FRAME; [ $f = phone ] && { export FRAME=phone; s=-phone; }; B=tools/filmcheck/$k/baseline$s.json; [ -f $B ] && cp $B $O/$k-$f-was.json
  PLAIN=1 CH=$k timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $O/$k-$f-rebase.txt 2>&1; grep "BASELINE WRITTEN\|refused\|rror" $O/$k-$f-rebase.txt | tail -n 2 | cut -c1-160; cp $B $O/$k-baseline$s.json
  for e in 0 97; do EARLY=$e PLAIN=1 CH=$k OUT=$O/$k-$f-e$e.json timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$k-$f-e$e.txt 2>&1 || bad=1; echo "$k $f +$e: $(tail -n 1 $O/$k-$f-e$e.txt | cut -c1-140)"; done
  CH=$k QUICK=1 PAGES=4 timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$k-$f-gate.txt 2>&1 || bad=1; echo "GATE $k $f: $(tail -n 1 $O/$k-$f-gate.txt | cut -c1-140)"; grep " NEW " $O/$k-$f-e97.txt $O/$k-$f-gate.txt | cut -c1-200 | head -6
done; echo "FINAL $k: $([ $bad = 0 ] && echo right || echo NOT RIGHT)"; exit $bad
