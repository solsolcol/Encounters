#!/bin/bash
# my copy onto today's branch: the branch, the small piece if it is not in yet, the director's newest list; then the village over it
W=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree; P=masters/v32.0/parts; cd $W/tree; mkdir -p $W/mine; cp $P/b_worldv_village.js $P/b_zvillage.js $P/b_zzsky.js $W/mine/
OLD=$(git rev-parse HEAD); TIP=$(git -C /home/user/Encounters rev-parse HEAD); git diff --quiet $OLD $TIP -- $P/b_zvillage.js $P/b_zzsky.js || { echo "SOMEBODY ELSE HAS CHANGED THE VILLAGE'S FILES"; exit 1; }
git -c advice.detachedHead=false reset -q --hard $TIP; git apply --index $W/OUT/lens-2.diff 2>/dev/null && echo "with the small piece" || echo "the small piece is in the branch, or does not fit"
(cd $D && git diff -- $P > $W/dir-now.diff); git apply --index $W/dir-now.diff && echo "the director's changes" || echo "THE DIRECTOR'S CHANGES DO NOT FIT"; for f in $(git -C $D ls-files -o --exclude-standard $P); do cp $D/$f $f; git add $f; echo "new: $f"; done
python3 -I tools/assemble.py --chapter e5c4 | tail -1 | cut -c1-90; git add src/chapters/e5; git diff --binary --cached HEAD > $W/OUT/base.diff; git write-tree > $W/base.tree; git rev-parse HEAD > $W/base.head
cp $W/mine/* $P/; python3 - <<'PY'
p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read(); import re
a="(t) => { ringF(t, T); }"; n=s.count(a); print('the opening\'s frame line:', n)
if n==1: s=s.replace(a+")",a[:-2]+" stalls54v(t, T); }, null, () => stalls54v(null))"); open(p,'w',encoding='utf-8').write(s)
PY
grep -n "stalls54v(t, T)" $P/c_yfilm.js | cut -c1-200; python3 -I tools/assemble.py --chapter e5c4 | tail -1 | cut -c1-90; git add -A $P src/chapters/e5; git diff --cached --stat $(cat $W/base.tree) | cat; git diff --binary --cached $(cat $W/base.tree) -- $P src/chapters/e5 > $W/w/village.diff
