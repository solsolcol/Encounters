#!/bin/bash
# mk_third.sh : the finale's third parcel of light over the last commit: out/third$1.diff (parts b_world.js, b_worldz_people.js + the chapter), by the parts and the chapter alone
set -e; W=$(cd "$(dirname "$0")"; pwd); E=/home/user/Encounters; T=$W/fin3; rm -rf $T $W/tip $W/p7; mkdir -p $T/a $T/b $W/tip $W/out; cd $E; git archive HEAD masters/v33.0/parts masters/v32.0/parts src/chapters/e5/e5c5.js | tar x -C $W/tip
cp -r $W/tip/masters/v33.0/parts $W/p7; python3 -I $W/flr/lay_third.py $W/p7 $1
python3 -I tools/assemble.py --chapter e5c5 --parts $W/p7 --out $W/flr/e5c5.third.js 2>&1 | tail -n 1 | cut -c1-60; node --check $W/flr/e5c5.third.js
for d in a b; do mkdir -p $T/$d/masters/v33.0/parts $T/$d/src/chapters/e5; done
for f in b_world.js b_worldz_people.js; do cp $W/tip/masters/v33.0/parts/$f $T/a/masters/v33.0/parts/; cp $W/p7/$f $T/b/masters/v33.0/parts/; done; cp $W/tip/src/chapters/e5/e5c5.js $T/a/src/chapters/e5/; cp $W/flr/e5c5.third.js $T/b/src/chapters/e5/e5c5.js
cd $T; (diff -urN a b || true) | sed -E 's/^(---|\+\+\+) (a|b)\/([^\t]*)\t.*$/\1 \2\/\3/; /^diff -urN/d' > $W/out/third$1.diff; cd $E; G=$W/chk; rm -rf $G; mkdir -p $G; (cd $T/a && tar c .) | tar x -C $G; (cd $G && patch -p1 --dry-run -s < $W/out/third$1.diff) && echo "lies on $(git rev-parse --short HEAD)"; rm -rf $G $T $W/p7; grep -c '^[-+]' $W/out/third$1.diff
