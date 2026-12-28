#!/bin/bash
# mkdiff.sh <out.diff> : my piece on the branch's last pushed commit, as one clean patch (the two parts and the chapter they make)
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city; R=/home/user/Encounters; T=$(git -C $R rev-parse origin/claude/vigilant-maxwell-frsy11); W=$H/df; mkdir -p $W/t $W/A/masters/v33.0/parts $W/A/src/chapters/e5 $W/B/masters/v33.0/parts $W/B/src/chapters/e5 $W/pin $W/pout
rm -f $W/pin/* $W/pout/* $W/A/masters/v33.0/parts/* $W/B/masters/v33.0/parts/*
for f in $(git -C $R ls-tree --name-only $T masters/v33.0/parts/); do git -C $R show $T:$f > $W/pin/$(basename $f); done
python3 -I $H/mend.py $W/pin $W/pout > /dev/null || exit 1
git -C $R show $T:src/chapters/e5/e5c5.js > $W/A/src/chapters/e5/e5c5.js
cd $R && ENC_PARTS=$W/pin python3 -I masters/v33.0/assemble.py --out $W/t/was.js > /dev/null && cmp -s $W/t/was.js $W/A/src/chapters/e5/e5c5.js && echo "the tip's own parts make the tip's chapter" || echo "NOTE: the tip's parts and its chapter differ (pinned files moved?)"
ENC_PARTS=$W/pout python3 -I masters/v33.0/assemble.py --out $W/B/src/chapters/e5/e5c5.js | tail -1 | cut -c1-60
cp $W/pin/b_world.js $W/A/masters/v33.0/parts/; cp $W/pout/b_world.js $W/pout/b_worldv_middle.js $W/B/masters/v33.0/parts/
cd $W && git diff --no-index --no-color A B | sed -e 's#a/A/#a/#g' -e 's#b/B/#b/#g' -e 's#a/B/#a/#g' > $1; echo "$T"; grep -c '' $1; cd $R && git apply --check --cached $1 2>&1 | head -3 && echo "applies"
