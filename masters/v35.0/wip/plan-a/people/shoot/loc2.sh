#!/bin/bash
# loc2.sh : the lift with its doors open, as it is and with `rock`, here
P=$(cd "$(dirname "$0")/.." && pwd); cd $P/shoot; export BLIND=1 OUTW=0 SHOT=3 DPR=2 CHROMIUM_PATH=/opt/pw-browsers/chromium STILL=1.0
sh /home/user/Encounters/tools/bslot.sh env ENC_DIST=$P/distw node farm-with/filmpart.mjs loc/new "e5c3:lift=10-18.9#9" > loc/new3.log 2>&1
sh /home/user/Encounters/tools/bslot.sh env ENC_DIST=$P/distq node farm-with/filmpart.mjs loc/old "e5c3:lift=10-18.9#9" > loc/old3.log 2>&1
echo LOC2-DONE
