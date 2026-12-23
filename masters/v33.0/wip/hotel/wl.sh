#!/bin/sh
# wait until the machine has room for one more whole game (5.4 GB free twice running), then open my lab; three tries
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd $S
for t in 1 2 3; do n=0; for i in $(seq 1 240); do m=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo); [ "$m" -gt 5400 ] && n=$((n+1)) || n=0; [ $n -ge 2 ] && break; sleep 4; done
  rm -f lab/hotel/log.txt; echo "try $t at $(date -u +%H:%M:%S) with $m MB"; sh ag/hotel/hlab.sh hotel hotel W=1280 H=720 MINS=40; grep -q "^open" lab/hotel/log.txt && break; done; echo WL_DONE
