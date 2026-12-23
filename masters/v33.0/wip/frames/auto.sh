#!/bin/sh
export LABHOME=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad
for n in 1 2 3; do
  for i in $(seq 1 200); do m=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo); [ "$m" -gt 5200 ] && break; sleep 4; done
  echo "try $n mem $m $(date -u +%H:%M:%S)"
  timeout 420 sh aglab.sh frames frames PHONE=1 W=390 H=844 MINS=30 > ag/frames/lab.log 2>&1
  if grep -q "^open" lab/frames/log.txt; then echo "open $(date -u +%H:%M:%S)"; timeout 500 python3 ag/frames/run1.py; timeout 700 python3 ag/frames/run2.py; echo ran; break; fi
  tail -1 lab/frames/log.txt
done
echo AUTODONE
