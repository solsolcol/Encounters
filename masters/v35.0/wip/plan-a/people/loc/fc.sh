#!/bin/bash
# fc.sh <chapter> <chapter file> <tag> : the tip's own motion check here, in plain Node, both screens, with my engine
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; P=$S/ag/plan-a/people; cd /home/user/Encounters
for fr in desk phone; do ( [ $fr = phone ] && export FRAME=phone; CH=$1 CHFILE=$2 PLAIN=1 PAGES=2 ENC_DIST=$P/loc/dist OUT=$P/loc/fc/$1-$3-$fr.json timeout 900 node tools/filmcheck/filmcheck.mjs > $P/loc/fc/$1-$3-$fr.txt 2>&1; echo "$1 $3 $fr done" ) & done; wait
