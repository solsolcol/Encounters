#!/bin/sh
# open.sh [lab args]: my lab, tried until it stands (the machine's memory is shared by many browsers; the biggest is killed when it runs out)
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd $S; export LABHOME=$S
for k in 1 2 3 4 5 6; do
  for i in $(seq 1 100); do n=$(pgrep -fc "type=gpu-process"); m=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo); [ "$n" -le 3 ] && [ "$m" -gt 5200 ] && break; sleep 3; done
  sh aglab.sh rows rows W=1280 H=720 MINS=60 "$@" > ag/rows/open.log 2>&1; grep -q "^open" lab/rows/log.txt 2>/dev/null && ! grep -q "^EXIT" lab/rows/log.txt && { echo "open after try $k"; exit 0; }
  sleep 5
done
echo "did not open"; tail -3 lab/rows/log.txt
