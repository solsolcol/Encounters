#!/bin/bash
# go10.sh : the second machine: build 210 as it is (t10) and with everything (h10); then what the title's work leaves for the card, the stutter's probe after it, and the world's print against today's
source /root/env.sh; H=/root/h-load; O=$H/out; cd $H; T=124f3f4698b2c724fce41654c2c4b8d20467a539
bash kit/mk.sh t10 $T bare > t10.mk.txt 2>&1 & bash kit/mk.sh h10 $T bare PATCH all10.diff > h10.mk.txt 2>&1 & wait
grep -h "BUILD_EXIT\|NOT LAID\|NO SUCH" t10.mk.txt h10.mk.txt
for t in t10 h10; do cp kit/new/tools/probes/startwait.mjs kit/otherpaths.mjs kit/cardprogs.mjs $t/tools/probes/; for f in e5c5stall worldprint; do sed -i 's/chromium.launch(LAUNCH)/chromium.launch({ ...LAUNCH, timeout: 1700000 })/' $t/tools/probes/$f.mjs; done; done; echo made
(cd h10; ENC_DIST=$H/h10/dist timeout 2600 node tools/probes/cardprogs.mjs > $H/cardprogs10.txt 2>&1) &
(cd h10; WAIT=done PHONE=1 ENC_DIST=$H/h10/dist OUT=$O/stall-10 timeout 2600 node tools/probes/e5c5stall.mjs > $O/stall-10.log 2>&1) & wait
(cd h10; TITLE=done LATER=1500 CH=e5c5 ENC_DIST=$H/h10/dist OUT=$O/wz-h10.json timeout 2600 node tools/probes/worldprint.mjs > $O/wz-h10.txt 2>&1) & (cd t10; LATER=1500 CH=e5c5 ENC_DIST=$H/t10/dist OUT=$O/wz-t10.json timeout 2600 node tools/probes/worldprint.mjs > $O/wz-t10.txt 2>&1) & wait
(cd h10; A=$O/wz-t10.json B=$O/wz-h10.json node tools/probes/worldprint.mjs) > $O/wzc10.txt 2>&1; echo ALL DONE
