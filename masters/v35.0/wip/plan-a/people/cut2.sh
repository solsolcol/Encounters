#!/bin/bash
# cut2.sh <out.diff> [--two]: since 25 Dec the library is in the project: what my src/people differs from it by; --two: the two first wearers, in their chapters' parts, and the chapters made of them
P=$(cd "$(dirname "$0")" && pwd); R=/home/user/Encounters; T=$P/patch2; O=$(realpath -m $1); /bin/rm -rf $T/a $T/b; mkdir -p $T/a $T/b; L=""
put() { mkdir -p $T/a/$(dirname $1) $T/b/$(dirname $1); cp $R/$1 $T/a/$1; L="$L $1"; }
if [ "$2" != "--two" ]; then for f in index feet gait seat adopt steps lifted; do cmp -s $R/src/people/$f.mjs $P/tree/src/people/$f.mjs && continue; put src/people/$f.mjs; cp $P/tree/src/people/$f.mjs $T/b/src/people/$f.mjs; done; if [ "$2" = "--extra" ]; then for f in fixturetest.mjs docs/SEAMS.md; do put $f; cp $R/$f $T/b/$f; done; python3 -I $P/extra.py $T/b || exit 1; fi
else for k in e2c5 e3c5; do E=${k:0:2}; mkdir -p $T/m/$k; /bin/rm -rf $T/m/$k/parts; cp -r $R/masters/up/$k/parts $T/m/$k/; put masters/up/$k/parts/cast.js; python3 -I $P/lay2.py $k $T/m/$k/parts/cast.js $P/declare.$k.js || exit 1; cp $T/m/$k/parts/cast.js $T/b/masters/up/$k/parts/cast.js; put src/chapters/$E/$k.js; (cd $R && python3 -I tools/assemble.py --chapter $k --parts $T/m/$k/parts --out $T/b/src/chapters/$E/$k.js 2>&1 | tail -n 1 | cut -c1-200) || exit 1; done; fi
(cd $T && for f in $L; do git diff --no-index --no-color a/$f b/$f | sed -e "s# a/a/# a/#; s# b/b/# b/#; s#^--- a/a/#--- a/#; s#^+++ b/b/#+++ b/#"; done) > $O
cd $R && git apply --check $O && echo "applies: $(grep -c '^diff --git' $O) files, $(wc -c < $O) bytes"
