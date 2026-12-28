#!/bin/bash
# dist.sh: w/try.diff built on the card by the farm (its own folder there), its dist put where my standing pages read it (/root/dir3/enc/dist); then a {"reload":true} opens it
S=/tmp/claude-0/s/917798009212/scratchpad; cd /home/user/Encounters; date -u +%H:%M:%S
timeout 900 python3 -I tools/farm/farm.py ask "dir3 dist" "rm -rf /root/dir3/dist-new && cp -r dist /root/dir3/dist-new && rm -rf /root/dir3/enc/dist && mv /root/dir3/dist-new /root/dir3/enc/dist && ls /root/dir3/enc/dist/assets | grep '^e5c3' && date -u +%H:%M:%S" --patch $S/ag/dir3/w/try.diff --by DIR3 --on card2 --twice --mins 12
