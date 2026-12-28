#!/bin/bash
# prove.sh <chapter> <desk|phone> : the motion check of one chapter and screen in a browser, in a browser again, then with no browser (LEAN=node), on the same machine; how long each took, and how far each two answers are the same, fault by fault
export CH=$1; [ "$2" = phone ] && export FRAME=phone; D=${FARM_OUT:-/tmp}; T=$SECONDS
QUICK=1 PAGES=3 OUT=$D/b.json node tools/filmcheck/filmcheck.mjs > $D/b.txt 2>&1; A=$((SECONDS-T)); T=$SECONDS
LEAN=node PAGES=3 OUT=$D/n.json node tools/filmcheck/filmcheck.mjs > $D/n.txt 2>&1; B=$((SECONDS-T)); T=$SECONDS
QUICK=1 PAGES=3 OUT=$D/b2.json node tools/filmcheck/filmcheck.mjs > $D/b2.txt 2>&1
echo "$CH $2: a browser $A s, in Node $B s"; grep -h "PASSED\|said \|NOT FINISH\|PAGEERROR\|words of\|shade of" $D/b.txt | cut -c1-200 | sed 's/^/  browser /'; grep -h "PASSED\|said \|NOT FINISH\|PAGEERROR\|words of\|shade of\|rror" $D/n.txt | cut -c1-200 | sed 's/^/  node    /'
echo "A BROWSER AGAINST ITSELF:"; node farm-with/same.mjs $D/b.json $D/b2.json; echo "A BROWSER AGAINST NODE:"; node farm-with/same.mjs $D/b.json $D/n.json
