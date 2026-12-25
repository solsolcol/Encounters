# patch3.py (after patch2.py): THE STANCE (24 Dec 2026, H-BODY): the weight on one leg, hands held in fear, arms in, the turn read against the take's own mean
E='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc/'
def edit(p,R):
    s=open(E+p,encoding='utf-8').read()
    for i,(a,b) in enumerate(R): assert s.count(a)==1,(p,i,s.count(a),a[:90]); s=s.replace(a,b)
    open(E+p,'w',encoding='utf-8').write(s)
edit('src/faces/body.mjs',[
# --- the state
("on: 0, sat: 0, go: 0, arm: 0, f: new Float64Array(6) } });","on: 0, sat: 0, go: 0, arm: 0, held: 0, stand: 0, f: new Float64Array(6), r: new Float64Array(4), dn: new Float64Array(4) } });"),
("sh.push({ ...q, arm, fore, hand, sa: new T.Quaternion(), sf: new T.Quaternion(), w: new T.Vector3() });","sh.push({ ...q, arm, fore, hand, sa: new T.Quaternion(), sf: new T.Quaternion(), sh: new T.Quaternion(), w: new T.Vector3() });"),
("for (const S of B.sh) { S.fore.quaternion.copy(S.sf);","for (const S of B.sh) { S.hand.quaternion.copy(S.sh); S.fore.quaternion.copy(S.sf);"),
("x.sa.copy(x.arm.quaternion); x.sf.copy(x.fore.quaternion); }","x.sa.copy(x.arm.quaternion); x.sf.copy(x.fore.quaternion); x.sh.copy(x.hand.quaternion); }"),
# --- the turn, read against the take's mean
("""how far the head stands round over the chest (the take's own and the look's together) is read here,""","""how far the head stands round over the chest the take holds ON THE WHOLE is read here (its mean: `meanOf`; read against the chest of the very instant, two thirds of every slow turn a take makes were taken back, and a clerk who used to bring his chest round as he talks stood square: a blind judge saw it), of a nod only what is more than the take's own,"""),
("""function follow(P, B, W, d, cut, bow) {
  const S = B.st, f = S.f, top = B.spine[B.spine.length - 1],""","""/* which way a take's chest faces and how its head nods, on the whole: twelve moments of it, from its own keys, once ([turn, nod] in the person's own axes, in degrees). A take with no such keys: null */
function meanOf(P, B, id) {
  const M = B.mean || (B.mean = {}); if (M[id] !== undefined) return M[id]; const A = id && P.acts && P.acts[id], c = A && (A.getClip ? A.getClip() : A); if (!c || !c.tracks || !(c.duration > 0)) return (M[id] = null);
  const top = B.spine[B.spine.length - 1], L = []; for (let b = P.head; b; b = b.parent) { const k = c.tracks.find(k => k.name === b.name + '.quaternion'); L.unshift({ b, i: k ? k.createInterpolant(new Float32Array(4)) : null }); if (b === B.hips) break; } if (!L[0].i || L[0].b !== B.hips) return (M[id] = null);
  const q0 = P.group.getWorldQuaternion(new T.Quaternion()).invert().multiply(B.hips.parent.getWorldQuaternion(new T.Quaternion())), q = new T.Quaternion(), r = new T.Quaternion(), e = new T.Euler(); let y = 0, n = 0;
  for (let j = 0; j < 12; j++) { q.copy(q0); for (const x of L) { if (x.i) { const v = x.i.evaluate(c.duration * j / 12); r.set(v[0], v[1], v[2], v[3]).normalize(); } else r.copy(x.b.quaternion); q.multiply(r); if (x.b === top.b) y += e.setFromQuaternion(r.copy(q).multiply(top.r), 'YXZ').y / 12; } n += e.setFromQuaternion(q.multiply(P.headRest), 'YXZ').x / 12; }
  return (M[id] = [y / D2R, n / D2R]);
}
function follow(P, B, W, d, cut, bow, take, stood) {
  const S = B.st, f = S.f, top = B.spine[B.spine.length - 1],"""),
("""P.head.getWorldQuaternion(_q).multiply(P.headRest); top.b.getWorldQuaternion(_d).multiply(top.r); _e.setFromQuaternion(_d.invert().multiply(_q), 'YXZ'); const all = S.on + S.sat + S.go;
  const C =""","""const all = S.on + S.sat + S.go, m = meanOf(P, B, take), R = S.r; P.head.getWorldQuaternion(_q).multiply(P.headRest);
  let ny, nx; if (m) { _e.setFromQuaternion(P.group.getWorldQuaternion(_d).invert().multiply(_q), 'YXZ'); if (cut || !S.seen) { R[0] = m[0]; R[2] = m[1]; R[1] = R[3] = 0; } else if (d > 0) { near(R, 0, m[0], 7, d); near(R, 2, m[1], 7, d); } S.seen = true; ny = _e.y / D2R - R[0]; nx = _e.x / D2R - R[2]; } else { top.b.getWorldQuaternion(_d).multiply(top.r); _e.setFromQuaternion(_d.invert().multiply(_q), 'YXZ'); ny = _e.y / D2R; nx = _e.x / D2R; S.seen = false; }
  const C ="""),
("lim(FOLLOW.share * (S.on + FOLLOW.sit * S.sat + FOLLOW.walk * S.go) * past(_e.y / D2R, FOLLOW.free),","lim(FOLLOW.share * (S.on + FOLLOW.sit * S.sat + FOLLOW.walk * S.go) * past(ny, FOLLOW.free),"),
("past(_e.x / D2R, FOLLOW.nodFree), FOLLOW.mostNod)","past(nx, FOLLOW.nodFree), FOLLOW.mostNod)"),
("  return Math.abs(f[0]) + Math.abs(f[2]) + Math.abs(f[4]) > 0.05 ? f : null;","  return stood || B.leg.some(L => L.step >= 0 || L.yw) || Math.abs(f[0]) + Math.abs(f[2]) + Math.abs(f[4]) > 0.05 ? f : null;"),
("const S = B.st, f = S.f, top = B.spine[B.spine.length - 1], hd = W.head === undefined ? 1 : W.head, step = cut ? 9 : Math.max(0, d) / 0.7; let i = 0; for (const n of ['on', 'sat', 'go']) { const a = [W.stand, W.sit * hd, W.walk][i++] * W.turn; S[n] += Math.max(-step, Math.min(step, a - S[n])); }\n","const S = B.st, f = S.f, top = B.spine[B.spine.length - 1];\n"),
("function follow(P, B, W, d, cut, bow, take, stood) {","/* how much of them stands, sits and walks, each eased over seven tenths of a second, whole on a cut */\nfunction stands(S, W, d, cut) { const hd = W.head === undefined ? 1 : W.head, step = cut ? 9 : Math.max(0, d) / 0.7; let i = 0; for (const n of ['on', 'sat', 'go']) { const a = [W.stand, W.sit * hd, W.walk][i++] * W.turn; S[n] += Math.max(-step, Math.min(step, a - S[n])); } }\nfunction follow(P, B, W, d, cut, bow, take, stood) {"),
("leg.push({ u, low, foot,","leg.push({ yw: 0, y0: 0, y1: 0, step: -1, k: sd === 'left' ? 1 : -1, u, low, foot,"),
# --- a frame
("const F = W && W.turn ? follow(P, B, W, d, cut, o.bow || 0) : null, k = smo(c01(S.k)),","""if (W && W.turn) stands(S, W, d, cut); const up = W && W.turn ? c01(W.stand - 1.5 * W.walk) : 0, at = (() => { const a = W && W.turn ? c01((W.stand - 0.72) / 0.28) : 0, r = cut ? 9 : Math.max(0, d); return smo(S.stand += Math.max(-r / 0.45, Math.min(r / 1.4, a - S.stand))); })(), leg = (o.leg || 0) * at, back = (o.back || 0) * at, stood = B.leg.length && Math.abs(leg) + Math.abs(back) > 0.004;      // (`leg`: how much of their weight is on one leg, their left +; `back`: how far it has gone back, in centimetres: come to over a second and a half once they stand, given up in under half of one before they step)
  { const a = o.arms && o.held > 0.25 ? up * smo(c01((o.held - 0.25) / 0.2)) : 0, r = cut ? 9 : Math.max(0, d); S.held += Math.max(-r / 0.35, Math.min(r / 1.1, a - S.held)); }
  const F = W && W.turn ? follow(P, B, W, d, cut, o.bow || 0, o.take, stood) : null, k = smo(c01(S.k)),"""),
("(W.stand > 0.01 || S.arm > 0.01))","(W.stand > 0.01 || S.arm > 0.01 || S.held > 0.01))"),
("  const pin = smo(c01(S.pin)); for (const x of B.sh)","  const hw = smo(c01(S.held)); if (hw > 0.002) clasp(P, B, o.arms, hw);\n  const pin = smo(c01(S.pin)); for (const x of B.sh)"),
("  B.hips.updateWorldMatrix(true, true); if (F) goWith(P, B, F);","  B.hips.updateWorldMatrix(true, true); if (F) { goWith(P, B, F, stood ? leg : 0, stood ? back : 0, cut ? 9 : Math.max(0, d), at, o.level ? 0 : STANCE.shoulders); if (stood) for (const x of B.sh) x.w.addScaledVector(B.by, 1 - pin); }"),
("  if (W && W.turn && o.hang) {","  if (hw > 0.002) part(P, B, b, hw * k);\n  if (W && W.turn && o.hang) {"),
("if (S.arm > 0.01) hang(P, B, b, o, smo(c01(S.arm))); }","if (S.arm > 0.01 && hw < 0.998) hang(P, B, b, o, smo(c01(S.arm)) * (1 - hw)); }"),
# --- how an arm hangs: in, not out
("(our takes hang the arm turned in: bent on the hinge alone, his hand came to rest before his lap; people's hang 6 to 9 cm outside the shoulder), and the wrist,","(a little in: her takes hold her upper arms 8 to 18 degrees off her sides, and a bent arm out there is a doll's, set down; a hanging arm is brought in to `aside` degrees, as near as their own clothes let it), and the wrist,"),
("_y.set(-0.14 * x.k, 0, 1).applyQuaternion(_hq); _y.addScaledVector(_u, -_y.dot(_u)); const roll","_y.set(-Math.tan((o.inward ?? 12) * D2R) * x.k, 0, 1).applyQuaternion(_hq); _y.addScaledVector(_u, -_y.dot(_u)); const roll"),
("out = w * (b[j + 2] + 0.13 * rest) * x.k;","out = w * (Math.min(6, b[j + 2]) - 0.85 * Math.max(0, Math.asin(Math.max(-1, Math.min(1, x.fore.getWorldPosition(_v).sub(x.arm.getWorldPosition(_a)).normalize().dot(_x.set(x.k, 0, 0).applyQuaternion(_hq))))) / D2R - (o.aside ?? 8))) * x.k;"),
# --- the stance itself, in the same step as the turn
("""/* the hips turned over the feet, the back the rest of the way, the head left facing as it did */
function goWith(P, B, F) {
  B.nk = true; B.nq.copy(B.neck.quaternion); B.dq.copy(P.head.quaternion); P.head.getWorldQuaternion(_hq); const yc = F[0] * D2R, yh = F[2] * D2R, nod = F[4] * D2R;
  if (Math.abs(yh) > 1e-4) {""","""/* HOW THEY STAND (24 Dec 2026, H-BODY; the judge: "both shoulders level, a square block with both arms hanging alike"). Our takes stand dead square. The three people our faces are (BEAT, 15 minutes of them on their feet) have the hips to one side of their feet nearly always (8.7, 4.0 and 4.2 cm at the median), the pelvis 4.9, 4.3 and
   4.4 degrees higher over the leg they stand on, that knee straight (3) and the free one bent (12, 6, 21), the shoulders 2.1, 2.1 and 4.4 degrees off level the other way. `STANCE`: that, for the whole of the weight on one leg; `back`: the hips back over the heels (fear). The feet do not move: the hips are let down by the little the straight leg asks, what the take itself already leans is part of it (a clerk's stood 4 cm to one side, and the two together bent his free knee by 44); each leg
   laid back to its own ankle; the back leans the other way, and the head, as ever, is left facing as it did */
const STANCE = { side: 0.040, pelvis: 4.4, shoulders: 2.6 };
/* the hips turned over the feet, the back the rest of the way, the head left facing as it did */
/* A FOOT GOES TOO, on a look that takes the hips round (24 Dec 2026, H-BODY): the foot on the side they turn to opens after the hips, four tenths of a second behind the head as people's does (Ashburn 2014: head 0.53 s, shoulders 0.54, hips 0.73, the first foot 0.93), the other a third of the way where the hips go far; each lifted a little and set down, on its own heel, never slid; and back
   again when they look back. `gone`: how far a foot is lifted now */
function feetGo(B, yh, at, d) {
  for (const L of B.leg) { const lead = L.k * yh > 0, want = at > 0.6 && Math.abs(yh) > 8 ? (lead ? 1.05 : Math.abs(yh) > 11 ? 0.4 : 0) * yh : 0;
    if (d > 1) { L.yw = want; L.step = -1; } else if (L.step < 0) { if (Math.abs(want - L.yw) > 4.5 && !B.leg.some(o => o !== L && o.step >= 0 && o.step < 0.7)) { L.step = 0; L.y0 = L.yw; L.y1 = want; } }
    if (L.step >= 0) { L.y1 += Math.max(-60 * d, Math.min(60 * d, want - L.y1)); L.step = Math.min(1, L.step + Math.max(0, d) / 0.42); L.yw = L.y0 + (L.y1 - L.y0) * smo(L.step); L.up = 0.016 * Math.sin(Math.PI * L.step); if (L.step >= 1) L.step = -1; } else L.up = 0; }
}
function goWith(P, B, F, leg, back, d, at, tilt) {
  B.nk = true; B.nq.copy(B.neck.quaternion); B.dq.copy(P.head.quaternion); P.head.getWorldQuaternion(_hq); const yc = F[0] * D2R, yh = F[2] * D2R, nod = F[4] * D2R, ro = STANCE.pelvis * leg * D2R, stood = leg !== 0 || back !== 0; feetGo(B, F[2], at, d); const foot = B.leg.some(L => L.step >= 0 || Math.abs(L.yw) > 0.05);
  if (Math.abs(yh) > 1e-4 || stood || foot) {"""),
("""turnW(B.hips, _q.setFromAxisAngle(_up, yh)); B.hips.updateWorldMatrix(false, true);
    for (const L of B.leg) {""","""if (stood) { P.group.getWorldQuaternion(_r); const D = B.st.dn, o = B.hips.getWorldPosition(_a).sub(_v.addVectors(B.leg[0].w, B.leg[1].w).multiplyScalar(0.5)).dot(_x.set(1, 0, 0).applyQuaternion(_r)); if (d > 1) { D[2] = o; D[3] = 0; } else if (d > 0) near(D, 2, o, 1.4, d); B.by.set(STANCE.side * leg - D[2] * Math.min(1, 2 * Math.abs(leg)), 0, -0.01 * back).applyQuaternion(_r); turnW(B.hips, _q.setFromAxisAngle(_y.set(0, 0, 1).applyQuaternion(_r), ro)); } if (Math.abs(yh) > 1e-4) turnW(B.hips, _q.setFromAxisAngle(_up, yh)); B.hips.updateWorldMatrix(false, true);
    if (stood) { let dn = 0; for (const L of B.leg) { L.u.getWorldPosition(_a); L.low.getWorldPosition(_v); L.foot.getWorldPosition(_h); const R = (_v.distanceTo(_a) + _h.distanceTo(_v)) * 0.9985, x = _a.x + B.by.x - L.w.x, z = _a.z + B.by.z - L.w.z; dn = Math.max(dn, _a.y - L.w.y - Math.sqrt(Math.max(0, R * R - x * x - z * z))); } const D = B.st.dn; dn = Math.min(0.03, dn); if (d > 1) { D[0] = dn; D[1] = 0; } else if (d > 0) near(D, 0, dn, 16, d); B.by.y = -D[0]; B.hips.parent.getWorldQuaternion(_p); B.hips.parent.getWorldScale(_s); B.hips.position.add(_v.copy(B.by).applyQuaternion(_p.invert()).divide(_s)); B.hips.updateWorldMatrix(false, true); }
    for (const L of B.leg) {"""),
("L.n.normalize().applyAxisAngle(_up, 0.33 * yh);","L.n.normalize().applyAxisAngle(_up, 0.33 * yh + 0.4 * L.yw * D2R);"),
("hold(L, 1); asWas(L.foot, L.q);","if (L.up) L.w.y += L.up; hold(L, 1); if (L.yw) L.q.premultiply(_q.setFromAxisAngle(_up, L.yw * D2R)); asWas(L.foot, L.q);"),
("x.b.quaternion.multiply(own(x, nod * x.k, (yc - yh) * x.k, 0)); B.spine[0].b.updateWorldMatrix(false, true);","x.b.quaternion.multiply(own(x, nod * x.k, (yc - yh) * x.k, -(ro + tilt * leg * D2R) * x.k)); B.spine[0].b.updateWorldMatrix(false, true);"),
("turnW(B.neck, _q.setFromAxisAngle(_x, -0.4 * nod)); B.neck.updateWorldMatrix(false, false);","turnW(B.neck, _q.setFromAxisAngle(_x, -0.4 * nod)); if (leg) turnW(B.neck, _q.setFromAxisAngle(_y.set(0, 0, 1).applyQuaternion(_r), 0.4 * tilt * leg * D2R)); B.neck.updateWorldMatrix(false, false);"),
("hp: new T.Vector3(), hq: new T.Quaternion(), neck,","hp: new T.Vector3(), hq: new T.Quaternion(), by: new T.Vector3(), neck,"),
# --- held hands
("/* the wrist back where the take had it:","""/* HANDS HELD, IN FEAR (24 Dec 2026, H-BODY; the judge: "the hands never come in ... a frightened person's arms come in across the body"; BEAT's three in fear hold theirs 7 to 18 cm further in, the elbows 42 to 63 degrees further bent). No hand is posed by code (Chad's R17, R35 to R37): the arms are A TAKE OF THEIR OWN, laid from the collar bones down over whatever
   take the body stands in: `arms`, the chapter's own word for one of the person's takes ({ take, at: its second, back, out, turn, bend: how many degrees its upper arms are let down, stand off the sides and turn in on their own length, and the elbows bend further: so that the forearms clear her shirt, measured on her skin; one number, or [left, right] }): hers is the first instant of Cry_Seated, one hand laid over the other low before her, every joint from the shoulder to the hand as that take has it. It comes over a second and goes in a third of one.
   What the performer's own arm does on a word takes that one hand off the other (`part`): out a little, then up, and back */
function clasp(P, B, H, w) {
  if (B.heldBy !== H) { B.heldBy = H; const of = (v, k) => Array.isArray(v) ? v[k > 0 ? 0 : 1] : v || 0, A = P.acts && P.acts[H.take], c = A && (A.getClip ? A.getClip() : A), top = B.spine[B.spine.length - 1], at = (b) => { const k = c.tracks.find(k => k.name === b.name + '.quaternion'); if (!k) return null; const v = k.createInterpolant(new Float32Array(4)).evaluate(H.at || 0); return new T.Quaternion(v[0], v[1], v[2], v[3]).normalize(); };
    B.held = c ? B.sh.map(x => { const s = at(x.b), a = at(x.arm), f = at(x.fore), h = at(x.hand); if (!s || !a || !f || !h) return null; const X = new T.Vector3(1, 0, 0), Z = new T.Vector3(0, 0, 1), q = new T.Quaternion().setFromAxisAngle(Z, of(H.out, x.k) * x.k * D2R).multiply(new T.Quaternion().setFromAxisAngle(X, of(H.back, x.k) * D2R)); q.premultiply(top.r).multiply(new T.Quaternion().copy(top.r).invert()); a.premultiply(q.premultiply(new T.Quaternion().copy(s).invert()).multiply(s)); if (H.turn) a.multiply(new T.Quaternion().setFromAxisAngle(x.fore.position.clone().normalize(), of(H.turn, x.k) * x.k * D2R)); if (H.bend) { if (!B.hinge) B.hinge = B.sh.map(y => hingeOf(P, y)); const G = B.hinge[B.sh.indexOf(x)]; if (G) f.premultiply(new T.Quaternion().setFromAxisAngle(G, of(H.bend, x.k) * D2R)); } return { s, a, f, h }; }) : []; }
  /* (and they hang by their own weight: a chest that bows does not carry them back into her) */
  const top = B.spine[B.spine.length - 1]; P.group.getWorldQuaternion(_r); _e.setFromQuaternion(_d.copy(_r).invert().multiply(top.b.getWorldQuaternion(_p)).multiply(top.r), 'YXZ'); const bow = Math.max(-0.2, Math.min(0.9, _e.x - 0.05)) * w; _x.set(1, 0, 0).applyQuaternion(_r);
  for (let i = 0; i < B.sh.length; i++) { const x = B.sh[i], h = B.held[i]; if (!h) continue; x.b.quaternion.slerp(h.s, w); x.arm.quaternion.slerp(h.a, w); x.fore.quaternion.slerp(h.f, w); x.hand.quaternion.slerp(h.h, w); x.b.updateWorldMatrix(false, true); turnW(x.arm, _q.setFromAxisAngle(_x, -bow)); x.arm.updateWorldMatrix(false, true); }
}
function part(P, B, b, w) {
  if (!B.hinge) { if (!P.acts) return; B.hinge = B.sh.map(x => hingeOf(P, x)); }
  for (let i = 0; i < B.sh.length; i++) { const x = B.sh[i], G = B.hinge[i], s = Math.max(0, b[x.k > 0 ? 6 : 9] - 4) * w; if (!G || s < 0.05) continue; x.fore.quaternion.premultiply(_q.setFromAxisAngle(G, 0.75 * Math.max(0, s - 3) * D2R)); x.arm.getWorldPosition(_a); x.fore.getWorldPosition(_v); _u.subVectors(_v, _a).normalize(); turnW(x.arm, _q.setFromAxisAngle(_u, -Math.min(56, 2.4 * s) * x.k * D2R)); x.arm.updateWorldMatrix(false, true); }
}
/* the wrist back where the take had it:"""),
("  for (const x of B.sh) { const g = (x.k > 0 ? b[3] : b[4]) * k * D2R;","  for (const x of B.sh) { const g = ((x.k > 0 ? b[3] : b[4]) * (1 - 0.5 * hw) + (x.k > 0 ? b[4] : b[3]) * 0.5 * hw) * k * D2R;      // (hands that hold one another rise together)\n   "),
])
edit('src/faces/mix.mjs',[
("""terrified: [4.3, 4.6, 30, 6], frightened: [3.0, 3.4, 20, 4], uneasy: [1.4, 1.2, 8, 1], sick: [0.6, 3.0, 12, 2], 'near tears': [-0.4, 3.2, 6, 1], hurt: [-0.3, 2.6, 6, 1], ashamed: [-1.0, 3.2, 0, 0], tired: [-1.3, 2.0, -4, 0], relieved: [-1.4, -0.6, -3, 0], concerned: [0.3, 1.0, 5, 1] };""",
"""terrified: [6.0, 4.6, 30, 6, 3.0, 1], frightened: [4.6, 3.4, 20, 4, 2.5, 1], uneasy: [3.0, 1.2, 8, 1, 1.6, 1], sick: [0.6, 3.0, 12, 2, 0.8, 1], 'near tears': [-0.4, 3.2, 6, 1, 0.5, 1], hurt: [-0.3, 2.6, 6, 1, 0.5, 0.8], ashamed: [-1.0, 3.2, 0, 0, 0, 0.8], tired: [-1.3, 2.0, -4, 0, 0, 0], relieved: [-1.4, -0.6, -3, 0, 0, 0], concerned: [0.6, 1.0, 5, 1, 0.4, 0.6] };"""),
("for (let i = 0; i < 4; i++) out[i] = out[i] * (1 - w) + (c ? c[i] * (m.k ?? 1) * (P.carry ?? 1) : 0) * w; } return out; }","""for (let i = 0; i < 6; i++) out[i] = out[i] * (1 - w) + (c ? c[i] * (i === 5 ? 1 : (m.k ?? 1) * (P.carry ?? 1)) : 0) * w; } return out; }
/* WHICH LEG THEIR WEIGHT IS ON (24 Dec 2026, H-BODY): from -1 (all of it on their right) to 1. People change it WHERE THE TALK TURNS, five times oftener than within a turn: 0.27 times at every change of speaker, 0.54 where whoever begins begins something new, 0.13 as somebody's words end, and take two and a half seconds over it (Cassell, Nakano, Bickmore, Sidner and Rich,
   ACL 2001: 'Non-verbal cues for discourse structure', people talking in twos). So a listener shifts as the other's line lands, and a speaker as they begin: at the script's own moments, never two within five seconds, and one at the next of them when there has been none for sixteen. `P.leg`: how far a person's weight goes (0: they stand square) */
export function legAt(P, q, t) {
  if (!P.leg) return 0; if (!q.leg) { const sd = P.seed * 7 + 3, E = []; for (const l of q.say) if (l.score && !l.score.blank && l.key) { E.push([l.t - 0.35, 1]); E.push([l.t + (l.score.secs || 2) + 0.2, 2]); } for (const e of q.ends) E.push([e - 0.15, 3]); E.sort((a, b) => a[0] - b[0]);
    let s = chance(1, sd) < 0.5 ? -1 : 1, last = -1e9, end = -1e9; const y = (i) => s * (0.62 + 0.38 * chance(i, sd + 5)); q.leg = [[-1e9, y(0), 1]]; E.forEach(([at, k], i) => { const p = k === 1 ? (at - end > 2.2 ? 0.54 : 0.27) : k === 3 ? 0.27 : 0.13; if (k !== 1) end = Math.max(end, at); if (at - last < 5) return; if (chance(i + 11, sd) < p || at - last > 16 && last > -1e8) { last = at; s = -s; q.leg.push([at, y(i + 1), 2.1 + 0.8 * chance(i, sd + 9)]); } }); }
  let y = q.leg[0][1]; for (let i = 1; i < q.leg.length; i++) { const e = q.leg[i]; if (t < e[0]) break; y += (e[1] - y) * step((t - e[0]) / e[2]); } return y * P.leg; }"""),
("still: (s.still || []).map(x => [...x]), hear: by(s.hear),","still: (s.still || []).map(x => [...x]), hear: by(s.hear), ends: s.ends || [],"),
("elbow = 25, carry = 1, slow = 1 } = {}) {","elbow = 25, carry = 1, slow = 1, leg = 0.8, arms = null, aside = 8, inward = 6, level = false } = {}) {"),
("apart, elbow, carry, slow }; }","apart, elbow, carry, slow, leg, arms, aside, inward, level }; }"),
("`slow`, how much slower than most they nod;","`slow`, how much slower than most they nod, `leg`, how far their weight goes onto one leg, `arms`, the take their hands are held as in fear ({ take, at, back, out, turn }: body.mjs clasp), `aside` and `inward`, how far off their side an arm hangs and how far in its forearm goes, in degrees (as their clothes let it: measured on their own skin), `level`, someone whose shoulders stay open and level (Chad's R237 of Master Zavier): never one lower than the other, never drawn up;"),
])
edit('src/faces/cast.mjs',[
("import { M, I, ready, face, headAt, bodyAt, carryAt, breathAt,","import { M, I, ready, face, headAt, bodyAt, carryAt, breathAt, legAt,"),
("CA = new Float64Array(4);","CA = new Float64Array(6);"),
("someone getting up). None: half of the chest and nothing else\n","someone getting up). None: half of the chest and nothing else.\n                                                     `turn: 1` with it: THE WHOLE BODY ACTS (body.mjs, docs/research/V34.0-BODIES.md): the trunk goes with the head, the arms hang as arms do and move on the words, the weight stands on one leg and changes as the talk turns, a mood is in the shoulders, a listener nods. Of the person themselves (FACE.person): `elbow`,\n                                                     `carry`, `slow`, `leg`, `arms`. It reads P.acts and P.cur (their takes, the one playing). Absent: none of it\n       airs: (film, who, T) => [[when, how long, how, how much], ..],   the breaths that are heard, for the shoulders (mix.mjs breathAt); none: nothing\n"),
("bow: turn ? CA[1] : 0, elbow: CA[2], forward: CA[3], hang: P.self.elbow });","bow: turn ? CA[1] : 0, elbow: CA[2], forward: CA[3], hang: P.self.elbow, aside: P.self.aside, inward: P.self.inward, take: P.cur, leg: turn ? legAt(P.self, q, t) * (1 - 0.45 * Math.min(1, CA[4] / 1.5)) : 0, back: turn ? CA[4] : 0, arms: P.self.arms, held: turn ? CA[5] : 0, level: P.self.level });"),
("BO[0] -= 0.4 * br; }","BO[0] -= 0.7 * br; if (P.self.level) { BO[3] = Math.min(0.8, BO[3]); BO[4] = Math.min(0.8, BO[4]); } }"),
("const W = WHO[who], B = K.book(), say = [], hear = []; for (const n in T) { const S = B.line(n); if (!S || !Number.isFinite(T[n])) continue; if","const W = WHO[who], B = K.book(), say = [], hear = [], ends = []; for (const n in T) { const S = B.line(n); if (!S || !Number.isFinite(T[n])) continue; if (S.secs && !W.re.test(n)) ends.push(T[n] + S.secs); if"),
("q = ready({ apart: W.self.apart, say, hear, mood: moodOf(B, Q, T), looks: K.place && !L","q = ready({ apart: W.self.apart, say, hear, ends, mood: moodOf(B, Q, T), looks: K.place && !L"),
])
edit('masters/v33.0/parts/c_zface.js',[
("elbow: 27, carry: 1,","elbow: 27, carry: 1, leg: 0.75, aside: 9, inward: 0, arms: { take: 'Cry_Seated', at: 0, back: -3, out: [1, 12], turn: [62, 50], bend: [-26, -16] },"),
("elbow: 25, carry: 0.35, slow: 1.35 })","elbow: 19, carry: 0, slow: 1.35, leg: 1, level: true, aside: 9, inward: -8 })"),
("elbow: 0, carry: 0.5 }) };","elbow: 0, carry: 0.5, leg: 0.9 }) };"),
])
print('patched 3')
