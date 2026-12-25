#!/bin/bash
# step3.sh <chapter> ... : today's faults written down, then my file's, both screens, in plain Node, in my own copy of the check
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend; cd $P/n3; export PLAIN=1 PAGES=3 ENC_DIST=$(ls -d /home/user/e55-s2* | tail -1); mkdir -p $P/s3
for k in "$@"; do export CH=$k; L=tools/filmcheck/$k; for F in phone desk; do S=$([ $F = phone ] && echo -phone); [ -f $L/baseline$S.json ] || { FRAME=$F nice -n 5 timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $P/s3/$k-$F-today.txt 2>&1; }
  FRAME=$F CHFILE=$P/final/$k.js OUT=$P/s3/$k-$F.json nice -n 5 timeout 900 node tools/filmcheck/filmcheck.mjs > $P/s3/$k-$F.txt 2>&1; echo "$(date -u +%H:%M:%S) $k $F: $(grep -c 'NEW ' $P/s3/$k-$F.txt) new · $(tail -n 1 $P/s3/$k-$F.txt | cut -c1-140)"; grep 'NEW ' $P/s3/$k-$F.txt | sed 's/  */ /g' | cut -c1-190; done; done; echo ALLDONE
