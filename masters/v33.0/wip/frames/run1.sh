#!/bin/sh
export LABHOME=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames
timeout 400 python3 cuts.py O K KB M MB > cuts-1.txt 2>&1
timeout 1500 python3 set1.py > set1.log 2>&1
echo "first sitting done $(date -u +%H:%M:%S)"
