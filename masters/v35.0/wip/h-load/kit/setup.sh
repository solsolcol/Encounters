#!/bin/bash
# setup.sh <commit> : H-LOAD's own tree and its two builds: plain (as shipped) and prof (the same, unminified, with marks)
source /root/enc/tools/gpu/env.sh; C=$1; H=/root/h-load; mkdir -p $H/out; cd $H
for v in plain prof; do rm -rf $H/$v; cp -al /root/enc $H/$v; cd $H/$v; rm -rf dist .git/index.lock; git fetch -q origin claude/vigilant-maxwell-frsy11; git checkout -q -f $C || git checkout -q -f FETCH_HEAD; [ $v = prof ] && python3 -I $H/kit/marks.py $H/prof; (ENC_DISTLINK=1 npm run build > $H/$v.build.txt 2>&1; echo "$v BUILD_EXIT $? $(git log -1 --format=%h)") & done; wait
for v in plain prof; do tail -n 1 $H/$v.build.txt | cut -c1-120; cp $H/kit/loadprof.mjs $H/kit/read.mjs $H/$v/; ls -la $H/$v/dist/assets/game.*.js | awk '{print $5,$9}'; done
