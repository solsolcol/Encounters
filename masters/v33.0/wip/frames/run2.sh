#!/bin/sh
export LABHOME=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames
for i in $(seq 1 500); do grep -q "^open" /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/lab/frames/log.txt 2>/dev/null && break; sleep 3; done; echo "open $(date -u +%H:%M:%S)"
OUTDIR=ph timeout 2400 python3 -u set10.py > set10.log 2>&1; echo "phone done $(date -u +%H:%M:%S)"
DESK=1 OUTDIR=de timeout 1500 python3 -u set10.py > set10d.log 2>&1; echo "desktop done $(date -u +%H:%M:%S)"
