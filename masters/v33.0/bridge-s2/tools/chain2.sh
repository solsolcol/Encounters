#!/bin/sh
# chain2.sh <keys...>: each chapter's pictures in its own turn on the machine's browser slots; two of these may run, each chapter is claimed once
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; B=$S/ag/bridge; cd /home/user/Encounters
for k in "$@"; do [ -f $B/HOLD ] && { echo "HELD before $k" >> $B/chain.log; break; }; mkdir $B/claims/$k.d 2>/dev/null || continue; [ -f $B/claims/$k ] && continue
  KEY=$k ENC_DIST=/home/user/e55-s168b CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=$B/shots LIMIT=420 timeout 1500 sh tools/bslot.sh node $B/shots.mjs > $B/shot-$k.log 2>&1
  [ -f $B/shots/$k-f7.png ] || { sleep 5; KEY=$k ENC_DIST=/home/user/e55-s168b CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=$B/shots LIMIT=420 timeout 1500 sh tools/bslot.sh node $B/shots.mjs > $B/shot-$k.log 2>&1; }
  echo "$k $(tail -1 $B/shot-$k.log | cut -c1-80) $(date -u +%H:%M:%S)" >> $B/chain.log; done
echo CHAIN2_DONE >> $B/chain.log
