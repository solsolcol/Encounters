/* index.mjs · THE PEOPLE'S LIBRARY: WHAT THE FINALE'S BODIES DO, LAID OVER ANYBODY (24 Dec 2026; Chad's R238: "improve every single chapter with this chapter 's same level of quality"; R240: "you need to be very careful not to break anything"; R241, R242: nothing of an older chapter is removed). A chapter names the two or three
   people a film is about, once, in its build():
     ctx.lib.people(THREE, { who: { ryan: { P: () => cast.ryan, ... }, encik: { P: () => encik, ... } }, said, feels, steps, heard });
   and that is all it does. THE ENGINE lays what is asked for just before the picture is drawn and takes it off right after it, to the last bit: every take, path, look, film, game and save of the chapter goes on exactly as it did and never reads a laid body. A chapter that names nobody runs nothing of this.
   AND IT NEVER STOPS A GAME: whatever goes wrong with one of them (a body it cannot read, a joint that comes out as no number), everybody of that call is given back as the chapter has them and let go for good, the console says who and why once, and the chapter plays on as it always did.
   WHAT IS LAID, in this order, each by its own word (a word left out has the value in brackets):
     ease  [true]    a pose, a turn or a place that jumps further than a body moves in that time is gone into, never snapped to (the finale's own rule, lifted.mjs easePeople; a run or a fall is as quick as its own keys are, `fast`: a pattern of names, if they are not to be read). Never across a cut
     soft  [true]    a walk that sets off or stops at full speed in one frame gathers and spends its speed in half a second. A path that eases by itself is not touched
     turns [170]     degrees a second a body comes round at the most; what is left of a faster turn is made as the walk begins
     pace  [true]    a walk's take goes round as fast as the ground asks of it, by the pace read off the body itself (gait.mjs)
     lead  [true]    the head goes first, the chest after it, the hips last, as somebody comes round; the trunk leans into a start and back from a stop
     feet  [true]    a foot that is down stays where it came down; who turns or shifts takes steps (feet.mjs); each footfall told to the chapter (`steps`, `heard`)
     seat  [none]    true, or { hands }: seated hands on their own thighs (seat.mjs)
     open  [none]    { back, up }: the shoulders carried so many degrees back and up, the arms hanging as they did
     off   [0]       degrees both arms stand further from the sides
     seed, leg, level, nods, breath, carry, slow: breath, weight on a leg, a listener who answers: src/faces/stand.mjs (H-BODY's), asked for by giving a `seed`
     in, not         the films it is for ('intro', a film's own key, 'endA' to 'endD', 'play'), or the ones it is not for; absent: all. `carried: () => true` while a car or a lift moves them
   SOMEBODY FAR OFF (a head under a ninetieth of the picture's height: a body a twelfth of it) gets nothing and costs nothing, let go of in a third of a second as they go. Of everybody named the four largest in the picture (`most`) are laid and no more. Two or three people a picture is about, never a crowd */
