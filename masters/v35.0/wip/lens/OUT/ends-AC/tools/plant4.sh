#!/bin/bash
cp farm-with/ftest.mjs tools/films/zz-ftest.mjs; cp src/main.js /tmp/m-$$.js; b() { ENC_NOZIP=1 npm run build > /tmp/b-$$.log 2>&1 || tail -3 /tmp/b-$$.log; [ -d dist ] || mv dist.refused dist; node tools/films/zz-ftest.mjs | grep "focusFront\|feltInside"; }
echo "== as it is"; node tools/films/zz-ftest.mjs | grep "focusFront\|feltInside\|PAGEERROR"
python3 - <<'PY'
p='src/main.js'; s=open(p,encoding='utf-8').read(); a="LIFE.outside()); return r; }"; assert s.count(a)==1; open(p,'w',encoding='utf-8').write(s.replace(a,"false); return r; }"))
PY
echo "== drawn from outside him too, as it was"; b; cp /tmp/m-$$.js src/main.js
