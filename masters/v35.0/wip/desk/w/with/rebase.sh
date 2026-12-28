#!/bin/bash
# rebase.sh <chapter> ... : the known lists of a chapter as this tree makes it, both frames, laid in FARM_OUT; then the same check once more against them: 0 new
for k in "$@"; do for f in desk phone; do s=""; unset FRAME; [ $f = phone ] && { export FRAME=phone; s=-phone; }; B=tools/filmcheck/$k/baseline$s.json; n0=$(node -e "try{console.log(JSON.parse(require('fs').readFileSync('$B','utf8')).faults.length)}catch{console.log(0)}")
  PLAIN=1 PAGES=4 CH=$k timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $FARM_OUT/$k-$f-rebase.txt 2>&1; cp $B $FARM_OUT/$k-baseline$s.json; n1=$(node -e "console.log(JSON.parse(require('fs').readFileSync('$B','utf8')).faults.length)")
  PLAIN=1 PAGES=4 CH=$k timeout 900 node tools/filmcheck/filmcheck.mjs > $FARM_OUT/$k-$f-after.txt 2>&1; echo "$k $f: known $n0 -> $n1 · $(grep -h 'BASELINE\|refused\|NO LIST' $FARM_OUT/$k-$f-rebase.txt | tail -1 | cut -c1-110) · after: $(tail -1 $FARM_OUT/$k-$f-after.txt | cut -c1-90)"; done; done
