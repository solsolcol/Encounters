#!/bin/bash
# off.sh "<chapter> <mended file> <tag>" ... : the motion check itself (the tree's tables, its own words), in plain Node, both screens: today's faults written as known in MY copy of its lists, then the mended chapter held against them
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend; cd $P/nk; export LEAN=node PAGES=2 ENC_DIST=${ENC_DIST:-$(ls -d /home/user/e55-s2* | tail -1)}
for x in "$@"; do set -- $x; for F in phone desk; do export FRAME=$F CH=$1; B=tools/filmcheck/$1/baseline$([ $F = phone ] && echo -phone).json
  [ -f $B ] || nice -n 6 timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $P/off/$1-$F-today.txt 2>&1
  CHFILE=$2 OUT=$P/off/$1-$F-$3.json nice -n 6 timeout 900 node tools/filmcheck/filmcheck.mjs > $P/off/$1-$F-$3.txt 2>&1; echo "$1 $F $3 $(grep -c 'NEW ' $P/off/$1-$F-$3.txt) new; $(tail -n 1 $P/off/$1-$F-$3.txt | cut -c1-140)" >> $P/off/done.txt; done; done; echo "END $*" >> $P/off/done.txt
