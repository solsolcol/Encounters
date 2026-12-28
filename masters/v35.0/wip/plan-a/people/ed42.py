import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
# a rush goes up as well as along
s=ed(s,"return Math.hypot(_p.x - H.hx, _p.z - H.hz) > 0.5 * v * d; };","return Math.hypot(_p.x - H.hx, _p.y - H.hy, _p.z - H.hz) > 0.5 * v * d; };")
s=ed(s,"S.hx = _p.x; S.hz = _p.z; if (!S.px","S.hx = _p.x; S.hy = _p.y; S.hz = _p.z; if (!S.px")
s=ed(s,"X.hl = { x: 0, z: 0, hx: 0, hz: 0,","X.hl = { x: 0, z: 0, hx: 0, hy: 0, hz: 0,")
# the turn on the spot: the walk's legs, seven tenths of them, and a third of its arms
s=ed(s,"Math.max(0.5 * round, v / 0.25 * 0.55);","Math.max(0.7 * round, v / 0.25 * 0.55);")
s=ed(s,"const M = S.m; S.own = M; S.fits = !S.mine;","const M = S.m; S.own = M; S.fits = !S.mine; S.rd = cut ? round : (S.rd || 0) + (round - (S.rd || 0)) * (1 - Math.exp(-d / 0.12)); const MA = M * (1 - 0.65 * S.rd);      // (whoever comes round on the spot steps round, and his arms hang: a walk's arm thrown ahead over feet that go nowhere is a hand held out to nobody; the sergeant's judge, 25 Dec)")
s=ed(s,"if (!S.mine && Math.abs(M - ww) < 0.004) return; X.did = true;","S.up = X.o.knee && g.tall ? g.tall(ph / D) * M * c01((v - 0.25) / 0.35) : 0; if (!S.mine && Math.abs(M - ww) < 0.004 && Math.abs(MA - ww) < 0.004) return; X.did = true;")
s=ed(s,"const more = M > ww && ww < 0.999 ? (M - ww) / (1 - ww) : 0, less = M < ww ? ww - M : 0, less1 = less, bare = less ? smo(c01((ww - 0.45) / 0.4)) : 0, e1 = less ? Math.min(2, less / Math.max(0.15, 1 - ww)) : 0,","const moreOf = (m) => m > ww && ww < 0.999 ? (m - ww) / (1 - ww) : 0, lessOf = (m) => m < ww ? ww - m : 0, e1Of = (l) => l ? Math.min(2, l / Math.max(0.15, 1 - ww)) : 0, more = moreOf(M), less = lessOf(M), moreA = moreOf(MA), lessA = lessOf(MA), less1 = Math.max(less, lessA), bare = less1 ? smo(c01((ww - 0.45) / 0.4)) : 0, e1 = e1Of(less), e1A = e1Of(lessA),")
s=ed(s,"if (more > 1e-3) q.b.quaternion.slerp(_r, more);\n      else if (less > 1e-3) { _q.copy(_r).invert(); if (bare < 1) pow(_s.copy(q.b.quaternion).multiply(_q), e1);","if (q.arm === undefined) { q.arm = false; for (let b = q.b; b && b !== X.hips; b = b.parent) if (X.arm && X.arm.some(A => b === A.col || b === A.up)) { q.arm = true; break; } } const mq = q.arm ? moreA : more, lq = q.arm ? lessA : less; if (mq > 1e-3) q.b.quaternion.slerp(_r, mq);\n      else if (lq > 1e-3) { _q.copy(_r).invert(); if (bare < 1) pow(_s.copy(q.b.quaternion).multiply(_q), q.arm ? e1A : e1);")
s=ed(s,": C.still(q, _w)).multiply(_q), less), bare); }",": C.still(q, _w)).multiply(_q), lq), bare); }")
# the word for a walk's knee
s=ed(s,"import { clipOf, gaitOf, quick } from './gait.mjs';","import { clipOf, gaitOf, tallOf, quick } from './gait.mjs';")
s=ed(s,"const g = gaitOf(THREE, X, n); if (g) { a = Math.min(a, g.lowA);","const g = gaitOf(THREE, X, n); if (g) { if (X.o.knee) tallOf(THREE, X, n); a = Math.min(a, g.lowA);")
s=ed(s,"\n     arms  [none]    true, or { palm, elbow, gap, swing }:","\n     knee  [none]    true: a walk whose take goes on bent knees goes on straight ones: the hips are carried up over the leg they stand on by as much as that leg is short of straight, moment by moment of the step (gait.mjs tallOf); the feet stay where they are\n     arms  [none]    true, or { palm, elbow, gap, swing }:")
save('index.mjs',s)
g=load('gait.mjs')
g=g.rstrip('\n')+"""
/* HOW MUCH TALLER A WALK MIGHT GO, moment by moment of its round (25 Dec: "he walks on bent knees", said of the sergeant's take in both of two versions; people walk over a leg some ten to fifteen degrees short of straight, an inverted pendulum, highest as the other foot passes): on one foot, how far the hips could go up before that leg is as straight as that; on two, no further than
   the one ahead allows, and gone over to between; smoothed round the whole of it. At most four and a half centimetres. `gait.tall(ph)`: metres at ph (0 to 1) of the round */
export function tallOf(THREE, X, name) {
  const C = clipOf(THREE, X, name), W = C && C.gait; if (!W || !W.pace || W.pace > 2.4) return null; if (W.tall !== undefined) return W.tall; W.tall = null; const legs = new Set([X.hips, ...X.leg.flatMap(l => [l.up, l.fore, l.foot, l.toe])]), Q = C.Q.filter(q => legs.has(q.b)), keep = Q.map(q => q.b.quaternion.clone()), hp = X.hips.position.clone(), h = new THREE.Vector3(), k = new THREE.Vector3(), a = new THREE.Vector3(), U = [];
  const on = (i, ph) => { const [f, t] = W.down[i]; return f < t ? ph >= f && ph < t : ph >= f || ph < t; }, room = (l, share) => { l.up.getWorldPosition(h); l.fore.getWorldPosition(k); l.foot.getWorldPosition(a); const len = (h.distanceTo(k) + k.distanceTo(a)) * share, dx = h.x - a.x, dz = h.z - a.z; return Math.sqrt(Math.max(0, len * len - dx * dx - dz * dz)) - (h.y - a.y); };
  for (let i = 0; i < N; i++) { const ph = i / N, t = C.len * ph; for (const q of Q) C.turn(q, t, q.b.quaternion); if (C.H) C.hipsAt(t, X.hips.position); X.hips.updateWorldMatrix(true, true); const d = [on(0, ph), on(1, ph)]; U.push(d[0] !== d[1] ? Math.max(0, Math.min(0.045, room(X.leg[d[0] ? 0 : 1], 0.986))) : null); }
  Q.forEach((q, i) => q.b.quaternion.copy(keep[i])); X.hips.position.copy(hp); X.hips.updateWorldMatrix(true, true); if (!U.some(v => v != null)) return null;
  for (let i = 0; i < N; i++) if (U[i] == null) { let b = 1, f = 1; while (U[(i - b + N * 2) % N] == null || U[(i - b + N * 2) % N].no) b++; while (U[(i + f) % N] == null || U[(i + f) % N].no) f++; const p = U[(i - b + N * 2) % N], n = U[(i + f) % N]; U[i] = { no: true, v: Math.min(p + (n - p) * b / (b + f), 0.6 * Math.max(p, n)) }; } const V = U.map(v => v.no ? v.v : v), R = V.map((_, i) => { let s = 0, w = 0; for (let j = -4; j <= 4; j++) { const g = Math.exp(-j * j / 5); s += g * V[(i + j + N) % N]; w += g; } return s / w; });
  return (W.tall = (ph) => { const x = ((ph % 1) + 1) % 1 * N, i = Math.floor(x) % N, z = x - Math.floor(x); return R[i] + (R[(i + 1) % N] - R[i]) * z; });
}
"""
save('gait.mjs',g)
f=load('feet.mjs')
f=ed(f,"lead(H[1], U[1], ty * K, sh > 0 ? 10 : 8, d); H[1] = O[0]; U[1] = O[1];","H[1] -= F.tall || 0; lead(H[1], U[1], ty * K, sh > 0 ? 10 : 8, d); F.tall = X.pc && X.con ? (X.pc.up || 0) * K : 0; H[1] = O[0] + F.tall; U[1] = O[1];")
f=ed(f,"F.hip = F.side = F.turn = 0; F.sh = null;","F.hip = F.side = F.turn = F.tall = 0; F.sh = null;")
save('feet.mjs',f)
r=load('arms.mjs')
r=ed(r,"     Only an arm that hangs:","     Whoever wears a jacket has its hem between his hand and his thigh: the wrist hangs outside the widest of it (the sergeant's went in at the back of every swing, a band of cloth across it).\n     Only an arm that hangs:")
r=ed(r,"wide = (a, b) => share(body.filter(z => z[1] > a && z[1] < b && z[0] * sg > 0).map(z => z[0] * sg), 0.86),","wide = (a, b, most = 0.86) => share(body.filter(z => z[1] > a && z[1] < b && z[0] * sg > 0).map(z => z[0] * sg), most),")
r=ed(r,"rh = share(pts.map(p => Math.abs(v.copy(p).sub(hnd).dot(pn))), 0.8);","rh = share(pts.map(p => Math.abs(v.copy(p).sub(hnd).dot(pn))), 0.8), rw = share(arm[i].map(p => { const z = v.copy(p).sub(hnd), y = z.dot(fl); return [y, Math.sqrt(Math.max(0, z.lengthSq() - y * y))]; }).filter(z => z[0] > -Lf * 0.3 && z[0] < Lf * 0.05).map(z => z[1]), 0.6);")
r=ed(r,"thigh: wide(w0 - Lh, w0 + Lf * 0.05), re, rh, s: null }; });","thigh: wide(w0 - Lh, w0 + Lf * 0.05), hem: wide(w0 - Lh * 0.2, w0 + Lf * 0.45, 0.97) + (rw || 0.028), long: Lf, re, rh, s: null }; });")
r=ed(r,"oT = Math.min(oE, Math.max(oE - 0.055, oH)),","oM = Math.asin(clamp((Z.hem - Z.at + 0.004) * one / (Lu + Lf * 0.8), -0.05, 0.22)), oT = Math.max(oM, Math.min(oE, Math.max(oE - 0.055, oH))),")
r=ed(r,"x0 = (Z.thigh + Z.rh) * one + (o.gap ?? 0.015),","x0 = Math.max((Z.thigh + Z.rh) * one + (o.gap ?? 0.015), (Z.hem + 0.004) * one),")
r=ed(r,"Z.re * one, Z.rh * one];","Z.re * one, Z.rh * one, Z.hem * one];")
save('arms.mjs',r); print('forty-two')
