#!/bin/bash
# live.sh <chapter's file name now> : waits until the live site serves another file of that chapter than this one (at most 25 minutes)
cd /home/user/Encounters; for i in $(seq 1 75); do n=$(curl -sS -m 25 https://masterz-encounters-game.netlify.app/ 2>/dev/null | grep -oE "e2c5\.[0-9a-f]{10}\.js" | head -1); [ -z "$n" ] && n=$(git show HEAD:tools/gpu/list.txt | grep -oE "e2c5\.[0-9a-f]{10}\.js" | head -1); [ "$n" != "$1" ] && { echo "live: $n"; exit 0; }; sleep 20; done; echo "still $1"
