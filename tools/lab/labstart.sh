#!/bin/sh
# labstart.sh <name> [PHONE=1 ...]  start a lab in the background on the last build's snapshot with the chapter as assembled now, new assets served beside it
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; n=$1; shift; L=$S/lab/$n; mkdir -p $L/in $L/out $L/pic; rm -f $L/in/* $L/out/*; python3 $S/labhook.py $L/ch.js; cd /home/user/Encounters
D=${ENC_DIST:-/home/user/e55-s154a}; NEWK=$(python3 $S/newkeys.py $D)
(env NEW="$NEWK" "$@" CHROMIUM_PATH=/opt/pw-browsers/chromium ENC_DIST=$D CHFILE=$L/ch.js LAB=$L nohup sh tools/bslot.sh node tools/probes/lab.mjs > $L/log.txt 2>&1; echo EXIT $? >> $L/log.txt) > /dev/null 2>&1 &
echo started $n
