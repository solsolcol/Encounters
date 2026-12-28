#!/bin/bash
# pack.sh <base> <mine> <set> <out.diff> <lines for lay.sh: assemble?> : the set written again (edits by unique strings), tried on a copy of the base, assembled, and the whole as one patch on the newest commit
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; cd /home/user/Encounters; B=$1; M=$2; O=$3; D=$4; H=$(git rev-parse HEAD)
FL=$(cd $O 2>/dev/null && python3 -I -c "
import os
F=[('w55cuts.glb','assets/w55cuts.glb')] if os.path.exists('w55cuts.glb') else []
for d,_,fs in os.walk('files'):
    for f in sorted(fs): r=os.path.relpath(os.path.join(d,f),'files'); F.append(('files/'+r,r))
print(repr(sorted(F)))")
CH=$(cd $M && for f in $(find . -type f | sed 's#^\./##' | sort); do [ -f $B/$f ] || continue; cmp -s $f $B/$f || echo $f; done | grep -v "^src/chapters\|\.glb$")
FL="${FL:-[]}" python3 -I $S/mkset.py $B $M $O $CH || exit 2; [ -f $O/lay.sh ] || cp $S/setC/lay.sh $O/lay.sh
T=$S/trynow; rm -rf $T; cp -r $B $T; mkdir -p $T/assets; python3 -I $O/lay.py $T > /tmp/hs-lay.txt 2>&1 || { tail -2 /tmp/hs-lay.txt; exit 3; }
rm -rf $S/partsnow; mkdir -p $S/partsnow; git archive $H masters/v33.0/parts | tar x -C $S/partsnow; cp $T/masters/v33.0/parts/*.js $S/partsnow/masters/v33.0/parts/ 2>/dev/null
mkdir -p $T/src/chapters/e5; ENC_PARTS=$S/partsnow/masters/v33.0/parts python3 -I masters/v33.0/assemble.py --out $T/src/chapters/e5/e5c5.js 2>&1 | tail -1 | grep -o "sha1 .*" || exit 4
python3 -I $S/full.py $T $D | cut -c1-40; git apply --check $D && echo "lies clean on $(git log -1 --format=%h), build $(grep -m1 '^BUILD' build.py | cut -d'"' -f2)"
