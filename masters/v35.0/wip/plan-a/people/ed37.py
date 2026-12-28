import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
# a walk lessened is taken off by as much of it as there is on the body, toward what else they do; only where there is nothing else on them, toward their rest
s=ed(s,"less1 = M < ww ? 1 - M / ww : 0,","less = M < ww ? ww - M : 0, less1 = less, bare = less ? smo(c01((ww - 0.45) / 0.4)) : 0, e1 = less ? Math.min(2, less / Math.max(0.15, 1 - ww)) : 0,")
s=ed(s,"else if (less1 > 1e-3) { if (q.trunk === undefined) q.trunk = q.b === X.hips || X.spine.includes(q.b); const o = (T || q.trunk) && tb ? byBone(tb).get(q.b) : null; q.b.quaternion.slerp(o ? tb.still(o, _w) : C.still(q, _w), less1); } }",
"else if (less > 1e-3) { _q.copy(_r).invert(); if (bare < 1) pow(_s.copy(q.b.quaternion).multiply(_q), e1); else _s.identity(); if (bare > 0) { if (q.trunk === undefined) q.trunk = q.b === X.hips || X.spine.includes(q.b); const o = (T || q.trunk) && tb ? byBone(tb).get(q.b) : null; _s.slerp(pow((o ? tb.still(o, _w) : C.still(q, _w)).multiply(_q), less), bare); } q.b.quaternion.premultiply(_s); } }")
s=ed(s,"let k1 = more; if (less1 > 1e-3) { const m = tb && tb.hipsMid(); k1 = m ? less1 : 0; if (m) { x = m.x; y = m.y; z = m.z; } }\n      if (k1 > 1e-3) { const hl = X.hl; let ax = x - h.x, ay = y - h.y, az = z - h.z;",
"let k1 = more, ax = x - h.x, ay = y - h.y, az = z - h.z; if (less > 1e-3) { const m = bare > 0 && tb && tb.hipsMid(), a = -e1 * (1 - bare), b = m ? less * bare : 0; k1 = 1; ax = ax * a + (m ? m.x - x : 0) * b; ay = ay * a + (m ? m.y - y : 0) * b; az = az * a + (m ? m.z - z : 0) * b; }\n      if (k1 > 1e-3) { const hl = X.hl;")
s=ed(s,"  const lifts = (g, w) =>","  const pow = (q, e) => { if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); const s = Math.hypot(q.x, q.y, q.z); if (s < 1e-7) return q.identity(); const a = Math.atan2(s, q.w) * e, k = Math.sin(a) / s; return q.set(q.x * k, q.y * k, q.z * k, Math.cos(a)); };      // (so much of a turn)\n  const lifts = (g, w) =>")
save('index.mjs',s); print('thirtyseven')
