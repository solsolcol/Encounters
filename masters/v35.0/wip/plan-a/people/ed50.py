import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
# (A) what was under way goes on: a leap takes the old movement's speed with it
s=ed(s,"  function rootOf(X, d) {","""  /* A MOVEMENT CUT OFF GOES ON (25 Dec 2026: the sergeant's hand, rising at a metre a second as his talking take came to its end, stood still in one picture and then sank slowly to where the take begins again). The easing holds the pose as it was drawn last and lets go of it by degrees: the place never jumps, but whatever was moving stops dead. So the speed each joint
     had is carried on as well, less what the new take moves it by, and spent in three tenths of a second (what games call inertialization: David Bollo, Gears of War, GDC 2018) */
  const GOON = 0.3, _w1 = new THREE.Vector3(), _w2 = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), rateOf = (a, b, d, out) => { _q1.copy(b).multiply(_q2.copy(a).invert()); const g = _q1.w < 0 ? -1 : 1, l = Math.hypot(_q1.x, _q1.y, _q1.z), k = l > 1e-7 ? g * 2 * Math.atan2(l, g * _q1.w) / (l * d) : 0; return out.set(_q1.x * k, _q1.y * k, _q1.z * k); };
  function goesOn(X, d, cut, was) {
    const E = X.eb; if (!E || !E.B.length) return; const V = X.gon || (X.gon = { n: 0, d1: 0, t: 1, q1: E.B.map(() => new THREE.Quaternion()), q2: E.B.map(() => new THREE.Quaternion()), h1: new THREE.Vector3(), h2: new THREE.Vector3(), w: E.B.map(() => new THREE.Vector3()), hw: new THREE.Vector3() }); if (V.q1.length !== E.B.length) { X.gon = null; return; }
    if (cut || !E.seen) { V.n = 0; V.t = 1; } else if (E.u < 1 && E.u <= was && V.n > 1 && V.d1 > 1e-4) {
      const C = X.cur ? clipOf(THREE, X, X.cur) : null, by = C ? C.by || (C.by = new Map(C.Q.map(q => [q.b, q]))) : null, t = C ? X.acts[X.cur].time : 0, f = 1 / 60, ta = C ? Math.max(C.t0, Math.min(C.t1 - f, t)) : 0; V.t = 0;
      E.B.forEach((b, i) => { const w = V.w[i].set(0, 0, 0); if (!E.main[i]) return; rateOf(V.q2[i], V.q1[i], V.d1, w); const q = by && by.get(b); if (q) { _q3.fromArray(q.at.evaluate(ta)); _q4.fromArray(q.at.evaluate(ta + f)); w.sub(rateOf(_q3, _q4, f, _w1)); } const l = w.length(); if (l > 9) w.multiplyScalar(9 / l); });
      V.hw.set(0, 0, 0); if (E.hips) { V.hw.subVectors(V.h1, V.h2).divideScalar(V.d1); if (C && C.H) { _w1.fromArray(C.H.evaluate(ta)); _w2.fromArray(C.H.evaluate(ta + f)); V.hw.sub(_w2.sub(_w1).divideScalar(f)); } const m = V.hw.length() * (E.hk || 1); if (m > 1.2) V.hw.multiplyScalar(1.2 / m); } }
    if (V.t < GOON) { V.t += d; const u = V.t / GOON, g = u < 1 ? V.t * (1 - u) * (1 - u) : 0; if (g > 0) { E.B.forEach((b, i) => { const l = V.w[i].length(); if (l * g > 1e-4) b.quaternion.premultiply(_q1.setFromAxisAngle(_w1.copy(V.w[i]).divideScalar(l), l * g)); }); if (E.hips) E.hips.position.addScaledVector(V.hw, g); } E.B.forEach((b, i) => E.D[i].copy(b.quaternion)); if (E.hips) E.hD.copy(E.hips.position); }
    if (d > 1e-4) { E.B.forEach((b, i) => { V.q2[i].copy(V.q1[i]); V.q1[i].copy(E.D[i]); }); if (E.hips) { V.h2.copy(V.h1); V.h1.copy(E.hD); } V.d1 = d; V.n++; }
  }
  const _q3 = new THREE.Quaternion(), _q4 = new THREE.Quaternion();
  function rootOf(X, d) {""")
s=ed(s,"rootOf(X, d); LIST.length = 0; LIST.push(X); L.easePeople(d, false, null, c); X.did = true; }","rootOf(X, d); const u0 = X.eb ? X.eb.u : 1; LIST.length = 0; LIST.push(X); L.easePeople(d, false, null, c); if (!X.first) goesOn(X, d, c, u0); X.did = true; }")
save('index.mjs',s)
# (B) the sinking that belongs to the rocking goes with it: the hips go down two centimetres on each leg and up between, every two and a half seconds
r=load('rock.mjs')
r=ed(r,"let off = 0, rests = 0; const par","let off = 0, rise = 0, rests = 0; const par")
r=ed(r,"off += ww * ((p[0] - m.x) * v.x + (p[1] - m.y) * v.y + (p[2] - m.z) * v.z); } }","off += ww * ((p[0] - m.x) * v.x + (p[1] - m.y) * v.y + (p[2] - m.z) * v.z); if (idle) rise -= ww * (1 - share) * ((p[0] - m.x) * upv.x + (p[1] - m.y) * upv.y + (p[2] - m.z) * upv.z); } }")
r=ed(r,"v.copy(side).applyQuaternion(r1.setFromRotationMatrix(M.extractRotation(par.matrixWorld)).invert());","v.copy(side).applyQuaternion(r1.setFromRotationMatrix(M.extractRotation(par.matrixWorld)).invert()); upv.set(0, 1, 0).applyQuaternion(r1);")
r=ed(r,"let m = Math.abs(off - S.off0) * sc / 0.004;","let m = (Math.abs(off - S.off0) + Math.abs(rise - (S.rise0 || 0))) * sc / 0.004;")
r=ed(r,"S.eo = (leapt ? S.eo + S.off0 - off : S.eo || 0) * f; S.off0 = off; off += S.eo;","S.eo = (leapt ? S.eo + S.off0 - off : S.eo || 0) * f; S.off0 = off; off += S.eo; S.er = (leapt ? (S.er || 0) + S.rise0 - rise : S.er || 0) * f; S.rise0 = rise; rise += S.er;")
r=ed(r,"X.hips.position.addScaledVector(v, K * (-(1 - share) * off + leg * WAY / sc));","X.hips.position.addScaledVector(v, K * (-(1 - share) * off + leg * WAY / sc)).addScaledVector(upv, K * rise);")
r=ed(r,"M = new THREE.Matrix4(), fwd = V(),","M = new THREE.Matrix4(), upv = V(), fwd = V(),")
r=ed(r,"chest comes down to two fifths with it.","chest comes down to two fifths with it, and so do the hips' own two centimetres up and down, which are the rocking's: down on each leg and up between them, every two and a half seconds (a judge of the first cut: \"in a longer shot it will look like clockwork\").")
save('rock.mjs',r); print('fifty')
