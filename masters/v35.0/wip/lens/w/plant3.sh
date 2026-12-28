#!/bin/bash
# two faults planted in the focus piece, each built and put to its own proof: the softness read between its points (the crisp line of 28 Dec), the map of how far it reaches left empty
cp farm-with/ftest.mjs tools/films/zz-ftest.mjs; cp src/main.js /tmp/m-$$.js; b() { ENC_NOZIP=1 npm run build > /tmp/b-$$.log 2>&1 || tail -3 /tmp/b-$$.log; [ -d dist ] || mv dist.refused dist; node tools/films/zz-ftest.mjs | grep "focusFront\|fine now"; }
echo "== as it is"; node tools/films/zz-ftest.mjs | grep "focusFront\|fine now"
python3 - <<'PY'
p='src/main.js'; s=open(p,encoding='utf-8').read(); a="texelFetch(cocTex, clamp(ivec2(uv * vec2(cs)), ivec2(0), cs - 1), 0).g * fBlur"; b="texelFetch(cocTex, clamp(ivec2(su * vec2(cs)), ivec2(0), cs - 1), 0).g * fBlur"; assert s.count(a)==1 and s.count(b)==1; open(p,'w',encoding='utf-8').write(s.replace(a,"texture2D(cocTex, uv).g * fBlur").replace(b,"texture2D(cocTex, su).g * fBlur"))
PY
echo "== read between its points"; b; cp /tmp/m-$$.js src/main.js
python3 - <<'PY'
p='src/main.js'; s=open(p,encoding='utf-8').read(); a="  gl_FragColor = vec4(0.0, g, 0.0, 1.0);"; assert s.count(a)==1; open(p,'w',encoding='utf-8').write(s.replace(a,"  gl_FragColor = vec4(0.0, 0.0 * g, 0.0, 1.0);"))
PY
echo "== the map left empty"; b
