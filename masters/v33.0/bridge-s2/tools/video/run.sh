#!/bin/sh
# run.sh [DRY=1 ...]: the recorder, on two cores, low priority, in one of the machine's lab turns, one window at a time
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; B=$S/ag/bridge; V=$B/vid; cd /home/user/Encounters
NEWK="$(python3 $S/newkeys.py /home/user/e55-s170d);w55season=$B/season.webp"
while :; do for k in 1 2; do exec 9>"/tmp/encounters-lab-slot-$k.lock"; if flock -n 9; then exec env "$@" OUT=$V CHFILE=$V/ch.js ENC_DIST=/home/user/e55-s170d NEW="$NEWK" CHROMIUM_PATH=/opt/pw-browsers/chromium taskset -c 2,3 nice -n 5 node $V/rec.mjs; fi; done; sleep 3; done
