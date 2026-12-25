#!/bin/bash
# fl.sh <chapter> <file> <name> · the private motion check (with the reading of flashes) on one chapter file, in plain Node
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; P=$S/ag/plan-c/seen; cd $P/q || exit 1
CH=$1 PLAIN=1 PAGES=2 ENC_DIST=$S/ag/plan-c/final/site OUT=$P/fl/$3.json CHFILE=$2 timeout 600 node tools/filmcheck/filmcheck.mjs > $P/fl/$3.txt 2>&1; echo "== $3 exit $?"; grep "flash" $P/fl/$3.txt | cut -c1-230 | head -20; tail -n 2 $P/fl/$3.txt | cut -c1-200
