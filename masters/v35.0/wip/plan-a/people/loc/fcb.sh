#!/bin/bash
# fcb.sh <chapter> <chapter file> <tag> [--rebase]: the motion check from my own copy of tools/ (its lists are mine to write), both screens, my engine
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; cd $P/loc
for fr in desk phone; do ( [ $fr = phone ] && export FRAME=phone; CH=$1 CHFILE=$2 PLAIN=1 PAGES=2 ENC_DIST=$P/loc/dist timeout 900 node tools/filmcheck/filmcheck.mjs $4 > $P/loc/fc/$1-$3-$fr.txt 2>&1; echo "$1 $3 $fr: $(tail -n 1 $P/loc/fc/$1-$3-$fr.txt | cut -c1-110)" ) & done; wait; echo ALL-DONE
