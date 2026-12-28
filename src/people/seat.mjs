/* seat.mjs · SEATED HANDS THAT LIE ON THEIR OWN THIGHS (24 Dec 2026). A seated take of a library laid on another body leaves its hands in the air over the legs, or in them. The finale mended that twice: by a lift read off the posed skin, which took a shirt's hem for a leg and held two people's arms up like dolls', and then by places
   for the hands found by hand. Here the LEG is measured and never the cloth: a thigh is as round as its under side says it is (no hem hangs there), so the top of it is known under any shirt, and each hand is brought to 3 mm over it, up or down, at most 13 cm (a library's sit, laid on bodies of ours, had hands 11 and 12 cm deep), as it lies along its own take. Read once, under the curtain, at a moment of the take every 0.6 s (six of them to sixteen).
     seat: true                                                            every seated take they have
     seat: { hands: { Left: { at: [x, y, z], pole: [x, y, z] }, Right: { ... } } }     or places of their own: the wrist's, in the thigh's own frame, and where the elbow points, from their own feet (tools/shoulders.mjs finds them)
   A hand further than 9 cm from the leg is doing something else and is left alone */
import { clipOf } from './gait.mjs';
const CLEAR = 0.003, MOST = 0.13, FAR = 0.09;
export function seatKit(THREE, L) {
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), u = new THREE.Vector3(), t = new THREE.Vector3(), e = new THREE.Vector3(), q = new THREE.Quaternion(), p = new THREE.Quaternion(), { armTo, smo, c01 } = L;
  /* which points of the skin are whose: a hand's and the half of a forearm next to it; a thigh's */
  function points(X) { const m = X.main, g = m.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, n = g.attributes.position.count, B = m.skeleton.bones, of = new Map(); X.arm.forEach((A, i) => { for (const h of [A.hand, ...B.filter(o => { for (let k = o.parent; k; k = k.parent) if (k === A.hand) return true; return false; })]) of.set(h, i * 3); of.set(A.fore, i * 3 + 1); of.set(A.thigh, i * 3 + 2); });
    const W = [[], [], [], [], [], []]; for (let i = 0; i < n; i++) { let k = 0, w = -1; for (let j = 0; j < 4; j++) { const x = sw.getComponent(i, j); if (x > w) { w = x; k = si.getComponent(i, j); } } const o = of.get(B[k]); if (o !== undefined) W[o].push(i); } return W.map((V, o) => { const most = o % 3 === 2 ? 1800 : 260, s = Math.max(1, Math.floor(V.length / most)); return V.filter((_, i) => i % s === 0); }); }
  /* THE SAME POINTS IN LESS OF THE WAIT (28 Dec 2026: nine people who sit in one chapter, two and a half seconds before its film on a phone at a quarter of a desk's speed). A posed point is the sum the engine's own rule makes (main.js applyBoneTransform), number for number, but what each bone brings to it is multiplied out once a moment, not once for every point it holds;
     and how round a leg is at one place is asked once a moment, not once for every point of a hand over it. Where a body's skin is laid out otherwise (movements of its own), three's way */
  function posed(m, V) {
    const g = m.geometry, p = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, sk = m.skeleton; if (g.morphAttributes.position && m.morphTargetInfluences) return { pose() {}, put: (id, t) => m.getVertexPosition(id, t) };
    const at = new Map(), P = [], I = [], K = [], used = new Set(), M = new Float64Array(sk.bones.length * 12), B = m.bindMatrix.elements;
    for (const L of V) for (const id of L) { if (at.has(id)) continue; at.set(id, at.size * 4); const x = p.getX(id), y = p.getY(id), z = p.getZ(id); P.push(B[0] * x + B[4] * y + B[8] * z + B[12], B[1] * x + B[5] * y + B[9] * z + B[13], B[2] * x + B[6] * y + B[10] * z + B[14], B[3] * x + B[7] * y + B[11] * z + B[15]);
      for (let j = 0; j < 4; j++) { const k = sw.getComponent(id, j), b = si.getComponent(id, j); I.push(b * 12); K.push(k); if (k !== 0) used.add(b); } }
    return {
      pose() { for (const b of used) { const a = sk.bones[b].matrixWorld.elements, c = sk.boneInverses[b].elements; for (let r = 0; r < 3; r++) { const u = a[r], v = a[r + 4], w = a[r + 8], o = a[r + 12]; for (let q = 0; q < 4; q++) M[b * 12 + r * 4 + q] = u * c[q * 4] + v * c[q * 4 + 1] + w * c[q * 4 + 2] + o * c[q * 4 + 3]; } } },
      put(id, t) { const e = at.get(id), bx = P[e], by = P[e + 1], bz = P[e + 2], bw = P[e + 3], V = m.bindMatrixInverse.elements; let tx = 0, ty = 0, tz = 0;
        for (let j = e; j < e + 4; j++) { const k = K[j]; if (k === 0) continue; const b = I[j]; tx += (M[b] * bx + M[b + 1] * by + M[b + 2] * bz + M[b + 3] * bw) * k; ty += (M[b + 4] * bx + M[b + 5] * by + M[b + 6] * bz + M[b + 7] * bw) * k; tz += (M[b + 8] * bx + M[b + 9] * by + M[b + 10] * bz + M[b + 11] * bw) * k; }
        const d = 1 / (V[3] * tx + V[7] * ty + V[11] * tz + V[15]); return t.set((V[0] * tx + V[4] * ty + V[8] * tz + V[12]) * d, (V[1] * tx + V[5] * ty + V[9] * tz + V[13]) * d, (V[2] * tx + V[6] * ty + V[10] * tz + V[14]) * d); } };
  }
  function learn(X) {
    if (!X.arm || !X.main || !X.main.isSkinnedMesh || X.arm.some(A => !A.thigh || !A.knee)) return; const o = X.o.seat; if (o.hands && typeof o.hands === 'object') return; X.lap = {}; let V = null, S = null;
    for (const name in X.acts) { if (!/sit|seat/i.test(name)) continue; const C = clipOf(THREE, X, name); if (!C) continue; if (!V) { V = points(X); S = posed(X.main, V); } const keep = C.Q.map(k => k.b.quaternion.clone()), hp = X.hips.position.clone(), N = Math.max(6, Math.min(16, Math.round((C.t1 - C.t0) / 0.6))), R = { N, up: [[], []] };
      for (let k = 0; k < N; k++) { const at = C.t0 + (C.t1 - C.t0) * k / N; for (const x of C.Q) x.b.quaternion.fromArray(x.at.evaluate(at)); if (C.H) X.hips.position.fromArray(C.H.evaluate(at)); X.group.updateMatrixWorld(true); S.pose();
        X.arm.forEach((A, i) => { A.thigh.getWorldPosition(a); A.knee.getWorldPosition(b); u.subVectors(b, a); const len = u.length() || 1; u.divideScalar(len); c.set(0, 1, 0).addScaledVector(u, -u.y).normalize();
          e.crossVectors(c, u); const put = (id) => { S.put(id, t); t.applyMatrix4(X.main.matrixWorld).sub(a); const s = t.dot(u) / len; t.addScaledVector(u, -s * len); return [s, t.length(), t.dot(c), t.dot(e)]; };
          /* the leg's own thickness, a tenth of it at a time, off its under side and its sides; and its top as it is, place by place, but nowhere more than a quarter over that (more is a hem lying on it) */
          const mid = (Z) => Z.sort((x, y) => x - y)[Math.floor(Z.length / 2)], bins = Array.from({ length: 11 }, () => []), MAP = new Map(), cell = (s, x) => Math.round(s / 0.06) * 100 + Math.round(x / 0.02); for (const id of V[i * 3 + 2]) { const [s, r, h, x] = put(id), j = Math.round(s * 10); if (j < 0 || j > 10) continue; if (h < 0.25 * r) bins[j].push(r); if (h > 0) { const n = cell(s, x); MAP.set(n, Math.max(MAP.get(n) || 0, h)); } }
          const r0 = mid(bins.flatMap(Z => Z.length > 3 ? [mid(Z)] : [])) || 0.075, RND = [], round = (s) => { const j = Math.max(3, Math.min(9, Math.round(s * 10))), Z = bins[j]; if (RND[j] === undefined) RND[j] = Math.max(0.045, Math.min(0.12, Z.length > 3 ? mid(Z) : r0)); return RND[j]; };
          const over = (s, x) => { const R0 = round(s); let h = MAP.get(cell(s, x)); if (h == null) h = Math.sqrt(Math.max(0, R0 * R0 - x * x)); return Math.min(h, R0 * 1.25); };
          let least = -9; for (const z of [0, 1]) for (const id of V[i * 3 + z]) { const [s, , h, x] = put(id), R0 = round(s); if (s < 0.25 || s > 1.08 || Math.abs(x) > R0 * 0.95 || h < -1.3 * R0) continue; least = Math.max(least, over(s, x) - h); }      // (how far up the lowest of its points over the leg has to go to be on it)
          R.up[i][k] = least < -FAR ? 0 : Math.min(MOST, CLEAR + least); }); }
      C.Q.forEach((x, i) => x.b.quaternion.copy(keep[i])); X.hips.position.copy(hp); X.group.updateMatrixWorld(true); X.lap[name] = R; }
  }
  function lay(X) {
    const o = X.o.seat; if (!o || !X.arm || !(X.how.sit > 0.01)) return; const w = smo(c01(X.how.sit * 1.2 - 0.2)); if (!(w > 0)) return; X.hips.updateWorldMatrix(true, true);
    if (o.hands && typeof o.hands === 'object') { X.arm.forEach((A, i) => { const h = o.hands[i ? 'Right' : 'Left']; if (!h) return; A.hand.getWorldPosition(a); t.fromArray(h.at); A.thigh.localToWorld(t); a.lerp(t, w); armTo({ up: A.up, fore: A.fore, hand: A.hand }, a, X.group.localToWorld(e.fromArray(h.pole))); }); return; }
    const R = X.lap && X.lap[X.cur]; if (!R) return; const N = R.N, act = X.acts[X.cur], C = clipOf(THREE, X, X.cur), f = (((act.time - C.t0) / (C.t1 - C.t0)) % 1 + 1) % 1 * N, k = Math.floor(f) % N, z = f - Math.floor(f);
    X.arm.forEach((A, i) => { const up = (R.up[i][k] + (R.up[i][(k + 1) % N] - R.up[i][k]) * z) * w; if (Math.abs(up) < 5e-4) return; A.thigh.getWorldPosition(a); A.knee.getWorldPosition(b); u.subVectors(b, a).normalize(); c.set(0, 1, 0).addScaledVector(u, -u.y).normalize(); A.hand.getWorldQuaternion(q); A.hand.getWorldPosition(t).addScaledVector(c, up); A.fore.getWorldPosition(e).addScaledVector(c, up * 0.5); armTo({ up: A.up, fore: A.fore, hand: A.hand }, t, e); A.fore.getWorldQuaternion(p); A.hand.quaternion.copy(p.invert().multiply(q)); A.hand.updateWorldMatrix(false, true); });
  }
  return { learn, lay };
}
