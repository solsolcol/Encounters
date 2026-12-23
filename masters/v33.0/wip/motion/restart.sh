#!/bin/sh
# restart.sh: my light page opened again on my chapter as assembled now
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; M=$S/ag/motion; cd /home/user/Encounters
pkill -9 -f "ag/motion/tools/filmcheck/mlab.mjs"; sleep 2; rm -f $M/mlab/in/* $M/mlab/out/* $M/mlab/log.txt
ENC_PARTS=$M/parts timeout 200 python3 -I masters/v33.0/assemble.py --out $M/e5c5.js 2>&1 | tail -1 | cut -c60-240; node --check $M/e5c5.js || exit 1
(CHFILE=$M/e5c5.js LAB=$M/mlab ENC_DIST=$M/dist CHROMIUM_PATH=/opt/pw-browsers/chromium nohup node $M/tools/filmcheck/mlab.mjs > $M/mlab/log.txt 2>&1 &)
for i in $(seq 1 150); do grep -q "open$\|rror" $M/mlab/log.txt 2>/dev/null && break; sleep 2; done; tail -2 $M/mlab/log.txt | cut -c1-300
