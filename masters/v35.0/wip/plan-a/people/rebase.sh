#!/bin/bash
# rebase.sh <chapter> <file>: that chapter's known lists written again from the file as it will be, both screens, on the engine being tried (loc/dist2); left in loc/tools/filmcheck/<chapter>/
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; cd $P/loc; for s in phone desk; do ( [ $s = phone ] && export FRAME=phone; CH=$1 CHFILE=$2 PLAIN=1 PAGES=2 ENC_DIST=$P/loc/dist2 timeout 600 node tools/filmcheck/filmcheck.mjs --rebase > $P/loc/fc/$1-rebase-$s.txt 2>&1; echo "$1 rebase $s $(tail -n 1 $P/loc/fc/$1-rebase-$s.txt | cut -c1-100)" ); done
