#!/bin/bash
# makes hand/1-bag.patch and hand/2-ring.patch against the project's HEAD from my copies, and proves they lie on it, one after the other
K=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed; cd /home/user/Encounters; mkdir -p $K/hand
fix() { sed -i 's#^diff --git a/a/#diff --git a/#; s# b/b/# b/#; s#^--- a/a/#--- a/#; s#^+++ b/b/#+++ b/#' $1; }
cp $K/bag.patch $K/hand/1-bag.patch
rm -rf $K/px; mkdir -p $K/px/a/src $K/px/b/src $K/px/a/masters/v33.0/parts $K/px/b/masters/v33.0/parts; cp $K/pt/b/src/main.js $K/px/a/src/; cp $K/tree/src/main.js $K/px/b/src/; cp $K/tree/masters/v33.0/parts/c_yfilm.js $K/px/b/masters/v33.0/parts/; git show ${BASE:-2f97e62c}:masters/v33.0/parts/c_yfilm.js > $K/px/a/masters/v33.0/parts/c_yfilm.js
(cd $K/px && git diff --no-index --no-color a b > ../hand/2-ring.patch); fix $K/hand/2-ring.patch
W=$K/lay; rm -rf $W; mkdir -p $W; git archive HEAD shell.html src/main.js tools/hud/wincheck.js fixturetest.mjs docs/OPEN-ITEMS.md masters/v33.0/parts/c_yfilm.js | tar xf - -C $W; cd $W; git init -q . 2>/dev/null; for p in 1-bag 2-ring; do git apply --whitespace=nowarn $K/hand/$p.patch && echo "$p lies on $(git -C /home/user/Encounters log -1 --format=%h)"; done; node --check src/main.js && echo "engine reads"; cmp src/main.js $K/tree/src/main.js && echo "and is my copy to the letter"; cmp masters/v33.0/parts/c_yfilm.js $K/tree/masters/v33.0/parts/c_yfilm.js && echo "the part too"; (cd /home/user/Encounters && git apply --check $K/hand/2-ring.patch && echo "the ring alone lies on it too")
