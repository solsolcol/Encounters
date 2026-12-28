#!/bin/bash
# walkhere.sh · every film of the ten walked here in plain Node, one at a time and politely, with the camera's layer (the card's Node is too old for it)
C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; cd /home/user/Encounters
for k in ${*:-e2c5 ch3 ch5 e2c2 ch2 ch4 e2c3 e2c1 e2c4 ch1}; do case $k in ch*) f=$C/p/src/chapters/$k.js;; *) f=$C/p/src/chapters/e2/$k.js;; esac
 for v in "390 844 phone" "1280 720 desk"; do set -- $v; CHFILE=$f ENC_DIST=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/final/site BONES=0 VW=$1 VH=$2 nice -n 12 timeout 900 node tools/lens/walk.mjs $k $C/wk/$k-$3.json > $C/wk/$k-$3.txt 2>&1; { echo "WALK $k $3 exit $?"; tail -n 2 $C/wk/$k-$3.txt | cut -c1-200; python3 -I tools/lens/jolts.py $C/wk/$k-$3.json; python3 -I tools/lens/eyes.py $C/wk/$k-$3.json; } > $C/wk/$k-$3.read 2>&1; rm -f $C/wk/$k-$3.json; done; done; echo ALL > $C/wk/done
