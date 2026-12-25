#!/bin/bash
# mk3.sh <out.diff> : piece three on the newest tip as one clean patch: three/parts' changes against three/base.txt (a three-way merge a file where the tip has moved), and the chapter they make
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two; R=/home/user/Encounters; T=$(git -C $R rev-parse HEAD); B=$(cat $W/three/base.txt); D=$W/d3; P=masters/v33.0/parts; rm -rf $D; mkdir -p $D/A/$P $D/B/$P $D/A/src/chapters/e5 $D/B/src/chapters/e5 $D/base $D/pin $D/pout
for f in $(git -C $R ls-tree --name-only $T $P/); do git -C $R show $T:$f > $D/pin/$(basename $f); done; cp $D/pin/* $D/pout/; bad=0
for f in $(cd $W/three/parts && ls); do git -C $R show $B:$P/$f > $D/base/$f 2>/dev/null || : > $D/base/$f; cmp -s $D/base/$f $W/three/parts/$f && continue
  if cmp -s $D/base/$f $D/pin/$f; then cp $W/three/parts/$f $D/pout/$f; else cp $W/three/parts/$f $D/m; git merge-file -p $D/m $D/base/$f $D/pin/$f > $D/pout/$f || { echo "CLASH in $f"; bad=1; }; echo "merged by three: $f"; fi; cp $D/pin/$f $D/A/$P/$f; cp $D/pout/$f $D/B/$P/$f; echo "changed: $f"; done
[ $bad = 1 ] && { echo "STOP: a clash: NO PATCH IS WRITTEN"; rm -f $1; rm -rf $D; exit 1; }
git -C $R show $T:src/chapters/e5/e5c5.js > $D/A/src/chapters/e5/e5c5.js; cd $R; ENC_PARTS=$D/pin python3 -I masters/v33.0/assemble.py --out $D/was.js > /dev/null; cmp -s $D/was.js $D/A/src/chapters/e5/e5c5.js && echo "the tip's own parts make the tip's chapter" || echo "NOTE: the tip's parts and its chapter differ"
ENC_PARTS=$D/pout python3 -I masters/v33.0/assemble.py --out $D/B/src/chapters/e5/e5c5.js | tail -1 | grep -o "sha1.*"
cd $D && git diff --no-index --no-color A B | sed -e 's#a/A/#a/#g' -e 's#b/B/#b/#g' -e 's#a/B/#a/#g' > $1; sha1sum $1 | cut -c1-12; wc -l < $1; cd $R; git apply --check $1 && echo "applies to $T"; rm -rf $D
