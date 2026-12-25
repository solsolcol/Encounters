#!/bin/bash
# go26.sh : today's title (a save in the finale, the chapter 1 title, and the first visit), what it holds
source /root/env.sh; H=/root/h-load; O=$H/out/s25; mkdir -p $O; cd $H/t18; cp $H/kit/titlestands.mjs .; export ENC_DIST=dist BASE=$H/base.json
SAVE=room:n,b MINS=2 SLOW=1 WORK=0 timeout 1500 node titlestands.mjs > $O/t18-stands.txt 2>&1; echo "EXIT $?" >> $O/t18-stands.txt
