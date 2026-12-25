#!/bin/sh
# inv.sh · the guard (nothing gone) on every mended chapter, its running stage too
cd /home/user/Encounters; M=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend
for k in ${*:-ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c5}; do echo "== $k"; timeout 400 nice -n 8 node tools/inventory.mjs $k --run --src $M/new/$k.js 2>&1 | grep -v "nothing of theirs is gone" | cut -c1-220 | tail -8; done; echo INV_DONE
