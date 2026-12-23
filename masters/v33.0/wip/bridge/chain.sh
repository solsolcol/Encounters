#!/bin/sh
# chain.sh <keys...>: each chapter's pictures in its own turn on the machine's browser slots
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; B=$S/ag/bridge; cd /home/user/Encounters
for k in "$@"; do [ -f $B/shots/$k-f6.png ] && continue
  KEY=$k ENC_DIST=/home/user/e55-s167a CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=$B/shots LIMIT=480 timeout 2400 sh tools/bslot.sh node $B/shots.mjs > $B/shot-$k.log 2>&1; echo "$k $(tail -1 $B/shot-$k.log | cut -c1-80) $(date -u +%H:%M:%S)" >> $B/chain.log; done
echo CHAIN_DONE >> $B/chain.log
