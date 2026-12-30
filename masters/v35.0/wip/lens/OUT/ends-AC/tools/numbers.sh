#!/bin/bash
# numbers.sh: both endings' numbers and everybody's places, one browser, one after another
S=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; cd $S/ac; export CHROMIUM_PATH=/opt/pw-browsers/chromium
for F in ${1:-A C}; do CHFILE=src/chapters/e5/e5c4.js ENC_DIST=$PWD/dist timeout 700 sh tools/bslot.sh node tools/films/plan.mjs e5c4 end$F end$F > ../ac-d/plan$F.new 2>&1; mv ../ac-d/plan$F.new ../ac-d/plan$F.txt; date -u +"$F %H:%M:%S"; done
CH=e5c4 FRAME=phone CHFILE=src/chapters/e5/e5c4.js ENC_DIST=$PWD/dist timeout 700 sh tools/bslot.sh node tools/filmcheck/ask.mjs $S/w/ac-whereAC.js > ../ac-d/whereAC.new 2>/dev/null; mv ../ac-d/whereAC.new ../ac-d/whereAC.out; date -u +"where %H:%M:%S"
