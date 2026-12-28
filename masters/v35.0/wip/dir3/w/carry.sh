#!/bin/bash
# carry.sh <board args>: my parts to the card by the farm, built there, the storyboard drawn; what it says comes back as words
S=/tmp/claude-0/s/917798009212/scratchpad; cd /home/user/Encounters; date -u +%H:%M:%S; timeout ${MAX:-900} python3 -I tools/farm/farm.py ask "dir3 $1" "mkdir -p /root/dir3/in && cp farm-with/dir3parts.txt /root/dir3/in/ && ls -la /root/dir3/in/dir3parts.txt" --with $S/ag/dir3/w/dir3parts.txt --light --by DIR3 --on card1 --twice 2>&1 | tail -n 4 | cut -c1-300; date -u +%H:%M:%S
