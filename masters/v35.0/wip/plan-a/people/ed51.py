import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
s=load('index.mjs'); i=s.index("  /* A MOVEMENT CUT OFF GOES ON"); j=s.index("  function rootOf(X, d) {",i)
new=r"""  /* A MOVEMENT CUT OFF GOES ON, AND A TAKE THAT DOES NOT CLOSE IS CLOSED (25 Dec 2026). The easing holds a pose that leaps as it was drawn last and lets go of it by degrees: the place never jumps, but whatever was moving stopped dead (the sergeant's hand, rising at a metre a second as his talking take came to its end). A chapter's own cross-fade is a straight line: an
     arm goes at full speed from its first picture and stands still from its last. And a take gone round again begins a few degrees from where it ended (his head, eleven, nine times in three endings): too little for a leap, and seen. So where a take is put on or off in one picture, or comes round, what is left between the two poses is let go of in half a second; and
     wherever a movement would start or stop in one picture its speed is taken over and spent in three tenths of one (what games call inertialization: David Bollo, Gears of War, GDC 2018). Never for a walk, which has a clock of its own */
  const GOON = 0.3, CLOSE = 0.5, _w1 = new THREE.Vector3(), _w2 = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _q4 = new THREE.Quaternion(), turnFrom = (a, b, out) => { _q1.copy(b).multiply(_q2.copy(a).invert()); const g = _q1.w < 0 ? -1 : 1, l = Math.hypot(_q1.x, _q1.y, _q1.z), k = l > 1e-7 ? g * 2 * Math.atan2(l, g * _q1.w) / l : 0; return out.set(_q1.x * k, _q1.y * k, _q1.z * k); };
  function goesOn(X, d, cut, was) {
    const E = X.eb; if (!E || !E.B.length) return; const N = E.B.length, Q = () => E.B.map(() => new THREE.Quaternion()), V3 = () => E.B.map(() => new THREE.Vector3()), v3 = () => new THREE.Vector3(); let V = X.gon;
    if (!V || V.B !== E.B) V = X.gon = { B: E.B, n: 0, d1: 0, t: 9, s: 9, q1: Q(), q2: Q(), p1: Q(), h1: v3(), h2: v3(), g1: v3(), w: V3(), hw: v3(), o: V3(), ho: v3(), W: {}, R: {}, T: {} };
    if (cut || !E.seen) { V.n = 0; V.t = V.s = 9; } const walks = kindOf(X.cur || '') === 'walk' || X.how.walk > 0.02, leapt = E.u < 1 && E.u <= was; let put = false, bend = false;
    /* (what the takes did since the last picture: one put on or off at once, one come round, a fade begun or ended) */
    if (d > 1e-4) for (const n in X.acts) { const w = X.w[n] || 0, t = X.acts[n].time, r = (w - (V.W[n] ?? w)) / d; if (Math.abs(w - (V.W[n] ?? w)) > 0.6 || (w > 0.3 && t < (V.T[n] ?? t) - 0.02)) put = true; else if (Math.abs(r - (V.R[n] || 0)) > 1.2) bend = true; V.W[n] = w; V.R[n] = r; V.T[n] = t; }
    /* the pose as it comes now, before anything of this: what was drawn, and how fast each joint went */
    if (V.n > 1 && V.d1 > 1e-4 && d > 1e-4 && !walks && (leapt || put || bend)) {
      const C = (leapt || put) && X.cur ? clipOf(THREE, X, X.cur) : null, by = C ? C.by || (C.by = new Map(C.Q.map(q => [q.b, q]))) : null, t = C ? X.acts[X.cur].time : 0, f = 1 / 60, ta = C ? Math.max(C.t0, Math.min(C.t1 - f, t)) : 0; V.t = 0; const shut = put && !leapt; if (shut) V.s = 0; else if (leapt) V.s = 9;
      E.B.forEach((b, i) => { const w = V.w[i].set(0, 0, 0); if (shut) V.o[i].set(0, 0, 0); if (!E.main[i]) return; turnFrom(V.q2[i], V.q1[i], w).divideScalar(V.d1); if (C) { const q = by.get(b); if (q) { _q3.fromArray(q.at.evaluate(ta)); _q4.fromArray(q.at.evaluate(ta + f)); w.sub(turnFrom(_q3, _q4, _w1).divideScalar(f)); } } else w.sub(turnFrom(V.p1[i], b.quaternion, _w1).divideScalar(d)); const l = w.length(); if (l > 9) w.multiplyScalar(9 / l); if (shut) { turnFrom(b.quaternion, V.q1[i], V.o[i]); if (V.o[i].length() > 0.6) V.o[i].set(0, 0, 0); } });
      if (E.hips) { V.hw.subVectors(V.h1, V.h2).divideScalar(V.d1); if (C && C.H) { _w1.fromArray(C.H.evaluate(ta)); _w2.fromArray(C.H.evaluate(ta + f)); V.hw.sub(_w2.sub(_w1).divideScalar(f)); } else if (!C) V.hw.sub(_w1.subVectors(E.hips.position, V.g1).divideScalar(d)); const m = V.hw.length() * (E.hk || 1); if (m > 1.2) V.hw.multiplyScalar(1.2 / m); if (shut) V.ho.subVectors(V.h1, E.hips.position); if (V.ho.length() * (E.hk || 1) > 0.12) V.ho.set(0, 0, 0); } }
    if (walks) V.t = V.s = 9;
    E.B.forEach((b, i) => V.p1[i].copy(b.quaternion)); if (E.hips) V.g1.copy(E.hips.position);
    if (V.t < GOON || V.s < CLOSE) { V.t += d; V.s += d; const u = V.t / GOON, g = u < 1 ? V.t * (1 - u) * (1 - u) : 0, z = V.s / CLOSE, h = z < 1 ? 1 - smo(z) : 0;
      E.B.forEach((b, i) => { if (!E.main[i]) return; _w1.copy(V.w[i]).multiplyScalar(g).addScaledVector(V.o[i], h); const l = _w1.length(); if (l > 1e-4) b.quaternion.premultiply(_q1.setFromAxisAngle(_w1.divideScalar(l), l)); }); if (E.hips) E.hips.position.addScaledVector(V.hw, g).addScaledVector(V.ho, h);
      for (let i = 0; i < N; i++) E.D[i].copy(E.B[i].quaternion); if (E.hips) E.hD.copy(E.hips.position); }
    if (d > 1e-4) { E.B.forEach((b, i) => { V.q2[i].copy(V.q1[i]); V.q1[i].copy(b.quaternion); }); if (E.hips) { V.h2.copy(V.h1); V.h1.copy(E.hips.position); } V.d1 = d; V.n++; }
  }
"""
s=s[:i]+new+s[j:]; save('index.mjs',s); print('fifty-one')
