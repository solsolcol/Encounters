#!/bin/sh
# merge.sh: my changes laid on the main tree's parts as they are now (three-way: my copy, the base I began from, theirs), then assembled and read
cd /home/user/Encounters; S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; M=$S/ag/motion
rm -rf $M/merged; mkdir -p $M/merged/parts $M/merged/e5c5; cp masters/v33.0/parts/*.js $M/merged/parts/
for f in c_yfilm.js y_endings.js z_tail.js c_cast.js; do cp $M/parts/$f $M/merged/parts/$f; git merge-file -L mine -L base -L main $M/merged/parts/$f $S/ag/base/$f masters/v33.0/parts/$f; echo "$f conflicts: $?"; done
ENC_PARTS=$M/merged/parts timeout 200 python3 -I masters/v33.0/assemble.py --out $M/merged/e5c5/e5c5.js 2>&1 | tail -1 | cut -c60-260; node --check $M/merged/e5c5/e5c5.js && echo SYNTAX_OK; node tools/shadowscan.mjs $M/merged/e5c5/e5c5.js | tail -1
(cd masters/v33.0; for f in c_yfilm.js y_endings.js z_tail.js c_cast.js; do diff -u --label a/masters/v33.0/parts/$f --label b/masters/v33.0/parts/$f parts/$f $M/merged/parts/$f; done) > $M/patch-main.diff; wc -l $M/patch-main.diff | cut -d' ' -f1
