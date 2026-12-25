#!/bin/bash
# go9b.sh : the second machine: three trees on build 209's own commit (as it is, with title.diff, with everything), then the pairs, one pair at a time, taking turns
H=/root/h-load; cd $H; T=ee3b3d199f274a500169c5134aa6ab50dfb1dd3e
bash kit/mk.sh t9 $T bare > t9.mk.txt 2>&1 & bash kit/mk.sh n9 $T bare PATCH title9.diff > n9.mk.txt 2>&1 & bash kit/mk.sh h9 $T bare PATCH all9.diff > h9.mk.txt 2>&1 & wait
grep -h "BUILD_EXIT\|NOT LAID\|NO SUCH" t9.mk.txt n9.mk.txt h9.mk.txt
for t in t9 n9 h9; do cp kit/new/tools/probes/startwait.mjs kit/otherpaths.mjs $t/tools/probes/; done; echo made