import { liftedOf } from './lifted.mjs'; import { adopt, takesOf, kindOf, plain } from './adopt.mjs'; import { clipOf, gaitOf, quick } from './gait.mjs'; import { feetKit } from './feet.mjs'; import { seatKit } from './seat.mjs'; import { stepsKit } from './steps.mjs';
const D2R = Math.PI / 180, LEAST = 0.011;
export function peopleLib(THREE, ENG) {
  let sets = [], laid = false, lastAt = null, lastF = null, seg = 0, lens = null, frames = 0, ms = 0; const LIST = [], _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _r = new THREE.Quaternion(), _s = new THREE.Quaternion(), _w = new THREE.Quaternion(), _e = new THREE.Vector3(), I = new THREE.Quaternion();
  const L = liftedOf(THREE, { people: LIST });
  const { c01, smo } = L, FEET = feetKit(THREE, L), SEAT = seatKit(THREE, L), STEPS = stepsKit(THREE, ENG);
  const told = (X, i, share, at) => { const K = X.set.K, s = { who: X.name, P: X.P, side: i ? 'right' : 'left', share, at, speed: X.speed || 0, take: X.cur }; if (K.heard) K.heard(s); if (K.steps) STEPS.fall(X, s, K.steps); };
  /* ---- what a body was, kept and given back to the last bit: turns and places written straight into their fields, so nothing that listens for a change hears one. (A bone whose angles are worked out only when asked for, the late cast's lazyRot, is left to work them out again from the same turn) */
  const lazy = (e) => { const d = Object.getOwnPropertyDescriptor(e, '_x'); return !!(d && d.get); };
  function keeper(X) { const O = [...X.bones.map(o => ({ o, p: o === X.hips })), ...X.over.map(o => ({ o, p: true })), { o: X.group, p: true }]; for (const k of O) { k.lazy = lazy(k.o.rotation); k.v = new Float64Array(10); } return O; }
  function save(X) { for (const { o, p, v, lazy } of X.keep || (X.keep = keeper(X))) { const q = o.quaternion, e = o.rotation; v[0] = q._x; v[1] = q._y; v[2] = q._z; v[3] = q._w; if (!lazy) { v[4] = e._x; v[5] = e._y; v[6] = e._z; } if (p) { v[7] = o.position.x; v[8] = o.position.y; v[9] = o.position.z; } } X.saved = true; }
  function give(X) { if (!X.saved) return; X.saved = false; for (const { o, p, v, lazy } of X.keep) { const q = o.quaternion, e = o.rotation; q._x = v[0]; q._y = v[1]; q._z = v[2]; q._w = v[3]; if (lazy) q._onChangeCallback(); else { e._x = v[4]; e._y = v[5]; e._z = v[6]; } if (p) { o.position.x = v[7]; o.position.y = v[8]; o.position.z = v[9]; } } X.group.updateMatrixWorld(true); }
  /* (so much of what is laid, and the rest as the chapter has it: somebody going off into the distance is let go of, not dropped) */
  function less(X, k) { for (const { o, p, v } of X.keep) { _q.set(v[0], v[1], v[2], v[3]); o.quaternion.copy(_q.slerp(o.quaternion, k)); if (p) { o.position.x = v[7] + (o.position.x - v[7]) * k; o.position.y = v[8] + (o.position.y - v[8]) * k; o.position.z = v[9] + (o.position.z - v[9]) * k; } } }
  const near0 = (P) => { for (let o = P; o; o = o.parent) if (!o.visible) return false; return true; };
  /* ---- one person, asked for */
  function person(set, name, o) {
    const X = { set, name, o, src: typeof o.P === 'function' ? o.P : () => o.P, P: null, tried: 0, seen: false, speed: 0, stepping: 0, low: { a: 0.08, t: 0.02 }, sway: o.sway, gait: null };
    X.floor = () => typeof o.floor === 'function' ? o.floor(X.P) : o.floor != null ? o.floor : X.group.getWorldPosition(_p).y;
    X.facing = () => { const e = X.group.matrixWorld.elements; return Math.atan2(e[8], e[10]); };
    X.runs = () => !!X.cur && /run|jog|flee/i.test(X.cur); X.fast = { test: (n) => o.fast ? o.fast.test(n) : quick(THREE, X, n) };
    Object.defineProperties(X, { ready: { get: () => !!X.group }, carried: { get: () => !!(o.carried && o.carried()) }, hidden: { get: () => !!(X.P && X.P.hidden) } }); return X;
  }
  /* (their bodies come when they come: looked for as the curtain stands and after it, a few times a second, no more; everything that takes time is read here: a walk's gait, a seat's places) */
  function find(X, now) { const P = X.src(); if (!P) return false; if (X.P === P && X.group) return true; if (now - X.tried < 0.25) return false; X.tried = now; if (!adopt(THREE, X, P)) return false; X.keep = null; X.feet = null; takesOf(X); save(X); try { X.group.updateWorldMatrix(true, true); read(X); if (X.o.seat) SEAT.learn(X); } finally { give(X); } return true; }
  /* how low their ankles and toes are when a foot is flat: over the walk they have, else as they stand */
  function read(X) { let a = Infinity, t = Infinity; const G = {}; if (!X.leg) return; for (const n in X.acts) if (kindOf(n) === 'walk') { const g = gaitOf(THREE, X, n); if (g) { a = Math.min(a, g.lowA); t = Math.min(t, g.lowT); const c = clipOf(THREE, X, n); G[n] = [g.pass, g.half, +g.pace.toFixed(3), +c.t0.toFixed(4), +c.t1.toFixed(4), +c.gap.toFixed(4)]; } }
    if (!(a < Infinity) || !(a > 0.02 && a < 0.2)) { a = Infinity; t = Infinity; const f = X.floor(); for (const l of X.leg) { a = Math.min(a, l.foot.getWorldPosition(_p).y - f); t = Math.min(t, (l.toe || l.foot).getWorldPosition(_p).y - f); } } X.low = { a, t }; X.flat = a; X.gait = Object.assign(G, X.o.gait || {}); for (const n in X.acts) quick(THREE, X, n); }
  /* ---- the place a body has while it sets off and while it stops (soft): its own speed kept, never a jump of it */
  function softly(X, d, cut) {
    const G = X.group.position, S = X.soft || (X.soft = { x: 0, z: 0, ux: 0, uz: 0, ex: 0, ez: 0, on: false, v: 0, was: null }), x = G.x, z = G.z;
    if (cut || !S.was || d < 1e-4) { if (d >= 1e-4 || cut || !S.was) { S.was = [x, z]; S.on = false; S.ex = S.ez = 0; S.v = 0; S.ux = S.uz = S.rx = S.rz = S.v2 = S.dc = 0; S.n = 0; X.speed = 0; } else { G.x = x - S.ex; G.z = z - S.ez; } return; }
    const rx = (x - S.was[0]) / d, rz = (z - S.was[1]) / d, rv = Math.hypot(rx, rz); X.goes = rv > 0.2 && rv < 6 ? Math.atan2(rx, rz) : null; const jump = rv * d > 0.05 + 2.6 * d; S.was = [x, z]; if (jump || X.carried) { S.on = false; S.ex = S.ez = 0; S.v = S.v2 = S.dc = 0; S.ux = S.uz = S.rx = S.rz = 0; X.speed = 0; return; }
    const walking = X.how.walk > 0.02 || X.o.soft === 2; S.n++;
    if (!S.on && X.o.soft !== false && walking && S.n > 1 && S.v2 < 0.1 && rv > 0.4) { S.on = true; S.dc = S.d1 = S.d2 = 0; S.ux = S.rx; S.uz = S.rz; S.ex = S.ez = 0; }      // (from nothing to a walk in a frame, or in the piece of one it began in: no path that eases itself does that)
    if (S.on) { const T = S.T = rv > 0.08 ? Math.min(0.24, 0.3 / rv) : S.T || 0.24;      // (a runner is off sooner than a walker: never more than 30 cm behind the place a chapter has them at)
      /* (and they stop where the chapter has them stop, never past it: a path that slows by itself, or one that ends in a frame, is braked for over what is left of the way: the ground its own slowing will take yet, and what they are behind by; one step down from a speed to another is no stopping) */
      const dn = Math.max(0, S.v - rv) / d, slows = Math.min(dn, S.d1 || 0, S.d2 || 0); S.d2 = S.d1; S.d1 = dn; S.dc += (slows - S.dc) * (1 - Math.exp(-d / 0.05)); const us = Math.hypot(S.ux, S.uz), e0 = Math.hypot(S.ex, S.ez), stop = rv <= 0.08;
      if (stop || (S.dc > 0.8 && us > 0.1)) { const ahead = stop ? e0 : (S.ex * rx + S.ez * rz) / rv + rv * rv / (2 * S.dc), n = Math.max(us - Math.min(14, us * us / (2 * Math.max(0.01, ahead))) * d, stop ? e0 / 0.3 : 0), h = stop ? 1 / Math.max(1e-6, e0) : 1 / rv; if (stop && (n * d >= e0 || e0 < 0.0015)) { S.on = false; S.ex = S.ez = S.ux = S.uz = S.dc = 0; } else { S.ux = (stop ? S.ex : rx) * h * n; S.uz = (stop ? S.ez : rz) * h * n; S.ex += (rx - S.ux) * d; S.ez += (rz - S.uz) * d; } }
      else { const k = 1 - Math.exp(-d / T); S.ux += (rx - S.ux) * k; S.uz += (rz - S.uz) * k; S.ex += (rx - S.ux) * d; S.ez += (rz - S.uz) * d; const e = Math.hypot(S.ex, S.ez); if (e > 0.4) { S.ex *= 0.4 / e; S.ez *= 0.4 / e; } }
      G.x = x - S.ex; G.z = z - S.ez; X.speed = Math.hypot(S.ux, S.uz); } else { X.speed = rv; } S.v2 = S.v; S.v = rv; S.rx = rx; S.rz = rz;
  }
  /* ---- a body that comes round no faster than people do: past `most` it is still coming round as the walk begins, as anybody is */
  function turned(X, d, cut) {
    const G = X.group.rotation, S = X.trn || (X.trn = { e: 0, w: 0, was: null }), y = G.y, most = (X.o.turns || 170) * D2R; X.aim = y; if (cut || S.was == null || X.carried) { S.was = y; S.e = S.w = 0; return; } if (d < 1e-4) { G.y = y - S.e; return; }
    const r = L.angDiff(S.was, y); S.was = y; X.aim = y; if (Math.abs(r) > (4 + 900 * d) * D2R) { S.e = S.w = 0; return; }      // (a jump is the easing's to mend, not this)
    if (Math.abs(r) / d > most * 0.8 || Math.abs(S.e) > 1e-3) { S.e += r; const want = Math.max(-most, Math.min(most, S.e / 0.13)); S.w += (want - S.w) * (1 - Math.exp(-d / 0.05)); let g = S.w * d; if (Math.abs(g) > Math.abs(S.e)) g = S.e; S.e -= g; if (Math.abs(S.e) < 2e-3 && Math.abs(r) / d < 0.2) { S.e = S.w = 0; } G.y = y - S.e; } else S.w = r / d;
  }
  /* ---- a walk's take, by a clock of its own: it goes round as fast as the ground asks; from a stand it begins where a step begins (the one foot passing the other: the pose nearest to standing, and the foot that goes first is the one the turn opens, or the one left behind); and it stays on the body as long as the body still goes, when a chapter has already let it go */
  const isDown = (g, i, ph) => { const [a, b] = g.down[i]; return a < b ? ph >= a && ph < b : ph >= a || ph < b; };
  function paced(X, d, cut) {
    X.con = null; if (X.o.pace === false || !X.leg) return; let n = null, ww = 0; for (const k in X.w) if (kindOf(k) === 'walk' && X.w[k] > ww) { ww = X.w[k]; n = k; }
    const S = X.pc || (X.pc = { n: null, ph: 0, rate: 1, own: 0 }); if (cut) S.own = 0; if ((!n || ww < 0.04) && !(S.n && S.own > 0.02 && !cut)) { S.n = null; S.own = 0; return; } if (!n || ww < 0.04) { n = S.n; ww = X.w[n] || 0; }
    const C = clipOf(THREE, X, n), g = gaitOf(THREE, X, n), pc = (X.o.paces && X.o.paces[n]) || (g && g.pace), act = X.acts[n]; if (!C || !pc || !act) return; const D = C.len, t = act.time, v = X.speed, back = act.timeScale < 0 ? -1 : 1;
    if (S.own > 0.95) S.up = false; if (cut || S.n !== n) { S.up = true; const from = S.n; S.n = n; S.rate = 1; S.ph = Math.max(0, Math.min(D - 1e-3, t - C.t0)); if (!cut && !from && X.how.walk < 0.5 && back > 0) { const F = X.feet; let first = 1; if (F) { const w = (X.trn && X.trn.w) || 0; if (Math.abs(w) > 0.5) first = w > 0 ? 0 : 1; else { const ry = X.facing(), on = (f) => f.x * Math.sin(ry) + f.z * Math.cos(ry); first = on(F.f[0]) < on(F.f[1]) - 0.01 ? 0 : 1; } } const at = g.go && g.go[first] && g.go[first][0]; if (at != null) S.ph = Math.max(0, at - 0.04 * D); } }
    else { const want = Math.max(0.55, Math.min(1.7, Math.max(v / pc, Math.abs((X.trn && X.trn.w) || 0) / 2.7))) * (1 + 0.5 * ((X.feet && X.feet.hurry) || 0));      // (coming round on the spot takes steps too; and a leg about to run out brings the other down sooner)
      S.rate += (want - S.rate) * (1 - Math.exp(-d / 0.09)); S.ph = (((S.ph + back * S.rate * d) % D) + D) % D; }
    const asks = smo(c01(v / (0.55 * pc))); S.own = Math.max(ww, Math.min(asks, S.own)); if (g.down && (S.own > 0.3 || (S.up && v > 0.05 && ww > 0.02))) { X.con = [isDown(g, 0, S.ph / D), isDown(g, 1, S.ph / D)]; S.mid = g.mid; S.long = c01(Math.max(v, (X.soft && X.soft.v) || 0) / pc / Math.max(0.3, S.rate)); } const more = ww < 0.999 ? Math.max(0, (S.own - ww) / (1 - ww)) : 0; 
    for (const q of C.Q) { C.turn(q, S.ph, _r); if (ww > 1e-3) { _q.fromArray(q.at.evaluate(t)); _q.invert().premultiply(_r); if (_q.w < 0) _q.set(-_q.x, -_q.y, -_q.z, -_q.w); q.b.quaternion.premultiply(_s.identity().slerp(_q, ww)); } if (more > 1e-3) q.b.quaternion.slerp(_r, more); }
    if (C.H) { const { x, y, z } = C.hipsAt(S.ph, _e), b = C.H.evaluate(t), h = X.hips.position; h.x += (x - b[0]) * ww; h.y += (y - b[1]) * ww; h.z += (z - b[2]) * ww; if (more > 1e-3) { h.x += (x - h.x) * more; h.y += (y - h.y) * more; h.z += (z - h.z) * more; } }
  }
  /* ---- how a body comes round and sets off: what the hips have yet to turn the chest has part of already and the head the whole of (it looks where the chapter has it look, within a neck's reach); the trunk leans the way the body is being pushed */
  function lead(X, d, cut) {
    if (X.o.lead === false || !X.spine.length) return; const S = X.ld || (X.ld = { v: 0, a: 0, k: 0 }), e = X.trn ? X.trn.e : 0; if (cut) { S.v = X.speed; S.a = S.k = 0; } else if (d > 1e-4) { const a = (X.speed - S.v) / d; S.v = X.speed; S.a += (a - S.a) * (1 - Math.exp(-d / 0.12)); const want = X.how.walk > 0.02 || Math.abs(S.k) > 1e-3 ? Math.max(-4, Math.min(5, S.a * 1.4)) * D2R : 0; S.k += (want - S.k) * (1 - Math.exp(-d / 0.14)); }
    const n = X.spine.length, chest = Math.max(-0.38, Math.min(0.38, e * 0.42)), all = Math.max(-1.05, Math.min(1.05, e)), lean = S.k; if (Math.abs(e) < 0.01 && Math.abs(lean) < 0.002) return;
    X.hips.updateWorldMatrix(true, true); const ry = X.facing(), side = [Math.cos(ry), 0, -Math.sin(ry)]; const by = (b, yaw, tip) => { _q.setFromAxisAngle(_e.set(0, 1, 0), yaw); if (tip) _q.multiply(_r.setFromAxisAngle(_e.set(side[0], 0, side[2]), tip)); turn(b, _q); b.updateWorldMatrix(false, true); };
    X.spine.forEach((b, i) => by(b, chest / n, i ? 0 : lean)); const neck = X.head.parent, rest = all - chest; if (neck && neck.isBone && !X.spine.includes(neck)) by(neck, rest * 0.45, 0); by(X.head, neck && neck.isBone && !X.spine.includes(neck) ? rest * 0.55 : rest, -lean * 0.7);
  }
  /* ---- shoulders carried back and up, arms a little off the sides, both turned about the body's own axes, the arm hanging as it hung */
  function shoulders(X) {
    const o = X.o.open, off = X.o.off || 0; if ((!o && !off) || !X.arm) return; const ry = X.facing(); X.hips.updateWorldMatrix(true, true);
    for (const A of X.arm) { A.up.getWorldQuaternion(_w); if (o && A.col) { const s = A.sg; _q.setFromAxisAngle(_e.set(0, 1, 0), s * (o.back || 0) * D2R).multiply(_r.setFromAxisAngle(_e.set(Math.sin(ry), 0, Math.cos(ry)), s * (o.up || 0) * D2R)); turn(A.col, _q); A.col.updateWorldMatrix(false, true); }
      if (off) _w.premultiply(_r.setFromAxisAngle(_e.set(Math.sin(ry), 0, Math.cos(ry)), A.sg * off * D2R)); A.up.parent.getWorldQuaternion(_q); A.up.quaternion.copy(_q.invert().multiply(_w)); A.up.updateWorldMatrix(false, true); }
  }
  function turn(b, q) { b.parent.getWorldQuaternion(_s); b.getWorldQuaternion(I); I.premultiply(q); b.quaternion.copy(_s.invert().multiply(I)); }
  const asked = (X, id) => (!X.o.in || X.o.in.includes(id)) && !(X.o.not && X.o.not.includes(id));
  function shareOf(X, cam) { X.head.getWorldPosition(_p); const e = cam.matrixWorld.elements; return 0.23 / Math.max(0.05, 2 * Math.hypot(e[12] - _p.x, e[13] - _p.y, e[14] - _p.z) * Math.tan((cam.fov || 60) * D2R / 2)); }
  /* a cut: the lens somewhere else in one frame, or looking elsewhere (a film's; in play only a body carried off to another place) */
  function cutOf(F, cam) { cam.updateWorldMatrix(true, false); const e = cam.matrixWorld.elements, q = [e[12], e[13], e[14], -e[8], -e[9], -e[10], cam.fov]; let c = !lens || F.film !== lens.film; if (!c) { const a = lens.q, d = Math.hypot(q[0] - a[0], q[1] - a[1], q[2] - a[2]), w = Math.acos(Math.max(-1, Math.min(1, q[3] * a[3] + q[4] * a[4] + q[5] * a[5]))) / D2R; c = F.film ? d > 0.25 + 5 * F.d || w > 9 + 260 * F.d || Math.abs(q[6] - a[6]) > 6 : d > 1.2 + 8 * F.d; } else if (lens && F.film !== lens.film) { const a = lens.q; c = Math.hypot(q[0] - a[0], q[1] - a[1], q[2] - a[2]) > 0.3 || q[3] * a[3] + q[4] * a[4] + q[5] * a[5] < 0.98; } lens = { q, film: F.film }; return c; }
  /* somebody it went wrong with: their whole set given back and let go for good, said once */
  function fail(S, name, e) { sets = sets.filter(x => x !== S); try { if (S.stand) S.stand.off(); } catch { /* given back below all the same */ } for (const n in S.X) { try { give(S.X[n]); } catch { /* as it stands */ } } console.error(`ctx.lib.people: ${name || 'somebody'} let go for good, the chapter goes on as it was made: ${e && e.message || e}`); }
  const whole = (X) => { let s = 0; for (const b of X.ends) { const e = b.matrixWorld.elements; s += e[12] + e[13] + e[14]; } if (!(s > -Infinity && s < Infinity)) throw new Error('a joint that is no number'); };
  function begin(S) {
    const K = S.K; for (const n in K.who || {}) S.X[n] = person(S, n, K.who[n]);
    const who = {}; let any = false; for (const n in S.X) { const o = S.X[n].o; if (o.seed == null) continue; any = true; who[n] = { ...o, P: () => { const X = S.X[n]; return X.lit ? X.face || (X.face = faceOf(X)) : null; } }; }
    if (any) { if (ENG.stand) S.stand = ENG.stand(THREE, { camera: ENG.camera, said: K.said, feels: K.feels, who, how: (Q) => { const X = Q.X, h = X.how, k = X.stepping > 0.02 || X.speed > 0.12 ? 0 : 1; return { stand: h.stand * k, sit: h.sit, walk: h.walk }; } }); else console.warn('ctx.lib.people: no src/faces/stand.mjs in this build: nobody breathes or answers'); }
    sets.push(S); return { drop: () => { API.off(); sets = sets.filter(x => x !== S); }, report: () => Object.fromEntries(Object.entries(S.X).map(([n, X]) => [n, API.told(X)])), of: (n) => S.X[n] };
  }
  const API = {
    /* what a chapter calls (ctx.lib.people) */
    people(T, K) { const S = { K: K || {}, X: {}, stand: null }; try { return begin(S); } catch (e) { fail(S, '', e); return { drop() {}, report: () => ({}), of: () => null }; } },
    get any() { return sets.length > 0; }, get laid() { return laid; },
    /* just before the drawing. F: { id, t, film (true while one plays) }. In a film the time that has gone by is the film's own (a slowed moment slows the bodies with it, a check that steps a film frame by frame gets the same bodies every time); where its clock stands still, waiting for a tap, somebody it has stopped in the middle of a step stands still with it and the rest live on by the wall's, as everybody does in play */
    lay(F) {
      if (laid) API.off(); const t0 = performance.now(), now = t0 / 1000; const wall = lastAt == null ? 1 / 60 : Math.max(0, Math.min(1, now - lastAt)), went = F.film && lastF && lastF.id === F.id ? F.t - lastF.t : null; F.d = went > 1e-6 ? went : went === null ? wall : Math.min(wall, 0.1); F.waits = went !== null && Math.abs(went) <= 1e-6; lastAt = now; lastF = F; const cam = ENG.camera, cut = cutOf(F, cam) || F.d > 0.45 || went < -1e-6; if (cut) seg++; laid = true; frames++;
      for (const S of sets) { let who = ''; try {
          const L4 = []; for (const n in S.X) { const X = S.X[n]; X.far = 0; if (X.P && X.group && !X.hidden && asked(X, F.id) && near0(X.group)) { X.group.updateWorldMatrix(true, true); X.far = shareOf(X, cam); L4.push(X.far); } } const least = L4.length > (S.K.most || 4) ? L4.sort((a, b) => b - a)[(S.K.most || 4) - 1] : 0;
          for (const n in S.X) { who = n; const X = S.X[n]; X.lit = false; if (!find(X, now) || !asked(X, F.id) || X.hidden || !near0(X.group)) { X.seen = false; FEET.forget(X); continue; }
            X.group.updateWorldMatrix(true, true); const far = shareOf(X, cam), c = cut || !X.seen, d = F.waits && X.soft && X.soft.v > 0.12 && X.soft.was && Math.abs(X.group.position.x - X.soft.was[0]) + Math.abs(X.group.position.z - X.soft.was[1]) < 1e-7 ? 0 : F.d, near = far > (X.k > 0 ? LEAST : LEAST * 1.2) && far >= least * (X.k > 0 ? 0.9 : 1); X.k = c ? +near : Math.max(0, Math.min(1, (X.k || 0) + (near ? d : -d) / 0.35)); if (!(X.k > 0)) { X.seen = false; FEET.forget(X); continue; } takesOf(X); save(X); X.lit = true; if (!X.seen && X.eb) X.eb.seen = false; X.seen = true;
            softly(X, d, c); turned(X, d, c); paced(X, d, c); if (X.o.ease !== false) { LIST.length = 0; LIST.push(X); L.easePeople(d, false, null, c); } lead(X, d, c); SEAT.lay(X); shoulders(X); X.group.updateWorldMatrix(true, true); if (X.carried) FEET.forget(X); else if (X.o.feet !== false) FEET.lay(X, d, c, told); if (X.k < 1) less(X, smo(X.k)); X.group.updateMatrixWorld(true); whole(X); }
          who = ''; if (S.stand) { S.stand.on(F.id, F.t, seg); for (const n in S.X) if (S.X[n].lit) { who = n; whole(S.X[n]); } }
        } catch (e) { fail(S, who, e); } }
      ms += (performance.now() - t0 - ms) * 0.02;
    },
    /* right after it */
    off() { if (!laid) return; laid = false; for (const S of sets) { let who = ''; try { if (S.stand) S.stand.off(); for (const n in S.X) { who = n; give(S.X[n]); } } catch (e) { fail(S, who, e); } } },
    /* a frame nothing is drawn in: the bodies are looked for, and what comes after it begins as after a cut */
    covered() { const now = performance.now() / 1000; lens = null; lastF = null; for (const S of sets) { let who = ''; try { for (const n in S.X) { who = n; S.X[n].seen = false; FEET.forget(S.X[n]); find(S.X[n], now); } } catch (e) { fail(S, who, e); } } },
    clear() { API.off(); sets = []; LIST.length = 0; lens = null; lastAt = lastF = null; },
    told: (X) => X.group ? { cur: X.cur, how: { ...X.how }, speed: X.speed, soft: X.soft ? [X.soft.on, X.soft.ex, X.soft.ez] : null, phi: X.pc ? X.pc.ph : 0, rate: X.pc ? X.pc.rate : 0, own: X.pc ? X.pc.own : 0, late: X.trn ? X.trn.e : 0, ease: X.eb ? [X.eb.u, X.eb.yu, X.eb.pu] : null, feet: X.feet ? X.feet.f.map(f => [f.down, f.own, +f.u.toFixed(2)]) : null, hip: X.feet ? X.feet.hip : 0, low: X.low, gait: X.gait, lap: X.lap, seen: X.seen, share: ENG.camera ? shareOf(X, ENG.camera) : 0 } : null,
    report: () => ({ sets: sets.length, laid, frames, ms, seg, who: Object.assign({}, ...sets.map(S => Object.fromEntries(Object.entries(S.X).map(([n, X]) => [n, API.told(X)])))) })
  };
  /* (stand.mjs is handed one plain person: the few things it reads) */
  function faceOf(X) { const P = X.P, Q = { X, group: X.group, head: X.head, get cur() { return X.cur; }, get acts() { return X.acts; }, get w() { return X.w; }, get hidden() { return X.hidden; } }; if (P.headRest) Q.headRest = P.headRest; return Q; }
  return API;
}
