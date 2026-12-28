#!/bin/bash
# go12.sh : build 212 with title.diff (n12) and with the title's work on top of it (h12); then the title's work's own paths and memory on h12, beside n12
source /root/env.sh; H=/root/h-load; O=$H/out/p12; mkdir -p $O; cd $H; T=fdf27853c38fc80ca9a3a46dea979cdd514729d0
if [ ! -d h12/dist ]; then
bash kit/mk.sh n12 $T bare PATCH n12.diff > n12.mk.txt 2>&1; bash kit/mk.sh h12 $T bare PATCH h12.diff > h12.mk.txt 2>&1; grep -h "BUILD_EXIT\|NOT LAID\|NO SUCH" n12.mk.txt h12.mk.txt | tee $O/built.txt; fi
for t in n12 h12; do for f in kit/new/tools/probes/startwait.mjs kit/otherpaths.mjs kit/cardprogs.mjs kit/soundwake.mjs; do cp $f $t/tools/probes/; done; cp t9/tools/gpu/hsame2.mjs $t/tools/gpu/hsame2.mjs; done
python3 - <<'P'
for t in ('n12','h12'):
    p='/root/h-load/%s/tools/gpu/hsame2.mjs'%t; s=open(p).read(); a="if (process.env.TWAIT) await p.waitForTimeout(+process.env.TWAIT); "; assert s.count(a)==1
    s=s.replace(a,"if (process.env.TWAIT === 'done') await p.waitForFunction(() => !window.__enc.warm || window.__enc.warm().done, null, { timeout: 600000, polling: 100 }); else if (process.env.TWAIT) await p.waitForTimeout(+process.env.TWAIT); "); open(p,'w').write(s)
print('the picture tool knows done')
P
touch $O/ready
op() { local t=$1 m=$2 c=$3; (cd $H/$t; MODE=$m CH=$c PLAY=1 ENC_DIST=$H/$t/dist OUT=$O/$t-$m-$c timeout 1700 node tools/probes/otherpaths.mjs > $O/$t-$m-$c.log 2>&1); }; export -f op; export H O
printf '%s\n' "h12 done e5c5" "h12 losttitle e5c5" "h12 lostdone e5c5" "h12 lostcurtain e5c5" "h12 noworker e5c5" "h12 dimall e5c5" "h12 done ch1" "h12 lostdone ch1" "h12 noworker ch1" "h12 dimall ch1" "h12 done e3c5" "h12 done e4c3" "n12 plain e5c5" "n12 plain ch1" "n12 plain e3c5" "n12 plain e4c3" | xargs -P 3 -L 1 bash -c 'op "$@"' _
(cd h12; WAIT=done ENC_DIST=$H/h12/dist OUT=$O/stall timeout 1700 node tools/probes/e5c5stall.mjs > $O/stall-done.log 2>&1)
echo DONE > $O/told
