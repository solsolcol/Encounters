#!/bin/sh
# carry.sh <file> ... : text files of mine to /root/heads/in on the machine
cd /home/user/Encounters; W=; C=; for f in "$@"; do W="$W,$f"; C="$C farm-with/$(basename $f)"; done
timeout 200 python3 -I tools/farm/farm.py ask "carry" "mkdir -p /root/heads/in && cp $C /root/heads/in/ && ls -la /root/heads/in | tail -3" --with ${W#,} --light --by HEADS --on card1 --twice 2>&1 | head -1 | cut -c1-160
