#!/bin/bash
# two.sh : the glass's last two pictures, here: ending C on a phone (mine) and on a desktop (today's), one after another
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend; cd $P/hx; export ENC_DIST=/home/user/e55-s234a CHROMIUM_PATH=/opt/pw-browsers/chromium BLIND=1 OUTW=0 LAB=$P/hx/hc.json
TAG=n3 CHFILE=$P/final/e5c1.js timeout 1200 sh /home/user/Encounters/tools/bslot.sh node farm-with/lab3.mjs $P/hx/out e5c1:- > $P/hx/two1.log 2>&1
TAG=head DESK=1 timeout 1200 sh /home/user/Encounters/tools/bslot.sh node farm-with/lab3.mjs $P/hx/out e5c1:- > $P/hx/two2.log 2>&1; echo DONE >> $P/hx/two2.log
