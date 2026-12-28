#!/bin/bash
# loc.sh : the phone's moments taken with the browser of this machine (one place of bslot at a time): the walks a third of a second apart, the stands 1.2 s apart
P=$(cd "$(dirname "$0")/.." && pwd); cd $P/shoot; export BLIND=1 OUTW=0 SHOT=3 DPR=2 CHROMIUM_PATH=/opt/pw-browsers/chromium
sh /home/user/Encounters/tools/bslot.sh env ENC_DIST=$P/distw STILL=1.2 node farm-with/filmpart.mjs loc/new "e5c3:lift=1.2-9.8#6" "e5c3:endA=2.4-11.0#7" "e2c5:endA=18-26.6#8" > loc/new.log 2>&1
sh /home/user/Encounters/tools/bslot.sh env ENC_DIST=$P/distq STILL=1.2 node farm-with/filmpart.mjs loc/old "e5c3:lift=1.2-9.8#6" "e5c3:endA=2.4-11.0#7" "e2c5:endA=18-26.6#8" > loc/old.log 2>&1
sh /home/user/Encounters/tools/bslot.sh env ENC_DIST=$P/distw STILL=0.3333333 node farm-with/filmpart.mjs loc/new "e2c5:endA=44.2-45.88#1" "e2c5:endA=46.7-48.38#2" "e2c5:endB=32.2-33.88#3" "e2c5:endD=29.0-30.68#4" > loc/new2.log 2>&1
echo LOC-DONE
