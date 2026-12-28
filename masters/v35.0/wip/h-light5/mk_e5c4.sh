#!/bin/bash
# mk_e5c4.sh : the whole parcel over the newest tree here, as ONE diff (out/e5c4-light.diff) and as its two halves (engine, chapter); nothing in the project is touched
set -e; W=$(cd "$(dirname "$0")"; pwd); E=/home/user/Encounters; T=$W/fin; rm -rf $T; mkdir -p $T/a $T/b; cd $E
F="src/main.js fixturetest.mjs docs/SEAMS.md masters/v32.0/parts/c_cast.js src/chapters/e5/e5c4.js"
for d in a b; do for f in $F; do mkdir -p $T/$d/$(dirname $f); git show HEAD:$f > $T/$d/$f; done; done      # (the tree of the last commit, never the working folder: others mend in it); its finale and its parts too
rm -rf $W/tip; mkdir -p $W/tip; git archive HEAD masters/v32.0/parts src/chapters/e5/e5c5.js | tar x -C $W/tip
mkdir -p $T/b/src/light $T/b/tools/light; cp $W/tree/src/light/index.mjs $W/tree/src/light/lifted.mjs $T/b/src/light/; cp $W/tree/tools/light/lift.mjs $T/b/tools/light/
LIFT_FROM=$W/tip/src/chapters/e5/e5c5.js LIFT_OUT=$W/lifted.check.mjs node $W/tree/tools/light/lift.mjs | cut -c1-120; cmp $W/lifted.check.mjs $T/b/src/light/lifted.mjs && echo "lifted is the tip's"
python3 -I $W/lay_engine.py $T/b; python3 -I $W/lay_fixture.py $T/b/fixturetest.mjs
python3 -I - "$T/b/docs/SEAMS.md" "$W/seams_row.md" <<'PY'
import sys
p,r=sys.argv[1:]; s=open(p,encoding='utf-8').read(); row=open(r,encoding='utf-8').read().rstrip('\n')+'\n'; a='| `ctx.lib.people('; assert s.count(a)==1; i=s.index(a); j=s.index('\n',i)+1; open(p,'w',encoding='utf-8').write(s[:j]+row+s[j:])
PY
rm -rf $W/pf; cp -r $W/tip/masters/v32.0/parts $W/pf; python3 -I $W/lay_e5c4.py $W/pf; cp $W/pf/c_cast.js $T/b/masters/v32.0/parts/c_cast.js
python3 -I tools/assemble.py --chapter e5c4 --parts $W/pf --out $T/b/src/chapters/e5/e5c4.js | tail -n 1 | cut -c1-160
for f in src/main.js src/light/index.mjs src/light/lifted.mjs tools/light/lift.mjs src/chapters/e5/e5c4.js fixturetest.mjs; do node --check $T/b/$f; done; echo "all read"
cd $T; mkdir -p $W/out; (diff -urN a b || true) | sed -E 's/^(---|\+\+\+) (a|b)\/([^\t]*)\t.*$/\1 \2\/\3/; /^diff -urN/d' > $W/out/e5c4-light.diff
cd $E; git apply --check $W/out/e5c4-light.diff && echo "lies on the tip $(git rev-parse --short HEAD)"; grep -c '^+' $W/out/e5c4-light.diff; grep '^-' $W/out/e5c4-light.diff | grep -v '^---' | cut -c1-200
