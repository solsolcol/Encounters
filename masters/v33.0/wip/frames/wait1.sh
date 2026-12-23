#!/bin/sh
export LABHOME=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames
for i in $(seq 1 400); do grep -q "^open" /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/lab/frames/log.txt 2>/dev/null && break; grep -q "^EXIT" /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/lab/frames/log.txt 2>/dev/null && { (cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; nohup sh aglab.sh frames frames PHONE=1 W=390 H=844 MINS=60 > /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames/lab.log 2>&1 &); sleep 30; }; sleep 4; done
echo "open $(date -u +%H:%M:%S)"
timeout 500 python3 cuts.py O K KB M MB > cuts-1.txt 2>&1
timeout 1500 python3 set1.py > set1.log 2>&1
echo "first sitting done $(date -u +%H:%M:%S)"
