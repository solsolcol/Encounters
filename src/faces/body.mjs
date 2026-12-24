/* body.mjs · THE BODY OF THE SAME MOMENT (24 Dec 2026, H-ACT). Until Dawn's actors were recorded face and body at once, and so were the people whose faces ours wear (BEAT, Apache-2.0): what their chest, shoulders and hips did in the very second of a line is laid here over whatever take a body is playing, a small turn on top of it
   (a chest about four degrees at the most, a shoulder four, the hips under two centimetres), and taken off again before anything else writes a pose (`bodyBack`, the first thing of a frame: laid last, off first).
     THE SPINE a third at each of its bones, about the person's own axes; the head's own turn gives back what the chest has taken, so head and chest together never turn further than the head alone may (five, six and five degrees)
     THE SHOULDERS by the collar bones alone: the upper arm is given its turn back, so an arm hangs and swings exactly as the take has it
     THE HIPS go from one leg to the other over feet that do not move: each leg turned about its own ankle, each foot turned back flat
     THE HANDS are never posed. Standing or walking, an arm hangs from a shoulder that has moved a centimetre: it is turned at the shoulder alone until the hand is back beside the hips as the take has it (it goes with their sway, and with half of the chest's turn), so a hand beside a thigh stays beside it and the body never leans into an arm. SEATED they lie on something: the wrist stays exactly where the take put it, by the shoulder and the elbow (as a seated arm's lift does it), the hand, its wrist and its fingers untouched
   `how`, the chapter's own word for how a body stands at this moment: { stand, sit, walk } (each 0 to 1; the rest of 1: none of it, nor of the head's own turn: a fall, someone getting up); `head`, how much of the head's own turn is wanted there (absent: all of it; half in a car: Chad's R75, "The necks move and bend too much in the car"). Told nothing, it takes half of the chest and nothing else. A change of it is eased over seven tenths of a second, never across a cut */
