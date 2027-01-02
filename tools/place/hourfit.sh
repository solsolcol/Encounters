#!/bin/bash
# (FIT=flat: flatfit.js, for a place whose lamps the chapter itself turns every frame)
# hourfit.sh <chapter> <place's key> <his build> <the new build> <out folder> <"r,g,b" of its desk lamp> <film=s,s,..> ... : a modelled room's hours worked out from his own pictures (hourfit.js): his are taken first, at every moment named, then the room's lamps are turned at each until it stands nearest to his. One line a moment in <out>/fit.txt
cd "$(dirname "$0")/../.."; C=$1; K=$2; HIS=$3; NEW=$4; O=$5; D=$6; shift 6; mkdir -p $O/his $O/new; PY=${PY:-python3}
[ -n "$HAVE" ] || ENC_DIST=$HIS AS=1 K=1 node tools/place/see.mjs $C $O/his "$@" > $O/his.log 2>&1      # (HAVE=1: his are there already)
$PY - "$C" "$K" "$O" "$D" "$@" <<'PYEOF'
import sys, cv2, json, os
c, k, o, d = sys.argv[1:5]; W, H = 9, 16; L = []
for w in sys.argv[5:]:
    film, ts = w.split('=')
    for t in ts.split(','):
        n = '%s-%s-phone-%s' % (c, film.replace(':', '_'), t); p = '%s/his/%s-1.jpg' % (o, n)
        if not os.path.exists(p): print('no picture', p); L.append([n, [[0, 0, 0]] * (W * H)]); continue
        a = cv2.resize(cv2.imread(p), (W * 8, H * 8), interpolation=cv2.INTER_AREA).reshape(H, 8, W, 8, 3).mean((1, 3))[:, :, ::-1].reshape(-1, 3); L.append([n, [[round(float(v), 1) for v in q] for q in a]])
js = open('tools/place/%sfit.js' % os.environ.get('FIT', 'hour'), encoding='utf-8').read(); js = js[js.index('*/') + 2:].strip().rstrip(';')
open(o + '/fit.js', 'w').write('(() => { window.__HF = ' + json.dumps({'key': k, 'desk': [float(v) for v in d.split(',')], 'w': W, 'h': H, 'list': L}, separators=(',', ':')) + '; return ' + js + '; })()'); print(len(L), 'moments')
PYEOF
ENC_DIST=$NEW AS=1 K=1 JSALL=1 JSF=$O/fit.js node tools/place/see.mjs $C $O/new "$@" > $O/new.log 2>&1; grep -o '{"name".*}' $O/new.log > $O/fit.txt; grep "PAGEERROR\|rror" $O/new.log | head -3; echo "HOURFIT $C $(grep -c lamp $O/fit.txt) of $(grep -c name $O/fit.txt)"
