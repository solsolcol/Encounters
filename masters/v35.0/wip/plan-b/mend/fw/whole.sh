#!/bin/bash
# whole.sh <chapter> : one older chapter's mends, whole, on a machine of its own: the motion check of the tree on both screens (today's faults written as known first where the chapter has no list yet; where its movement was mended, that piece's own lists), the net against the build as it is, the count of who and what is seen, the inventory
k=$1; O=${FARM_OUT:-/tmp}; e=src/chapters/${k:0:2}/$k.js; export CH=$k QUICK=1 PAGES=${PAGES:-4}
cp $ENC_DIST/assets/$k.*.js $O/today.js 2>/dev/null; L=tools/filmcheck/$k; [ -f farm-with/$k-lists.diff ] && { git apply farm-with/$k-lists.diff && echo "the movement's own lists laid"; }
for F in phone desk; do [ -f $L/baseline$([ $F = phone ] && echo -phone).json ] || FRAME=$F timeout 1200 node tools/filmcheck/filmcheck.mjs --rebase > $O/today-$F.txt 2>&1; echo "$k $F today: $(tail -n 1 $O/today-$F.txt 2>/dev/null | cut -c1-150)"; done
bash farm-with/laid.sh $k || exit 1
for F in phone desk; do FRAME=$F CHFILE=$e OUT=$O/mended-$F.json timeout 1200 node tools/filmcheck/filmcheck.mjs > $O/mended-$F.txt 2>&1; echo "$k $F mended: $(grep -c 'NEW ' $O/mended-$F.txt) new; $(tail -n 1 $O/mended-$F.txt | cut -c1-150)"; grep 'NEW ' $O/mended-$F.txt | sed 's/  */ /g' | cut -c1-150 | head -${2:-14}; done
