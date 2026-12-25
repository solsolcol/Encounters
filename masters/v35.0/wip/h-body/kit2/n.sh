#!/bin/bash
source /root/env.sh; cd /root/h-body; rm -rf new; cp -al /root/enc new; cd new; rm -rf dist dist.refused .git/index.lock; for i in $(seq 1 30); do curl -sSf -o ../p.diff https://raw.githubusercontent.com/solsolcol/Encounters/claude/vigilant-maxwell-frsy11/tools/farm/ask/25044111-HBODY.patch 2>/dev/null && break; sleep 2; done; git apply --binary ../p.diff && echo laid; sha1sum assets/p55zav.glb | cut -c1-12
ENC_DISTLINK=1 npm run build > ../build.txt 2>&1; echo "BUILD_EXIT $?"; [ -d dist.refused ] && { grep -n "REFUS\|NOT WHAT" ../build.txt | head -3 | cut -c1-200; mv dist.refused dist; }
cd /root/h-body; M="open=72.5 endD=129.3 endB=52"; DISTAT=/root/dist WHO="" bash shoot2.sh old - $M; DISTAT=/root/h-body/new/dist WHO="zavier" VIEW=1.0,30 bash shoot2.sh new - $M; echo ALL
