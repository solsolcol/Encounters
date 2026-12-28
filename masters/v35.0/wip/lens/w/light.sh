#!/bin/bash
# the lighter depth in the director's whole copy: my copy of it as it stands (its people, faces, light, the village), once as it is and once with the lists in its near files and the engine's new piece; who a picture is made of, both; and what differs in the pictures
set -e; H=$PWD; exec 7>>/root/lens/whole.lock; flock 7; cd /root/lens/whole; . /root/env.sh; mkdir -p /root/lens/deps/node_modules; base64 -d $H/farm-with/mo.b64 | tar xzf - -C /root/lens/deps/node_modules; export ENC_DEPS=/root/lens/deps
if [ ! -d dist-after ]; then
  [ -d /root/lens/whole/src-was ] || cp -r src src-was; rm -rf dist; (cd $H && tar --exclude=src/chapters -cf - src) | tar -xf -; grep -c "focusLists\|focusNearPass" src/main.js; for f in fixturetest.mjs chaptertest.mjs; do cp $H/$f .; done
  sed -i 's/if (!L || !L.length || !OPT.depthLists)/if (!L || !L.length || !OPT.depthLists)/' src/main.js; ENC_NOZIP=1 npm run build > /tmp/lens-b0.log 2>&1 || true; tail -n 1 /tmp/lens-b0.log; grep -A3 REFUSED /tmp/lens-b0.log | head -5 | cut -c1-200; [ -d dist ] || mv dist.refused dist; mv dist dist-before
  for f in p54ryanhf:1.74 p54meilinghf:1.6 p54jasonhf:1.76 p54bennyhf:1.68 p54rosehf:1.56 p53lilyhf:1.55 p53desmondhf:1.72 p4ravihf:1.72 p4malahf:1.56 p55zavh:1.75; do ( K=${f%:*}; [ -f assets/$K.glb ] || exit 0; node $H/farm-with/listsin.mjs assets/$K.glb assets/$K.glb --tall=${f#*:} > /tmp/lens-l-$K.log 2>&1 || cat /tmp/lens-l-$K.log ) & while [ $(jobs -r | wc -l) -ge 4 ]; do sleep 0.3; done; done; wait; tail -qn 1 /tmp/lens-l-*.log
  rm -rf dist; ENC_NOZIP=1 npm run build > /tmp/lens-b1.log 2>&1 || true; tail -n 1 /tmp/lens-b1.log; grep -A3 REFUSED /tmp/lens-b1.log | head -5 | cut -c1-200; [ -d dist ] || mv dist.refused dist; mv dist dist-after
fi
cp $H/farm-with/who.mjs tools/films/zz-who.mjs; for d in before after; do echo "== $d"; TOP=3 ENC_DIST=$PWD/dist-$d node tools/films/zz-who.mjs; done
for d in before after; do OUT=$FARM_OUT/$d ENC_DIST=$PWD/dist-$d node tools/films/board.mjs e5c4 opening > /tmp/lens-bd.log 2>&1 || tail -3 /tmp/lens-bd.log; done
/root/mp/bin/python - <<'PY'
import cv2,numpy as np,glob,os
O=os.environ['FARM_OUT']
for s in ('phone','desk'):
    R=[]
    for f in sorted(glob.glob(O+'/after/opening/'+s+'/*.jpg')):
        g=f.replace('/after/','/before/')
        if os.path.exists(g): d=np.abs(cv2.imread(f).astype(int)-cv2.imread(g)).max(2); R.append(((d>12).mean()*100,(d>40).mean()*100,os.path.basename(f)))
    R.sort(reverse=True); print(s,len(R),'pictures; the most changed (points in a hundred that differ by 12, by 40):',', '.join('%s %.2f %.2f'%(n[:-4],a,b) for a,b,n in R[:8]))
PY