const D2R = Math.PI / 180, SHARE = [0.30, 0.35, 0.35], MOST = [5, 6, 5], lim = (x, L) => { const a = Math.abs(x), s = 0.7 * L; return a <= s ? x : Math.sign(x) * (s + 0.3 * L * Math.tanh((a - s) / (0.3 * L))); }, c01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x, smo = (x) => x * x * (3 - 2 * x);
let T = null, _q, _r, _d, _p, _w, _e, _a, _h, _t, _u, _v, _n, _x, _y, _s;
function tools(THREE) { if (T) return; T = THREE; const Q = () => new T.Quaternion(), V = () => new T.Vector3(); _q = Q(); _r = Q(); _d = Q(); _p = Q(); _w = Q(); _e = new T.Euler(); _a = V(); _h = V(); _t = V(); _u = V(); _v = V(); _n = V(); _x = V(); _y = V(); _s = V(); }
/* a bone's bind turn, inverted: a turn laid between it and its inverse is about the person's own axes (forward +z, their left +x, up +y), whatever way the bone's own axes lie */
function restOf(P, b) { let q = null; P.group.traverse(o => { if (q || !o.isSkinnedMesh || !o.skeleton) return; const i = o.skeleton.bones.indexOf(b); if (i >= 0) q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(new T.Matrix4().copy(o.skeleton.boneInverses[i]).invert().premultiply(o.bindMatrix))).invert(); }); return q; }
/* the trunk of a body, found once by the head it carries and the names every one of our rigs has */
export function trunkOf(THREE, P) {
  if (P.trunk !== undefined) return P.trunk; tools(THREE); const neck = P.head && P.head.parent; if (!neck || !P.headRest) return null; P.trunk = null; if (!neck.isBone) return null;
  const up = []; for (let b = neck.parent; b && b.isBone; b = b.parent) { up.push(b); if (/hips|pelvis/i.test(b.name)) break; } if (up.length < 3) return null; const hips = up.pop(), top = up[0], kid = (b, re) => b.children.find(c => c.isBone && (!re || re.test(c.name))) || null;
  const bone = (b, k) => ({ b, r: restOf(P, b), k, s: new T.Quaternion() }), spine = up.reverse().slice(-3).map((b, i, A) => bone(b, A.length === 3 ? SHARE[i] : 1 / A.length)); if (!spine.every(x => x.r)) return null;
  const sh = [], leg = []; for (const sd of ['left', 'right']) {
    const c = top.children.find(o => o.isBone && /shoulder|clav|collar/i.test(o.name) && o.name.toLowerCase().includes(sd)), arm = c && kid(c), fore = arm && kid(arm), hand = fore && kid(fore); if (hand) { const q = bone(c, sd === 'left' ? 1 : -1); if (q.r) sh.push({ ...q, arm, fore, hand, sa: new T.Quaternion(), sf: new T.Quaternion(), w: new T.Vector3() }); }
    const u = hips.children.find(o => o.isBone && /up.?leg|thigh/i.test(o.name) && o.name.toLowerCase().includes(sd)), low = u && kid(u), foot = low && kid(low, /foot|ankle/i); if (foot) leg.push({ u, low, foot, su: new T.Quaternion(), sf: new T.Quaternion() }); }
  return (P.trunk = { hips, spine, sh, leg: leg.length === 2 ? leg : [], hp: new T.Vector3(), on: false, st: { k: 0, sway: 0, pin: 0, h: 1, t: -1e9, id: null, seg: null } });
}
/* taken off: every bone as the pose had it, the last laid first */
export function bodyBack(P) {
  const B = P && P.trunk; if (!B || !B.on) return; for (const L of B.leg) { L.foot.quaternion.copy(L.sf); L.u.quaternion.copy(L.su); } for (const S of B.sh) { S.fore.quaternion.copy(S.sf); S.arm.quaternion.copy(S.sa); S.b.quaternion.copy(S.s); } for (const x of B.spine) x.b.quaternion.copy(x.s); B.hips.position.copy(B.hp); B.on = false;
}
const own = (x, a, b, c) => { _q.setFromEuler(_e.set(a, b, c, 'YXZ')); _d.copy(x.r).multiply(_q).multiply(_r.copy(x.r).invert()); return _d; };      // (a turn of [bow, twist, side] in the bone's own numbers)
const turnW = (b, q) => { b.parent.getWorldQuaternion(_p); _w.copy(_p).invert().multiply(q).multiply(_p); b.quaternion.premultiply(_w); };      // (a turn of the world laid on a bone)
/* laid. `b`: the six of mix.mjs bodyAt; `h`: the head's own turn at this moment, [nod, turn, tilt]: what the chest takes of it is taken out of it here */
export function bodyLay(THREE, P, b, h, o) {
  const B = trunkOf(THREE, P); if (!B) return; bodyBack(P); const S = B.st, W = o.how, aim = W ? [W.stand + 0.7 * W.sit + 0.5 * W.walk, W.stand, W.sit, (W.stand + W.sit + W.walk) * (W.head === undefined ? 1 : W.head)] : [0.5, 0, 0, 1], d = o.t - S.t, cut = S.id !== o.id || S.seg !== o.seg || d < -1e-4 || d > 0.35, f = cut ? 9 : Math.max(0, d) / 0.7; let i = 0; for (const n of ['k', 'sway', 'pin', 'h']) { const a = aim[i++]; S[n] += Math.max(-f, Math.min(f, a - S[n])); } S.t = o.t; S.id = o.id; S.seg = o.seg;
  const k = smo(c01(S.k)), sw = b[5] * 0.005 * smo(c01(S.sway)), c = [b[0] * k, b[1] * k, b[2] * k]; for (let j = 0; j < 3; j++) h[j] = lim(h[j] * smo(c01(S.h)) + c[j], MOST[j]) - c[j];
  if (Math.abs(c[0]) + Math.abs(c[1]) + Math.abs(c[2]) + Math.abs(b[3] * k) + Math.abs(b[4] * k) + Math.abs(sw) * 100 < 0.01) return;
  B.hp.copy(B.hips.position); for (const x of B.spine) x.s.copy(x.b.quaternion); for (const x of B.sh) { x.s.copy(x.b.quaternion); x.sa.copy(x.arm.quaternion); x.sf.copy(x.fore.quaternion); } for (const L of B.leg) { L.su.copy(L.u.quaternion); L.sf.copy(L.foot.quaternion); } B.on = true;
  const pin = smo(c01(S.pin)); for (const x of B.sh) { x.hand.getWorldPosition(x.w); if (pin > 0) x.ey = x.fore.getWorldPosition(_v).y; }
  /* the weight from one leg to the other, over feet that stand */
  if (Math.abs(sw) > 1e-5 && B.leg.length) { P.group.getWorldQuaternion(_r); _x.set(1, 0, 0).applyQuaternion(_r); _y.set(0, 0, 1).applyQuaternion(_r); let hi = 0; for (const L of B.leg) { L.u.getWorldPosition(_a); L.foot.getWorldPosition(_t); hi += 0.5 * (_a.y - _t.y); }
    if (hi > 0.4) { const a = Math.asin(sw / hi); B.hips.parent.getWorldQuaternion(_p); B.hips.parent.getWorldScale(_s); B.hips.position.add(_v.copy(_x).multiplyScalar(sw).applyQuaternion(_p.invert()).divide(_s)); for (const x of B.sh) x.w.addScaledVector(_x, sw * (1 - pin)); B.hips.updateWorldMatrix(true, true); _q.setFromAxisAngle(_y, -a); for (const L of B.leg) { turnW(L.u, _q); L.u.updateWorldMatrix(false, true); } _q.setFromAxisAngle(_y, a); for (const L of B.leg) turnW(L.foot, _q); } }
  for (const x of B.spine) x.b.quaternion.multiply(own(x, c[0] * x.k * D2R, c[1] * x.k * D2R, c[2] * x.k * D2R));
  for (const x of B.sh) { const g = (x.k > 0 ? b[3] : b[4]) * k * D2R; own(x, 0, 0, g * x.k); x.b.quaternion.multiply(_d); x.arm.quaternion.premultiply(_d.invert()); }
  B.hips.updateWorldMatrix(true, true);
  for (const x of B.sh) { if (pin < 1) { B.hips.getWorldPosition(_n); _r.setFromAxisAngle(_v.set(0, 1, 0), 0.5 * c[1] * D2R); x.arm.getWorldPosition(_a); x.hand.getWorldPosition(_h); _x.subVectors(_h, _a).normalize(); _y.copy(x.w).sub(_n).applyQuaternion(_r).add(_n); _y.lerpVectors(_h, _y, 0.92 * (1 - pin)).sub(_a).normalize(); turnW(x.arm, _q.setFromUnitVectors(_x, _y)); x.arm.updateWorldMatrix(false, true); } if (pin > 0) hold(x, pin); }
}
/* the wrist back where the take had it: the shoulder and the elbow, the elbow staying on its own side (c_yfilm.js seatLift's solve) */
function hold(x, pin) {
  x.arm.getWorldPosition(_a); x.fore.getWorldPosition(_v); x.hand.getWorldPosition(_h); _t.copy(_h).lerp(x.w, pin); const A = _v.distanceTo(_a), C = _h.distanceTo(_v), r = Math.min((A + C) * 0.9995, Math.max(Math.abs(A - C) * 1.001, _t.distanceTo(_a))); if (!(A > 1e-4 && C > 1e-4 && r > 1e-4)) return;
  _u.subVectors(_t, _a).normalize(); const co = (A * A + r * r - C * C) / (2 * A * r), si = Math.sqrt(Math.max(0, 1 - co * co)); _n.subVectors(_v, _a); _x.copy(_n).normalize(); _n.addScaledVector(_u, -_n.dot(_u)); if (_n.lengthSq() < 1e-10) return; _n.normalize();
  /* (never lower than the take, or the seat's own lift, has it: a forearm lies along a thigh. Turned up about the line from shoulder to wrist by what is wanting, a fifth of a radian at the most) */
  _s.crossVectors(_u, _n); const wants = x.ey - (_a.y + A * (co * _u.y + si * _n.y)); if (wants > 0 && Math.abs(_s.y) > 0.05) { const th = Math.max(-0.2, Math.min(0.2, wants * pin / (A * si * _s.y))); _n.multiplyScalar(Math.cos(th)).addScaledVector(_s, Math.sin(th)).normalize(); }
  _y.copy(_u).multiplyScalar(co).addScaledVector(_n, si).normalize(); turnW(x.arm, _q.setFromUnitVectors(_x, _y)); x.arm.updateWorldMatrix(false, true);
  x.fore.getWorldPosition(_v); x.hand.getWorldPosition(_h); turnW(x.fore, _q.setFromUnitVectors(_x.subVectors(_h, _v).normalize(), _y.subVectors(_t, _v).normalize())); x.fore.updateWorldMatrix(false, true);
}
