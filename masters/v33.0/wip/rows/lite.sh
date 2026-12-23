#!/bin/sh
# lite.sh [PHONE=1 W= H=] : my light lab (no people, no props), assembled from my parts
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd $S; export LABHOME=$S; N=${LABN:-rows}; L=$S/lab/$N; mkdir -p $L/in $L/out $L/pic
touch $L/in/stop; sleep 1; for i in 1 2 3 4 5 6; do pgrep -f "lablite.mjs $N" > /dev/null || break; sleep 1; done; rm -f $L/in/* $L/out/* $L/log.txt
ENC_PARTS=${PARTS:-$S/ag/rows/parts} python3 -I /home/user/Encounters/masters/v33.0/assemble.py --out $S/ag/rows/$N.js 2>&1 | tail -1 | cut -c60-170; node --check $S/ag/rows/$N.js || exit 1
ENC_CHSRC=$S/ag/rows/$N.js python3 labhook.py $L/ch.js || exit 1; D=/home/user/e55-s167a; NEWK=$(python3 newkeys.py $D); cd /home/user/Encounters
(env NEW="$NEWK" W=1280 H=720 MINS=60 "$@" CHROMIUM_PATH=/opt/pw-browsers/chromium ENC_DIST=$D CHFILE=$L/ch.js LAB=$L nohup node $S/ag/rows/lablite.mjs $N > $L/log.txt 2>&1; echo EXIT $? >> $L/log.txt) > /dev/null 2>&1 &
for i in $(seq 1 150); do grep -q "^open\|^EXIT" $L/log.txt 2>/dev/null && break; sleep 3; done; grep "^open\|^EXIT\|PAGEERROR" $L/log.txt | head -5 | cut -c1-500
