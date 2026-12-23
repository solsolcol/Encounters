#!/bin/sh
# restartm.sh: my light page opened on the MERGED chapter (my changes on the main tree's parts as they are now), its new files served beside the snapshot's
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; M=$S/ag/motion; cd /home/user/Encounters
pkill -9 -f "ag/motion/tools/filmcheck/mlab.mjs"; sleep 2; rm -f $M/mlab/in/* $M/mlab/out/* $M/mlab/log.txt
NEWK=$(python3 $S/newkeys.py $M/dist)
(NEW="$NEWK" CHFILE=$M/merged/e5c5/e5c5.js LAB=$M/mlab ENC_DIST=$M/dist CHROMIUM_PATH=/opt/pw-browsers/chromium nohup node $M/tools/filmcheck/mlab.mjs > $M/mlab/log.txt 2>&1 &)
for i in $(seq 1 200); do grep -q "open$\|Error:\|TimeoutError" $M/mlab/log.txt 2>/dev/null && break; sleep 2; done; grep -v "NEW " $M/mlab/log.txt | tail -2 | cut -c1-300
