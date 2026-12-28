#!/bin/bash
# the director's whole copy as it stands on this machine (everybody's bodies, faces, light, places), my own copy of it: once with the bare village, once with it lived in; the opening of each on both screens
set -e; A=/root/lens/whole; H=$PWD; mkdir -p /root/lens $FARM_OUT/board; exec 7>>/root/lens/whole.lock; flock 7;      # (two asks at once stood in one folder: one after the other)
 exec 8>>/root/dir/go.lock; flock 8; rm -rf $A; mkdir -p $A; tar -C /root/dir/enc --exclude=./dist --exclude=./node_modules --exclude=./.git -cf - . | tar -C $A -xf -; flock -u 8
ln -sfn $(readlink -f /root/dir/enc/node_modules) $A/node_modules; cd $A; P=masters/v32.0/parts; . /root/env.sh
grep -c "" $P/z_shots.js; python3 - <<'PY'
import re; p='masters/v32.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read(); s=s.replace(" stalls54v(t, T); }, null, () => stalls54v(null));"," });"); open(p,'w',encoding='utf-8').write(s)
PY
one() { python3 -I tools/assemble.py --chapter e5c4 | tail -1 | cut -c1-90; rm -rf dist; ENC_NOZIP=1 npm run build > /tmp/lens-b.log 2>&1 || true; tail -n 1 /tmp/lens-b.log; grep -A3 REFUSED /tmp/lens-b.log | head -5 | cut -c1-200; [ -d dist ] || mv dist.refused dist; if [ -n "$COSTS" ]; then mv dist dist-$1; [ $1 = after ] && { cp $H/farm-with/tris.mjs tools/films/zz-tris.mjs; for d in before after before after; do echo "== $d"; ENC_DIST=$PWD/dist-$d node tools/films/zz-tris.mjs; done; }; return 0; fi; for v in opening; do OUT=$FARM_OUT/board/$1 ENC_DIST=$PWD/dist node tools/films/board.mjs e5c4 $v; done; }
rm -f $P/b_worldv_village.js; for f in b_zvillage.js b_zzsky.js b_xroad.js; do cp $H/farm-with/was-$f $P/$f; done; python3 - <<'PY'
p='masters/v32.0/parts/b_zvillage.js'; s=open(p,encoding='utf-8').read(); a="setAt(-12.4, H.z0 - 6.8, -0.2);"; assert s.count(a)==1; open(p,'w',encoding='utf-8').write(s.replace(a,a+" setAt(-1.6, 98.2, Math.PI / 2);"))
PY
[ -n "$ONLY$FOCUS" ] || one before
for f in b_worldv_village.js b_zvillage.js b_zzsky.js b_xroad.js; do cp $H/farm-with/$f $P/$f; done; python3 - <<'PY'
p='masters/v32.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read(); a="[[0, 'VILLAGE']], (t) => { ringF(t, T); });"; assert s.count(a)==1,s.count(a); open(p,'w',encoding='utf-8').write(s.replace(a,"[[0, 'VILLAGE']], (t) => { ringF(t, T); stalls54v(t, T); }, null, () => stalls54v(null));"))
PY
[ -z "$FOCUS" ] || one before
if [ -f $H/farm-with/lens-3.diff ]; then git init -q . 2>/dev/null; git apply --whitespace=nowarn $H/farm-with/lens-3.diff && echo 'the focus piece is laid' || { echo 'THE FOCUS PIECE DOES NOT FIT HIS COPY'; patch -p1 --dry-run < $H/farm-with/lens-3.diff | grep -i fail; }; fi
one after; [ -z "$COSTS" ] || exit 0; cd $H; for d in $FARM_OUT/board/*/*/; do [ -f ${d}board.json ] && /root/mp/bin/python tools/films/sheets.py ${d%/}; done; (cd $FARM_OUT/board && /root/home.sh .)
