#!/bin/sh
export LABHOME=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames
for i in $(seq 1 700); do grep -q "^open" /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/lab/frames/log.txt 2>/dev/null && ! grep -q "^EXIT" /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/lab/frames/log.txt && break; sleep 3; done; echo "open $(date -u +%H:%M:%S)"
timeout 1200 python3 -u shots.py > shots.log 2>&1; echo "shots listed $(date -u +%H:%M:%S)"
OUTDIR=ph2 timeout 2400 python3 -u set11.py > set11.log 2>&1; echo "phone done $(date -u +%H:%M:%S)"
DESK=1 OUTDIR=de2 timeout 1500 python3 -u set11.py > set11d.log 2>&1; echo "desktop done $(date -u +%H:%M:%S)"
OUTDIR=va timeout 1500 python3 -u set12.py > set12.log 2>&1; echo "variants done $(date -u +%H:%M:%S)"
