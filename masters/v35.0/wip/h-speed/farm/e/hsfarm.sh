#!/bin/bash
# hsfarm.sh <time|prof> [slow] : on one of GitHub's machines, alone there: the pushed commit and the same with my change, built both, then each of their frames measured in turn (tools/gpu/hsprof.mjs, nothing drawn)
set -u; [ -z "${INNER:-}" ] && { INNER=1 bash "$0" "$@" 2>&1 | tee -a $FARM_OUT/frames.txt | cut -c1-230 | head -n 60; exit ${PIPESTATUS[0]}; }; M=$1; S=${2:-1}; C=${CH:-e5c5}; H=$PWD; cp farm-with/hsprof.mjs tools/gpu/hsprof.mjs; T0=$SECONDS; say() { echo "$((SECONDS - T0))s $*"; }
[ $M = prof ] && { sed -i "s/'--minify', //" tools/build.mjs; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/a.txt 2>&1; say "before, names kept: $(tail -n 1 /tmp/a.txt)"; }
mv dist distA; git apply --whitespace=nowarn farm-with/ab.diff || { echo "the change does not lie on this commit"; exit 1; }
ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/b.txt 2>&1; say "after: $(tail -n 1 /tmp/b.txt)"; [ -f dist/index.html ] || { tail -n 20 /tmp/b.txt; exit 1; }; mv dist distB
if [ $M = paint ]; then      # (how long the whole picture takes where painting is all the work: no card here, software paints it)
  cp farm-with/hsame.mjs tools/gpu/hsame.mjs; for b in A B; do env CH=$C LEAD=${LEAD:-4} ENC_DIST=$H/dist$b OUT=/tmp/p$b EVAL=$H/farm-with/paint.js $([ $b = B ] && [ -n "${FRONT:-}" ] && echo FIRST=$H/farm-with/front.js) node tools/gpu/hsame.mjs $Q > /tmp/p$b.txt 2>&1 & [ $b = A ] && wait; done; wait; tail -n 2 /tmp/pA.txt /tmp/pB.txt | cut -c1-200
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
ls $FARM_OUT/A1.json $FARM_OUT/B1.json > /dev/null || { tail -n 12 /tmp/A1.txt /tmp/B1.txt; exit 1; }; A=$(ls $FARM_OUT/A*.json | paste -sd,); B=$(ls $FARM_OUT/B*.json | paste -sd,); python3 -I farm-with/hstime.py $A $B $C
if [ $M = prof ]; then python3 -I - <<'P'
import json,os
O=os.environ['FARM_OUT']+'/'
for b,w in (('A1','BEFORE'),('B1','AFTER')):
    for r in json.load(open(O+b+'.json'))['runs']:
        print(f"== {w} {r['film']} {r['from']}-{r['to']}"); print('\n'.join(f"  {s:7.3f} {t:7.3f} {f}" for f,s,t in r.get('fn',[])[:26]))
P
fi
rm -f $FARM_OUT/*.json
