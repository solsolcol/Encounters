#!/bin/bash
# layC.sh : the third set on tip2 (which has A and B on the newest commit), in treeC, assembled
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; cd /home/user/Encounters; rm -rf $S/treeC $S/baseC; cp -r $S/tip2 $S/baseC; cp -r $S/tip2 $S/treeC; python3 -I $S/setC/lay.py $S/treeC > /dev/null || exit 3
ENC_PARTS=$S/treeC/masters/v33.0/parts python3 -I masters/v33.0/assemble.py --out $S/treeC/e5c5.js 2>&1 | tail -1 | cut -c1-20; mkdir -p $S/treeC/src/chapters/e5; cp $S/treeC/e5c5.js $S/treeC/src/chapters/e5/e5c5.js; node --check $S/treeC/e5c5.js && sha1sum $S/treeC/e5c5.js | cut -c1-12
