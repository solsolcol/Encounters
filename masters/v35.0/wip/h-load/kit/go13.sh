#!/bin/bash
H=/root/h-load; rm -f /root/jobs/09-hl-a6.sh; for t in p197 p200 h11 h12; do rm -rf "/root/h-load/$t"; done
bash $H/kit/mk.sh p201 7d0dbb97 plain > $H/p201.mk.txt 2>&1 & bash $H/kit/mk.sh h13 7d0dbb97 bare PATCH hand2.diff,hand3.diff,hand4.diff,hand5.diff > $H/h13.mk.txt 2>&1 & wait; bash $H/kit/mk.sh h14 7d0dbb97 bare PATCH hand2.diff,hand3.diff,hand4.diff,hand5.diff,hand6.diff > $H/h14.mk.txt 2>&1
grep -q "BUILD_EXIT 0" $H/h13.mk.txt && grep -q "BUILD_EXIT 0" $H/h14.mk.txt && grep -q "BUILD_EXIT 0" $H/p201.mk.txt && { for t in p201 h13 h14; do mkdir -p $H/$t/tools/probes; cp $H/kit/new/tools/probes/*.mjs $H/$t/tools/probes/; done; bash $H/kit/jobs11.sh > $H/jobs13.txt 2>&1; }
