#!/bin/bash
H=/root/h-load; bash $H/kit/mk.sh b204 5c0cc7afcc6693e85a0d9734cc3413b369e4f9a5 bare PATCH one-deskb.diff > $H/b204.mk.txt 2>&1 & bash $H/kit/mk.sh h2b 5c0cc7afcc6693e85a0d9734cc3413b369e4f9a5 bare PATCH one-deskb.diff,hand2b.diff > $H/h2b.mk.txt 2>&1 & wait
grep -q "BUILD_EXIT 0" $H/b204.mk.txt && grep -q "BUILD_EXIT 0" $H/h2b.mk.txt || exit 1
for t in b204 h2b; do mkdir -p $H/$t/tools/probes; cp $H/kit/new/tools/probes/* $H/$t/tools/probes/; done
cat > /root/jobs/.02-hl-k1.sh <<'F'
#!/bin/bash
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; pt() { (cd $H/$1; CH=$2 ENC_DIST=$H/$1/dist OUT=$O/pt-$1-$2.json timeout 330 node tools/probes/progtext.mjs > $O/pt-$1-$2.txt 2>&1); }
for c in e5c5 e4c2 e2c4 ch1 e5c4; do pt b204 $c & pt h2b $c & wait; python3 -I $H/kit/new/tools/probes/progcmp.py $O/pt-b204-$c.json $O/pt-h2b-$c.json > $O/ptc-$c.txt 2>&1; done
F
cat > /root/jobs/.02-hl-k2.sh <<'F'
#!/bin/bash
source /root/enc/tools/gpu/env.sh; H=/root/h-load; O=$H/out; wp() { (cd $H/$1; LATER=1500 CH=$2 ENC_DIST=$H/$1/dist OUT=$O/wy-$1-$2.json timeout 330 node tools/probes/worldprint.mjs > $O/wy-$1-$2.txt 2>&1); }
for c in e5c5 e4c2 e5c4; do wp b204 $c & wp h2b $c & wait; (cd $H/h2b; A=$O/wy-b204-$c.json B=$O/wy-h2b-$c.json node tools/probes/worldprint.mjs) > $O/wyc-$c.txt 2>&1; done
(cd $H/h2b; PHONE=1 ENC_DIST=$H/h2b/dist OUT=$O/stall-h2b timeout 500 node tools/probes/e5c5stall.mjs > $O/stall-h2b.log 2>&1)
F
mv /root/jobs/.02-hl-k1.sh /root/jobs/02-hl-k1.sh; mv /root/jobs/.02-hl-k2.sh /root/jobs/02-hl-k2.sh; echo queued
