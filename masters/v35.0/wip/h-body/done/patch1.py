E='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc/'
def edit(f, pairs):
    p=E+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1, (f, s.count(a), a[:90]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/faces/body.mjs',[
("   `how`, the chapter's own word for how a body stands at this moment: { stand, sit, walk }",
 """     THE TRUNK GOES WITH THE HEAD (24 Dec 2026, H-BODY; a blind judge of the films: "a head on a swivel": her head came round 48 degrees over a chest that turned 3). See `follow`
   `how`, the chapter's own word for how a body stands at this moment: { stand, sit, walk }"""),
("let T = null, _q, _r, _d, _p, _w, _e, _a, _h, _t, _u, _v, _n, _x, _y, _s;", "let T = null, _q, _r, _d, _p, _w, _e, _a, _h, _t, _u, _v, _n, _x, _y, _s, _hq, _fq, _up;"),
("_x = V(); _y = V(); _s = V(); }", "_x = V(); _y = V(); _s = V(); _hq = Q(); _fq = Q(); _up = new T.Vector3(0, 1, 0); }"),
("if (foot) leg.push({ u, low, foot, su: new T.Quaternion(), sf: new T.Quaternion() }); }", "if (foot) leg.push({ u, low, foot, su: new T.Quaternion(), sl: new T.Quaternion(), sf: new T.Quaternion(), arm: u, fore: low, hand: foot, w: new T.Vector3(), n: new T.Vector3(), ey: -1e9, q: new T.Quaternion() }); }"),
("hp: new T.Vector3(), on: false, st: { k: 0, sway: 0, pin: 0, h: 1, t: -1e9, id: null, seg: null } });", "hp: new T.Vector3(), hq: new T.Quaternion(), neck, nq: new T.Quaternion(), dq: new T.Quaternion(), on: false, st: { k: 0, sway: 0, pin: 0, h: 1, t: -1e9, id: null, seg: null, on: 0, sat: 0, go: 0, f: new Float64Array(6) } });"),
("for (const L of B.leg) { L.foot.quaternion.copy(L.sf); L.u.quaternion.copy(L.su); }", "if (B.nk) { P.head.quaternion.copy(B.dq); B.neck.quaternion.copy(B.nq); } for (const L of B.leg) { L.foot.quaternion.copy(L.sf); L.low.quaternion.copy(L.sl); L.u.quaternion.copy(L.su); }"),
("B.hips.position.copy(B.hp); B.on = false;\n}", """B.hips.position.copy(B.hp); B.hips.quaternion.copy(B.hq); B.on = B.nk = false;
}
/* THE TRUNK GOES WITH THE HEAD. Measured on the same three people (BEAT: 3,112 turns of a head in talk, 1,160 in silence): of a turn past four and a half degrees the chest takes about two thirds (12 to 20 degrees: 0.46 to 0.94 of it; 20 to 35: 0.57 to 0.87; more: 0.63 to 0.94), it starts two to
   eight hundredths of a second after the head, and it is the HIPS that carry it (0.46 to 0.93 of the head's own turn), turning over the feet; of a nod it takes a tenth to three tenths, by the back alone. People made to turn on the spot begin eye, head, chest, hips, feet in that order, tenths of a second from the first to
   the last (Hollands 2022, Ashburn 2014). Our looks had laid the whole of every turn on the neck and the head. So: how far the head stands round over the chest (the take's own and the look's together) is read here, the chest is given its share, the hips the most of that, a little later than the chest and the chest a
   little later than the head; the neck and the head give the same back, so THE HEAD POINTS EXACTLY WHERE IT POINTED and the eyes, aimed after this, at what they were on: only what is under it comes round. The feet stay as they stand, each leg laid back to its own ankle, the knee going a third of the way with the hips. Seated the back alone
   turns, less, over hands that stay; in a car half of that again (`how.head`); walking less still, and the hips go on where they are going. Never in a chapter that does not ask (`how.turn`) */
const FOLLOW = { free: 4.5, share: 0.68, sit: 0.60, walk: 0.45, most: 23, mostSit: 9, mostWalk: 7, hips: 0.72, mostHips: 15, nodFree: 6, nod: 0.22, mostNod: 6 };
const past = (x, z) => { const a = Math.abs(x); return Math.sign(x) * (a - z * Math.tanh(a / z)); };
/* (a follower that never overshoots: the exact course of a critically damped spring over `d` seconds; it is 2 / w behind whatever it follows) */
const near = (f, i, to, w, d) => { const e = Math.exp(-w * d), c = f[i] - to, k = (f[i + 1] + w * c) * d; f[i] = to + (c + k) * e; f[i + 1] = (f[i + 1] - w * k) * e; };
function follow(P, B, W, d, cut) {
  const S = B.st, f = S.f, top = B.spine[B.spine.length - 1], hd = W.head === undefined ? 1 : W.head, step = cut ? 9 : Math.max(0, d) / 0.7; let i = 0; for (const n of ['on', 'sat', 'go']) { const a = [W.stand, W.sit * hd, W.walk][i++] * W.turn; S[n] += Math.max(-step, Math.min(step, a - S[n])); }
  P.head.getWorldQuaternion(_q).multiply(P.headRest); top.b.getWorldQuaternion(_d).multiply(top.r); _e.setFromQuaternion(_d.invert().multiply(_q), 'YXZ'); const all = S.on + S.sat + S.go;
  const C = all > 1e-3 ? lim(FOLLOW.share * (S.on + FOLLOW.sit * S.sat + FOLLOW.walk * S.go) * past(_e.y / D2R, FOLLOW.free), 1e-3 + FOLLOW.most * S.on + FOLLOW.mostSit * S.sat + FOLLOW.mostWalk * S.go) : 0, H = B.leg.length ? lim(C * FOLLOW.hips * S.on, FOLLOW.mostHips) : 0, N = lim(FOLLOW.nod * Math.min(1, all) * past(_e.x / D2R, FOLLOW.nodFree), FOLLOW.mostNod);
  if (cut) { f[0] = C; f[2] = H; f[4] = N; f[1] = f[3] = f[5] = 0; } else if (d > 0) { near(f, 0, C, 18, d); near(f, 2, H, 10, d); near(f, 4, N, 13, d); }
  return Math.abs(f[0]) + Math.abs(f[2]) + Math.abs(f[4]) > 0.05 ? f : null;
}"""),
("(a turn of the world laid on a bone)\n", "(a turn of the world laid on a bone)\nconst asWas = (b, q) => { b.parent.getWorldQuaternion(_p); b.quaternion.copy(_p.invert()).multiply(q); };      // (a bone facing the world as `q` has it)\n"),
("const k = smo(c01(S.k)), sw = b[5] * 0.005 * smo(c01(S.sway)), c = [b[0] * k, b[1] * k, b[2] * k]; for (let j = 0; j < 3; j++) h[j] = lim(h[j] * smo(c01(S.h)) + c[j], MOST[j]) - c[j];\n",
 "const F = W && W.turn ? follow(P, B, W, d, cut) : null, k = smo(c01(S.k)), some = !!b; if (!some) b = NONE; const sw = b[5] * 0.005 * smo(c01(S.sway)), c = [b[0] * k, b[1] * k, b[2] * k]; if (some) for (let j = 0; j < 3; j++) h[j] = lim(h[j] * smo(c01(S.h)) + c[j], MOST[j]) - c[j];\n"),
("  if (Math.abs(c[0]) + Math.abs(c[1]) + Math.abs(c[2]) + Math.abs(b[3] * k) + Math.abs(b[4] * k) + Math.abs(sw) * 100 < 0.01) return;\n  B.hp.copy(B.hips.position);", "  if (!F && Math.abs(c[0]) + Math.abs(c[1]) + Math.abs(c[2]) + Math.abs(b[3] * k) + Math.abs(b[4] * k) + Math.abs(sw) * 100 < 0.01) return;\n  B.hp.copy(B.hips.position); B.hq.copy(B.hips.quaternion);"),
("for (const L of B.leg) { L.su.copy(L.u.quaternion); L.sf.copy(L.foot.quaternion); } B.on = true;", "for (const L of B.leg) { L.su.copy(L.u.quaternion); L.sl.copy(L.low.quaternion); L.sf.copy(L.foot.quaternion); } B.on = true;"),
("""  B.hips.updateWorldMatrix(true, true);
  for (const x of B.sh) { if (pin < 1) { B.hips.getWorldPosition(_n); _r.setFromAxisAngle(_v.set(0, 1, 0), 0.5 * c[1] * D2R);""", """  B.hips.updateWorldMatrix(true, true); if (F) goWith(P, B, F);
  for (const x of B.sh) { if (pin < 1) { B.hips.getWorldPosition(_n); _r.setFromAxisAngle(_v.set(0, 1, 0), (0.5 * c[1] + (F ? 0.5 * (F[0] - F[2]) + F[2] : 0)) * D2R);"""),
("_n.subVectors(_v, _a); _x.copy(_n).normalize(); _n.addScaledVector(_u, -_n.dot(_u));","_n.subVectors(_v, _a); _x.copy(_n).normalize(); if (x.n) _n.copy(x.n); _n.addScaledVector(_u, -_n.dot(_u));      // (`n`: the side a knee bends to, whatever has moved above it)\n "),
("/* the wrist back where the take had it:", """/* the hips turned over the feet, the back the rest of the way, the head left facing as it did */
function goWith(P, B, F) {
  B.nk = true; B.nq.copy(B.neck.quaternion); B.dq.copy(P.head.quaternion); P.head.getWorldQuaternion(_hq); const yc = F[0] * D2R, yh = F[2] * D2R, nod = F[4] * D2R;
  if (Math.abs(yh) > 1e-4) { for (const L of B.leg) { L.foot.getWorldPosition(L.w); L.foot.getWorldQuaternion(L.q); L.u.getWorldPosition(_a); L.low.getWorldPosition(_v); _u.subVectors(L.w, _a).normalize(); L.n.subVectors(_v, _a); L.n.addScaledVector(_u, -L.n.dot(_u)); if (L.n.lengthSq() < 4e-6) L.n.set(0, 0, 1).applyQuaternion(P.group.getWorldQuaternion(_r)); L.n.normalize().applyAxisAngle(_up, 0.33 * yh); } turnW(B.hips, _q.setFromAxisAngle(_up, yh)); B.hips.updateWorldMatrix(false, true);
    for (const L of B.leg) { turnW(L.u, _q.setFromAxisAngle(_up, -0.67 * yh)); L.u.updateWorldMatrix(false, true); hold(L, 1); asWas(L.foot, L.q); L.foot.updateWorldMatrix(false, true); } }
  for (const x of B.spine) x.b.quaternion.multiply(own(x, nod * x.k, (yc - yh) * x.k, 0)); B.spine[0].b.updateWorldMatrix(false, true);
  P.group.getWorldQuaternion(_r); _x.set(1, 0, 0).applyQuaternion(_r); turnW(B.neck, _q.setFromAxisAngle(_up, -0.4 * yc)); turnW(B.neck, _q.setFromAxisAngle(_x, -0.4 * nod)); B.neck.updateWorldMatrix(false, false); asWas(P.head, _hq); P.head.updateWorldMatrix(false, true);
}
/* the wrist back where the take had it:"""),
("const D2R = Math.PI / 180, SHARE", "const NONE = [0, 0, 0, 0, 0, 0], D2R = Math.PI / 180, SHARE"),
])
edit('src/faces/cast.mjs',[
("b = bodyAt(q, t, hear, BO); if (b) bodyLay(THREE, P, b, h, { t: live, id, seg: S.on ? S.seg : 'play', how }); headBeat(P, h); }", "b = bodyAt(q, t, hear, BO), turn = !!(how && how.turn && P.headRest); if (turn && !(P.lkSave && P.lkSave.on)) K.lookSave(P); if (b || turn) bodyLay(THREE, P, b, h, { t: live, id, seg: S.on ? S.seg : 'play', how }); headBeat(P, h); }"),
])
edit('masters/v33.0/parts/c_zface.js',[
("const stance55 = (P) => { const o = { stand: 0, sit: 0, walk: 0 };", "const stance55 = (P) => { const o = { stand: 0, sit: 0, walk: 0, turn: 1 };"),
("for (const n in o) o[n] /= all; return o; };", "for (const n of ['stand', 'sit', 'walk']) o[n] /= all; return o; };"),
])
print('patched')
