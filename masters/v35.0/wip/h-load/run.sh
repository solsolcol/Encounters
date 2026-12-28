#!/bin/bash
# run.sh <tree> <out name> <speeds> : the wait measured at each speed, one page at a time, and read
source /root/enc/tools/gpu/env.sh; H=/root/h-load; V=$1; N=$2; shift 2; cd $H/$V
for s in "$@"; do ENC_DIST=$H/$V/dist SLOW=$s OUT=$H/out/$N-$s timeout 240 node loadprof.mjs > $H/out/$N-$s.log 2>&1; tail -n 2 $H/out/$N-$s.log; [ -f $H/out/$N-$s/cpu.cpuprofile ] && node read.mjs $H/out/$N-$s 14 > $H/out/$N-$s.txt 2>&1; done
