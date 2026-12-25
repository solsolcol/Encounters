#!/bin/bash
# final-live.sh <chapter> : as final.sh, for a chapter whose file in the tree is not the live one: read from the live file laid beside (CHFILE)
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; bad=0; export CHFILE=$PWD/farm-with/$k.live.js; echo "LIVE $k: the live site's own file, sha1 $(sha1sum $CHFILE | cut -c1-12)"
for f in desk phone; do s=""; unset FRAME; [ $f = phone ] && { export FRAME=phone; s=-phone; }; B=tools/filmcheck/$k/baseline$s.json
  PLAIN=1 CH=$k timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $O/$k-$f-rebase.txt 2>&1; grep "BASELINE WRITTEN\|refused\|rror" $O/$k-$f-rebase.txt | tail -n 2 | cut -c1-160; cp $B $O/$k-baseline$s.json
  for e in 0 97; do EARLY=$e PLAIN=1 CH=$k OUT=$O/$k-$f-e$e.json timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$k-$f-e$e.txt 2>&1; n=$(grep -c " NEW " $O/$k-$f-e$e.txt); [ $n = 0 ] || bad=1; echo "$k $f +$e: $n new · $(tail -n 1 $O/$k-$f-e$e.txt | cut -c1-140)"; done
done; echo "FINAL $k: $([ $bad = 0 ] && echo right || echo NOT RIGHT)"; exit $bad
