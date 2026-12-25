#!/bin/bash
# all.sh <key> <PLAN-B's diff | none> : hand7/<key>-life.diff (mine alone, over PLAN-B's: its parts, the chapter, my allow list and, where the chapter needs it, the seam's own mend) and hand7/<key>-all.diff (the pushed tip -> PLAN-B's and mine: what the checks and the cameras are given)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; L=$S/ag/l-cam; k=$1; D=$2; T=origin/claude/vigilant-maxwell-frsy11
V=$(python3 -c "print({'e5c4':'v32.0','e5c3':'v31.0','e5c2':'v30.0','e5c1':'v29.0','e4c5':'v28.0','e4c4':'v27.0'}['$k'])"); W=/root/lcam/k-$k; rm -rf /root/lcam/k-$k; mkdir -p $W/a; cd /home/user/Encounters
git archive $T src/chapters/${k:0:2}/$k.js masters/$V tools/net/allow tools/filmcheck/$k docs/inventory/$k.json src/films/over.mjs src/main.js 2>/dev/null | tar x -C $W/a || git archive $T src/chapters/${k:0:2}/$k.js masters/$V tools/net/allow docs/inventory/$k.json src/films/over.mjs src/main.js | tar x -C $W/a
cp -r $W/a $W/p; [ "$D" = none ] || (cd $W/p && GIT_CEILING_DIRECTORIES=$W git apply $D) || exit 1
cp -r $W/p $W/b; rm -rf $W/b/masters/$V/parts; cp -r $L/ch/$k/parts $W/b/masters/$V/parts; cp $L/ch/$k/mine.js $W/b/src/chapters/${k:0:2}/$k.js; [ -f $L/allow/$k-3.json ] && cp $L/allow/$k-3.json $W/b/tools/net/allow/
[ -f $L/ch/$k/SEAT ] && cp /root/lcam/seam2/src/films/over.mjs $W/b/src/films/over.mjs && cp /root/lcam/seam2/src/main.js $W/b/src/main.js
cd $W; mkdir x1 x2; mv p x1/a; cp -r b x1/b; cd x1; git diff --no-index --no-prefix a b > $L/hand7/$k-life.diff; cd ..; mv a x2/a; mv b x2/b; cd x2; git diff --no-index --no-prefix a b > $L/hand7/$k-all.diff
for f in $k-life $k-all; do echo "$f: $(grep -c '^diff' $L/hand7/$f.diff) files, $(wc -c < $L/hand7/$f.diff) bytes"; done; rm -rf /root/lcam/k-$k; cd /home/user/Encounters; git apply --check $L/hand7/$k-all.diff && echo "lies on this tree"
