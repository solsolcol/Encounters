import os,sys
D=sys.argv[1]+'/'
f='index.mjs'; s=open(D+f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:110],s.count(a)); s=s.replace(a,b)
ed("  /* ---- the place a body has while it sets off and while it stops (soft): its own speed kept, never a jump of it */",
"""  /* ---- somebody a chapter holds by the hips (a take that steps off its own mark, the group drawn back under it and swung round it as he turns: episode 4 chapter 5's Ton, giving): the group goes metres a second where the body stands still. Their place is then taken where the body is: the way between is given to the hips, the body where it was to the
     last hair, and what follows (a start, a turn, a leap gone into) reads somebody who stands. Nobody else's group goes half a metre a second faster than their hips: for them this is nothing at all */
  function held(X, d, cut) {
    const G = X.group, S = X.hl || (X.hl = { x: 0, z: 0, hx: 0, hz: 0, px: 0, pz: 0, on: false, by: new THREE.Vector3() }), x = G.position.x, z = G.position.z; _p.copy(X.hips.position); for (let i = X.over.length - 1; i >= 0; i--) { const o = X.over[i]; if (o.matrixAutoUpdate) o.updateMatrix(); _p.applyMatrix4(o.matrix); } _p.applyMatrix4(G.matrix);
    if (cut || !S.on || X.carried || X.o.seat) { S.px = S.pz = 0; S.on = true; } else if (d > 1e-4) { const gx = x - S.x, gz = z - S.z, hx = _p.x - S.hx, hz = _p.z - S.hz; if (hx * hx + hz * hz < gx * gx + gz * gz) { const u = smo(c01((Math.hypot(gx - hx, gz - hz) / d - 0.6) / 0.6)); if (u > 0) { S.px += (hx - gx) * u; S.pz += (hz - gz) * u; } } }
    S.x = x; S.z = z; S.hx = _p.x; S.hz = _p.z; S.by.set(0, 0, 0); if (!S.px && !S.pz) return;
    _m4.copy(G.matrix); for (const o of X.over) _m4.multiply(o.matrix); _p.x -= S.px; _p.z -= S.pz; _p.applyMatrix4(_m4.invert()); S.by.subVectors(_p, X.hips.position); X.hips.position.copy(_p); G.position.x += S.px; G.position.z += S.pz;
  }
  /* ---- the place a body has while it sets off and while it stops (soft): its own speed kept, never a jump of it */""")
ed("X.soft.v > 0.12 && X.soft.was && Math.abs(X.group.position.x - X.soft.was[0]) + Math.abs(X.group.position.z - X.soft.was[1]) < 1e-7 ? 0 : F.d","X.soft.v > 0.12 && X.hl && Math.abs(X.group.position.x - X.hl.x) + Math.abs(X.group.position.z - X.hl.z) < 1e-7 ? 0 : F.d")
ed("X.did = false; softly(X, d, c);","X.did = false; held(X, d, c); softly(X, d, c);")
ed("if (more > 1e-3) { h.x += (x - h.x) * more; h.y += (y - h.y) * more; h.z += (z - h.z) * more; }","if (more > 1e-3) { const B = X.hl.by; h.x += (x + B.x - h.x) * more; h.y += (y + B.y - h.y) * more; h.z += (z + B.z - h.z) * more; }")
open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f); print('thirteen')
