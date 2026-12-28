#!/bin/bash
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/final; cd $F/t || exit 1; k=$1; mkdir -p tools/filmcheck/$k
[ "$2" = phone ] && export FRAME=phone; ENC_DIST=$F/site PLAIN=1 PAGES=2 CH=$k nice -n 10 timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $F/log/$k-$2.txt 2>&1; echo "EXIT $?" >> $F/log/$k-$2.txt
