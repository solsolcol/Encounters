#!/bin/bash
# go13b.sh : build 216 as it is (n13) and with the title's work (h13); then the title's work's rare paths and its memory, and the stall, on h13
source /root/env.sh; H=/root/h-load; O=$H/out/p13; mkdir -p $O; cd $H; T=ebc8a20f348977c441325aa2ef510b268d4ddbc0
if [ ! -d h13/dist ]; then
(cd /root/enc && git cat-file -e $T 2>/dev/null || git fetch -q origin claude/vigilant-maxwell-frsy11)
bash kit/mk.sh n13 $T bare > n13.mk.txt 2>&1; bash kit/mk.sh h13 $T bare PATCH h13.diff > h13.mk.txt 2>&1; grep -h "BUILD_EXIT\|NOT LAID\|NO SUCH" n13.mk.txt h13.mk.txt | tee $O/built.txt; fi
for t in n13 h13; do for f in kit/new/tools/probes/startwait.mjs kit/otherpaths.mjs kit/cardprogs.mjs kit/soundwake.mjs; do cp $f $t/tools/probes/; done; cp h12/tools/gpu/hsame2.mjs $t/tools/gpu/hsame2.mjs; done
touch $O/ready
op() { local t=$1 m=$2 c=$3 l=$4; (cd $H/$t; LOSTWAIT=$l MODE=$m CH=$c PLAY=1 ENC_DIST=$H/$t/dist OUT=$O/$t-$m-$c-$l timeout 1700 node tools/probes/otherpaths.mjs > $O/$t-$m-$c-$l.log 2>&1); }; export -f op; export H O
printf '%s\n' "h13 lostdone e5c5 6000" "h13 lostdone e5c5 100" "h13 lostdone e5c5 60000" "h13 lostdone ch1 6000" "h13 lostdone e3c5 6000" "h13 losttitle e5c5 0" "h13 lostcurtain e5c5 0" "h13 done e5c5 0" | xargs -P 3 -L 1 bash -c 'op "$@"' _
(cd h13; WAIT=done ENC_DIST=$H/h13/dist OUT=$O/stall timeout 1700 node tools/probes/e5c5stall.mjs > $O/stall-done.log 2>&1)
echo DONE > $O/told
