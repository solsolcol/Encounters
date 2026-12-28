# ed7.py <src/people folder>: over small steps the hips are held as they stood, and the lifted foot is nearly level however steep the take has it
import os,sys
D=sys.argv[1]+'/'
def ed(f,pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,a[:110],s.count(a)); s=s.replace(a,b)
    open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
ed('gait.mjs',[
 ("q.mean = s.map(v => v / l1); } return out.fromArray(q.mean); };","q.mean = s.map(v => v / l1); } return out.fromArray(q.mean); };\n      R.hipsMid = () => { if (!R.mid && R.H) { const m = { x: 0, y: 0, z: 0 }, v = new THREE.Vector3(); for (let k = 0; k < 16; k++) { R.hipsAt(R.len * k / 16, v); m.x += v.x / 16; m.y += v.y / 16; m.z += v.z / 16; } R.mid = m; } return R.mid; };"),
])
ed('index.mjs',[
 ("    const calm = 0.75 * (X.feet && X.feet.sh != null ? X.feet.sh : X.con ? 1 - S.long : 0);\n","    const calm = 0.8 * (X.feet && X.feet.sh != null ? X.feet.sh : X.con ? 1 - S.long : 0), st = calm > 1e-3 && X.stood && X.acts[X.stood] ? clipOf(THREE, X, X.stood) : null;\n"),
 ("const st = q.trunk && X.stood && X.acts[X.stood] ? clipOf(THREE, X, X.stood) : null, o = st && (st.by","const o = q.trunk && st && (st.by"),
 ("const { x, y, z } = C.hipsAt(S.ph, _e), b = C.H.evaluate(t), h = X.hips.position;","let { x, y, z } = C.hipsAt(S.ph, _e); const b = C.H.evaluate(t), h = X.hips.position, m = st && st.hipsMid(); if (m) { x += (m.x - x) * calm; y += (m.y - y) * calm; z += (m.z - z) * calm; }"),
])
ed('feet.mjs',[
 ("const up = Math.atan2(w.oy, Math.hypot(w.ox, w.oz)) - Math.atan2(Math.max(0.02, low.a - low.t), 0.13); if (up > 0) p1 -= Math.min(up, 1.2) * 0.7 * sh * K; }","const up = Math.atan2(w.oy, -(w.ox * Math.sin(w.yw) + w.oz * Math.cos(w.yw))) - Math.atan2(Math.max(0.02, low.a - low.t), 0.13); if (up > 0) p1 -= Math.min(up, 2) * 0.8 * sh * K; }"),
])
print('seven')
