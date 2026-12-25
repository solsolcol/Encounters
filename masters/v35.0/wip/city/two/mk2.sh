#!/bin/bash
# mk2.sh <out.diff> : piece two on the newest tip as one clean patch: my tree's changes against 60228295 (a three-way merge a file where the tip has moved), the chapter they make, the two assets gone
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two; R=/home/user/Encounters; T=$(git -C $R rev-parse HEAD); D=$W/d2; mkdir -p $D; rm -rf $D/A $D/B $D/base $D/pin $D/pout; P=masters/v33.0/parts
mkdir -p $D/A/$P $D/B/$P $D/A/src/chapters/e5 $D/B/src/chapters/e5 $D/A/masters/v33.0/props $D/B/masters/v33.0/props $D/base $D/pin $D/pout
for f in $(git -C $R ls-tree --name-only $T $P/); do git -C $R show $T:$f > $D/pin/$(basename $f); done; cp $D/pin/* $D/pout/
one() { git -C $R show 60228295:$1 > $D/base/f; git -C $R show $T:$1 > $D/A/$1; cp $W/tree/$1 $D/base/m; if cmp -s $D/base/f $D/A/$1; then cp $D/base/m $D/B/$1; else git merge-file -p $D/base/m $D/base/f $D/A/$1 > $D/B/$1 || echo "CLASH in $1"; echo "merged by three: $1"; fi; }
for f in a_head.js b_world.js b_worldh_hotel.js b_worldx_life.js; do one $P/$f; cp $D/B/$P/$f $D/pout/; done; cp $W/tree/$P/b_worldy_near.js $D/B/$P/; cp $W/tree/$P/b_worldy_near.js $D/pout/
one build.py; one masters/v33.0/props/keys.json; git -C $R show $T:src/chapters/e5/e5c5.js > $D/A/src/chapters/e5/e5c5.js
if grep -rl "^<<<<<<<\|^>>>>>>>" $D/B; then echo "STOP: a clash is in the files above: NO PATCH IS WRITTEN"; rm -f $1; exit 1; fi
cd $R; ENC_PARTS=$D/pin python3 -I masters/v33.0/assemble.py --out $D/was.js > /dev/null; cmp -s $D/was.js $D/A/src/chapters/e5/e5c5.js && echo "the tip's own parts make the tip's chapter" || echo "NOTE: the tip's parts and its chapter differ"; rm -f $D/was.js
ENC_PARTS=$D/pout python3 -I masters/v33.0/assemble.py --out $D/B/src/chapters/e5/e5c5.js | tail -1 | cut -c1-170
cd $D && git diff --no-index --no-color A B | sed -e 's#a/A/#a/#g' -e 's#b/B/#b/#g' -e 's#a/B/#a/#g' > $1.t; mkdir -p $D/x/assets; (cd $R && for a in w55dish w55napkin; do s=$(git rev-parse HEAD:assets/$a.glb); printf 'diff --git a/assets/%s.glb b/assets/%s.glb\ndeleted file mode 100644\nindex %s..0000000000000000000000000000000000000000\nBinary files a/assets/%s.glb and /dev/null differ\n' $a $a $s $a; done) > $D/gone.txt; cat $1.t $D/gone.txt > $1; rm -f $1.t; sha1sum $D/B/src/chapters/e5/e5c5.js | cut -c1-12; wc -l $1; cd $R && git apply --check --cached $1 2>&1 | head -3 && echo "applies on $(git rev-parse HEAD | cut -c1-8)"
rm -rf $D/A $D/base $D/pin $D/pout
