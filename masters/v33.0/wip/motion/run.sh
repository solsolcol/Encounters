#!/bin/sh
# run.sh <out> [film ...]: my copy of the parts assembled, laid over the snapshot's own chapter file, and the motion check (my private copy) run on the films named
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; M=$S/ag/motion; O=$1; shift; cd /home/user/Encounters
ENC_PARTS=$M/parts python3 -I masters/v33.0/assemble.py --out $M/e5c5.js 2>&1 | tail -1 | cut -c1-200; node --check $M/e5c5.js || exit 1
f=$(ls $M/dist/assets | grep "^e5c5\.[0-9a-f]*\.js$"); rm -f $M/dist/assets/$f; cp $M/e5c5.js $M/dist/assets/$f
ENC_DIST=$M/dist CHROMIUM_PATH=/opt/pw-browsers/chromium timeout 1700 sh tools/bslot.sh node $M/tools/filmcheck/filmcheck.mjs "$@" > $M/$O.txt 2>&1; echo "RUN_EXIT $?" >> $M/$O.txt
