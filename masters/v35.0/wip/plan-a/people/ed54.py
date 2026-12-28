# ed54.py: goesOn reads and lays the hips in the GROUP's own place (a chapter that moves the root under them as two takes cross stands them still: their own bone goes a metre a second meanwhile, and that was carried on alone: the auntie's body, 2 to 8 cm to and fro); and a take that comes round by its own hips, the group put round under it as it ends, is one body going one way (swung)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
rep("h1: v3(), h2: v3(), g1: v3(), w: V3(), hw: v3(), o: V3(), ho: v3(), W: {}, R: {}, T: {} };",
    "h1: v3(), h2: v3(), g1: v3(), w: V3(), hw: v3(), o: V3(), ho: v3(), W: {}, R: {}, T: {}, m: new THREE.Matrix4(), i: new THREE.Matrix4() };      /* (the hips by where they are under the group, in metres: a chapter that moves the root under them as two takes cross stands them still) */")
rep("    if (cut || !E.seen) { V.n = 0; V.t = V.s = 9; } const walks",
    "    if (cut || !E.seen) { V.n = 0; V.t = V.s = 9; } if (E.hips) _h0.copy(E.hips.position).applyMatrix4(chainOf(X, V.m)); const walks")
rep("if (E.hips) { V.hw.subVectors(V.h1, V.h2).divideScalar(V.d1); if (C && C.H) { _w1.fromArray(C.H.evaluate(ta)); _w2.fromArray(C.H.evaluate(ta + f)); V.hw.sub(_w2.sub(_w1).divideScalar(f)); } else if (!C) V.hw.sub(_w1.subVectors(E.hips.position, V.g1).divideScalar(d)); const m = V.hw.length() * (E.hk || 1); if (m > 1.2) V.hw.multiplyScalar(1.2 / m); V.ho.set(0, 0, 0); if (!leapt) V.ho.subVectors(V.h1, shut ? E.hips.position : V.g1); if (V.ho.length() * (E.hk || 1) > 0.12) V.ho.set(0, 0, 0); } }",
    "if (E.hips) { V.hw.subVectors(V.h1, V.h2).divideScalar(V.d1); if (C && C.H) { _w1.fromArray(C.H.evaluate(ta)).applyMatrix4(V.m); _w2.fromArray(C.H.evaluate(ta + f)).applyMatrix4(V.m); V.hw.sub(_w2.sub(_w1).divideScalar(f)); } else if (!C) V.hw.sub(_w1.subVectors(_h0, V.g1).divideScalar(d)); const m = V.hw.length(); if (m > 1.2) V.hw.multiplyScalar(1.2 / m); V.ho.set(0, 0, 0); if (!leapt) V.ho.subVectors(V.h1, shut ? _h0 : V.g1); if (V.ho.length() > 0.12) V.ho.set(0, 0, 0); } }")
rep("    E.B.forEach((b, i) => V.p1[i].copy(b.quaternion)); if (E.hips) V.g1.copy(E.hips.position);\n",
    "    E.B.forEach((b, i) => V.p1[i].copy(b.quaternion)); if (E.hips) V.g1.copy(_h0);\n")
rep("if (E.hips) E.hips.position.addScaledVector(V.hw, g).addScaledVector(V.ho, h);\n",
    "if (E.hips) { _h0.addScaledVector(V.hw, g).addScaledVector(V.ho, h); E.hips.position.copy(_w1.copy(_h0).applyMatrix4(V.i.copy(V.m).invert())); }\n")
rep("if (E.hips) { V.h2.copy(V.h1); V.h1.copy(E.hips.position); } V.d1 = d; V.n++; }",
    "if (E.hips) { V.h2.copy(V.h1); V.h1.copy(_h0); } V.d1 = d; V.n++; }")
rep("_q4 = new THREE.Quaternion(), turnFrom = ", "_q4 = new THREE.Quaternion(), _h0 = new THREE.Vector3(), turnFrom = ")
# the same body the same way
rep("  function rootOf(X, d) {",
"""  /* A TAKE THAT COMES ROUND BY ITS OWN HIPS (25 Dec 2026, chapter 5's medium: half a turn on his own feet, the group put round under him in the picture it ends): group and hips leap by as much, one against the other, and nobody has moved. Eased apart, the one half a turn this way and the other half a turn that, he went the whole way round again when he had
     come round already (Chad's own words of it, v5.30: "a double spin after he turns around"). So what is remembered of the two is moved with them, as `rebase` does for a place */
  const chainOf = (X, M) => { M.identity(); for (const o of X.over) { if (o.matrixAutoUpdate) o.updateMatrix(); M.multiply(o.matrix); } return M; }, hipsWay = (X) => { _p.subVectors(X.leg[0].up.position, X.leg[1].up.position).applyQuaternion(X.hips.quaternion).transformDirection(chainOf(X, _m4)); return Math.atan2(_p.x, _p.z); };
  function swung(X, d, cut) {
    if (!X.leg) return; const S = X.sw || (X.sw = { y: 0, f: 0, on: false, m: new THREE.Matrix4(), t: new THREE.Matrix4(), q: new THREE.Quaternion() }), E = X.eb, y = X.group.rotation.y, f = hipsWay(X), dy = L.angDiff(S.y, y);
    if (!cut && S.on && E && E.seen && Math.abs(dy) > 1 && Math.abs(L.angDiff(0, dy + L.angDiff(S.f, f))) < 0.4 * Math.abs(dy)) {
      const T = S.t.copy(S.m).invert().multiply(_m4.makeRotationY(-dy)).multiply(S.m), R = S.q.setFromRotationMatrix(_m4.extractRotation(T)), h = E.hips ? E.B.indexOf(E.hips) : -1, V = X.gon, un = (o) => o.premultiply(R).multiply(_q.copy(R).invert());
      E.yS += dy; E.yD += dy; if (X.trn && X.trn.was != null) X.trn.was = y; if (h >= 0) { E.hS.applyMatrix4(T); E.hD.applyMatrix4(T); E.hO.applyQuaternion(R); E.S[h].premultiply(R); E.D[h].premultiply(R); un(E.O[h]); if (V && V.B === E.B) { for (const q of [V.q1[h], V.q2[h], V.p1[h]]) q.premultiply(R); V.w[h].applyQuaternion(R); V.o[h].applyQuaternion(R); } }
      if (V && V.B === E.B) for (const v of [V.h1, V.h2, V.g1, V.hw, V.ho]) v.applyAxisAngle(_e.set(0, 1, 0), -dy); }
    S.y = y; S.f = f; chainOf(X, S.m); S.on = true;
  }
  function rootOf(X, d) {""")
rep("if (!X.first) { rushes(X, d, c); held(X, d, c); } softly(X, d, c);", "if (!X.first) { rushes(X, d, c); held(X, d, c); swung(X, d, c); } softly(X, d, c);")
open(p,'w',encoding='utf-8').write(s); print('ed54')
