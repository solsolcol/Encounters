#!/bin/bash
# frames.sh <time|prof|paint|all> [slow] · WHAT A FRAME COSTS BEFORE AND AFTER A CHANGE, on one of GitHub's machines, alone there (H-SPEED, 24 Dec 2026): the pushed commit and the same with the change, built both, then each one's frames measured in turn
#   python3 -I tools/farm/farm.py ask "frames" 'bash tools/farm/frames.sh time 4' --with x.diff --by H-X --mins 55        (x.diff: the change, as git writes it; --with, not --patch: the machine lays it itself, on the second build)
#   time: the page's own milliseconds a frame, nothing drawn (4: the processor held to about a mid phone's speed). prof: the same by function, the names kept. paint: how long the whole picture takes where software paints it: there painting is the work, as on a phone's card
#   all: NO CHANGE, WHAT A FRAME COSTS TODAY, chapter by chapter, and where its time goes: 'CH="e4c3 e4c2" bash tools/farm/frames.sh all 4' (no --with; the names are kept; the opening from 3 s and the first half minute of play, twice each; Q= for other stretches: endA=0-40)
#   CH=<chapter> Q="open=5-60 play=0-30" N=<runs>; FRONT=1 (paint): the second build's near drawn before its far (render.frontFirst) in a chapter that has not declared it
set -u; [ -z "${INNER:-}" ] && { INNER=1 bash "$0" "$@" 2>&1 | tee -a $FARM_OUT/frames.txt | cut -c1-230 | head -n 60; exit ${PIPESTATUS[0]}; }; M=$1; S=${2:-1}; C=${CH:-e5c5}; H=$PWD; T0=$SECONDS; say() { echo "$((SECONDS - T0))s $*"; }; X=$(ls farm-with/*.diff 2>/dev/null | head -1)
if [ $M = all ]; then sed -i "s/'--minify', //" tools/build.mjs; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/a.txt 2>&1; say "built, the names kept: $(tail -n 1 /tmp/a.txt)"
  for c in $C; do for i in 1 2; do env CH=$c SLOW=$S PROF=1 ENC_DIST=$H/dist OUT=$FARM_OUT/$c.$i.json timeout 900 node tools/gpu/hsprof.mjs ${Q:-open=3-33 play=0-30} > /tmp/$c.$i.txt 2>&1; grep "PAGEERROR\|FAILED" /tmp/$c.$i.txt | head -2 | cut -c1-200; done; [ -f $FARM_OUT/$c.1.json ] || tail -n 4 /tmp/$c.1.txt | cut -c1-200; done
  C="$C" S=$S python3 -I - <<'P'
import json,os,glob
O=os.environ['FARM_OUT']+'/'; q=lambda v,x: sorted(v)[int(len(v)*x)]
for c in os.environ['C'].split():
    R=[json.load(open(f))['runs'] for f in sorted(glob.glob(O+c+'.*.json'))]
    for k in range(min([len(r) for r in R] or [0])):
        F=[r[k] for r in R]; v=[min(x) for x in zip(*[f['own'] for f in F])]; f=F[0]
        print(f"{c} {f['film']:5s} {f['from']}-{f['to']} s, speed {os.environ['S']}: mean {sum(v)/len(v):.1f} middle {q(v,.5):.1f} 90th {q(v,.9):.1f} 99th {q(v,.99):.1f} longest {max(v):.0f} ms, page's memory {f['heap']:.0f} MB")
        print('     '+'; '.join(f"{n.split(' ')[0]} {a:.2f}" for n,a,t in [x for x in f.get('fn',[]) if not x[0].startswith('(idle')][:9]))
P
  exit 0; fi
[ $M = prof ] && { sed -i "s/'--minify', //" tools/build.mjs; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/a.txt 2>&1; say "before, names kept: $(tail -n 1 /tmp/a.txt)"; }
mv dist distA; git apply --whitespace=nowarn $X || { echo "the change does not lie on this commit"; exit 1; }
ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/b.txt 2>&1; say "after: $(tail -n 1 /tmp/b.txt)"; [ -f dist/index.html ] || { tail -n 20 /tmp/b.txt; exit 1; }; mv dist distB
if [ $M = paint ]; then      # (how long the whole picture takes where painting is all the work: no card here, software paints it)
  echo "window.__enc.renderer.encFront = 25; 'near before far'" > /tmp/front.js; for b in A B; do env CH=$C LEAD=${LEAD:-4} ENC_DIST=$H/dist$b OUT=/tmp/p$b EVAL=$H/tools/gpu/q/paint.js $([ $b = B ] && [ -n "${FRONT:-}" ] && echo FIRST=/tmp/front.js) node tools/gpu/hsame.mjs $Q > /tmp/p$b.txt 2>&1 & [ $b = A ] && wait; done; wait; tail -n 2 /tmp/pA.txt /tmp/pB.txt | cut -c1-200
  python3 -I - <<'P'
import re
R={}
for b in 'AB':
    k=None
    for l in open(f'/tmp/p{b}.txt'):
        m=re.match(r' *\d+s ([a-zA-Z]+) ([\d.]+) *$',l)
        if m: k=m[1]+' '+m[2]
        m=re.search(r'PAINT (\d+) (\d+)',l)
        if m and k: R.setdefault(k,{})[b]=int(m[1])
a=b=0
for k,v in R.items():
    if v.get('A') and v.get('B'): a+=v['A']; b+=v['B']; print(f"  {k:12s} {v['A']:6d} ms -> {v['B']:6d} ms  {100*(v['B']/v['A']-1):+.0f}%")
print(f"  ALL {a} -> {b} ms, {100*(b/max(a,1)-1):+.1f}%")
P
  exit 0; fi
Q="${Q:-open=5-60 knock=0-30 mirror=0-36 endA=0-30 play=0-30}"; N=${N:-2}
for i in $(seq $N); do for b in A B; do env CH=$C SLOW=$S ENC_DIST=$H/dist$b OUT=$FARM_OUT/$b$i.json $([ $M = prof ] && echo PROF=1) node tools/gpu/hsprof.mjs $Q > /tmp/$b$i.txt 2>&1; say "$b $i: $(tail -n 1 /tmp/$b$i.txt)"; grep "PAGEERROR\|FAILED\|CONSOLE" /tmp/$b$i.txt | head -4 | cut -c1-200; done; done
ls $FARM_OUT/A1.json $FARM_OUT/B1.json > /dev/null || { tail -n 12 /tmp/A1.txt /tmp/B1.txt; exit 1; }; A=$(ls $FARM_OUT/A*.json | paste -sd,); B=$(ls $FARM_OUT/B*.json | paste -sd,); python3 -I tools/gpu/hstime.py $A $B $C
if [ $M = prof ]; then python3 -I - <<'P'
import json,os
O=os.environ['FARM_OUT']+'/'
for b,w in (('A1','BEFORE'),('B1','AFTER')):
    for r in json.load(open(O+b+'.json'))['runs']:
        print(f"== {w} {r['film']} {r['from']}-{r['to']}"); print('\n'.join(f"  {s:7.3f} {t:7.3f} {f}" for f,s,t in r.get('fn',[])[:26]))
P
fi
rm -f $FARM_OUT/*.json
