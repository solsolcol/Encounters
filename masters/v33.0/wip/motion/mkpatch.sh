#!/bin/sh
cd /home/user/Encounters; S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; M=$S/ag/motion
diff -ru $S/ag/base $S/ag/motion/parts > $M/patch.diff
: > $M/patch-tools.diff
for f in tools/filmcheck/page.js tools/filmcheck/filmcheck.mjs tools/filmcheck/README.md tools/filmcheck/baseline.json; do diff -u --label a/$f --label b/$f $f $M/ptools/$f >> $M/patch-tools.diff; done
for f in tools/takeblend.mjs tools/probes/armhang.mjs masters/v33.0/people/calm.sh; do diff -u --label /dev/null --label b/$f /dev/null $M/ptools/$f >> $M/patch-tools.diff; done
sh $M/merge.sh
wc -l $M/patch.diff $M/patch-tools.diff $M/patch-main.diff
patch -p1 --dry-run < $M/patch-tools.diff | tail -8; patch -p1 --dry-run < $M/patch-main.diff | tail -5
