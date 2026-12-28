/* hand.mjs · THE CAMERA IS IN SOMEBODY'S HANDS: the arithmetic of it, and nothing else (Chad's R198 and R244, 24 Dec 2026: "bring everything up to until dawn's standard"; "a camera guy feel and natural camera shake ... should be upgraded to all the older chapters too").
   Until Dawn's lens and ours were read by one instrument (docs/research/V34.0-LENS.md); every number here was set there, on the finale (masters/v33.0/parts/c_yfilm.js: handOf, handOn, keepFace, rackAt, filmLife, frameFace), and gives what the finale gives to the last figure
   (tools/lens/handsame.mjs). Plain numbers in, plain numbers out: no scene, no chapter, no person's name, nothing kept but the hands already drawn from their names. A lens is R = { x, y, z, yaw, pitch, roll }, metres and radians, as the engine's rig has it (yaw 0 looks down -z, pitch up is more).
   Who lays it on a film written in any other way: over.mjs */
export const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smo = (k) => k * k * (3 - 2 * k), lp = (a, b, k) => a + (b - a) * k;
export const turnTo = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
/* a bend through given points */
export const onBend = (L, x) => { if (x <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (x <= L[i][0]) return lp(L[i - 1][1], L[i][1], (x - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; };

/* AN OPERATOR'S HAND: it leans, breathes and corrects itself in four bands of pace (F, the middle of each, cycles a second), by so many hundredths of the picture's height (X aside, Y up and down) and so many degrees of roll (R); the eye drifts a few millimetres too (E, metres at 1.4 m from what it
   looks at), its look kept on that; and a shot with no move of its own floats aside (FLOAT, metres a second for every metre of distance, three at the most) */
export const HAND = { F: [0.21, 0.53, 1.12, 2.2], X: [0.110, 0.055, 0.016, 0.0065], Y: [0.045, 0.036, 0.010, 0.0045], R: [0.026, 0.018, 0.0075, 0.0035], E: [0.0022, 0.0010, 0.0003, 0.0001], FLOAT: 0.0045 };
const HANDS = new Map();
/* the hand of one shot, drawn from its name: the same each time it is seen, on every device */
export function handOf(id) {
  let H = HANDS.get(id); if (H) return H; let h = 2166136261; for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  H = { side: rnd() < 0.5 ? -1 : 1, w: [] }; for (let c = 0; c < 6; c++) H.w.push(HAND.F.map(f => [0, 1].map(() => [Math.PI * 2 * f * (0.72 + 0.56 * rnd()), Math.PI * 2 * rnd()]))); if (HANDS.size > 2000) HANDS.clear(); HANDS.set(id, H); return H;
}
/* where it is at t, on one of its six ways (0 the turn, 1 the tilt, 2 the roll, 4 aside, 5 up and down), by the amounts A of the four bands */
export const handN = (H, c, A, t) => { let v = 0; for (let b = 0; b < 4; b++) { const [p, q] = H.w[c][b]; v += A[b] * (Math.sin(p[0] * t + p[1]) + Math.sin(q[0] * t + q[1])); } return v; };
/* how much of it there is: the shot's own `k`; more for a second or two after a blow ([when, how hard]); none at the film's first and last instants, where play has the same picture */
export function handK(t, k, first, last, blows = null) {
  for (const [tb, w] of blows || []) if (t >= tb) k *= 1 + 0.8 * w * smo(c01((t - tb) / 0.35)) * Math.exp(-(t - tb) / 1.6);
  k *= smo(c01((t - first) / 0.9)) * smo(c01((last - t) / 0.9)); return k;
}
/* the hand laid on the lens R. `fov` degrees up and down, `k` from handK, `at` the place it looks at (or none: then it only turns), `float` seconds from the middle of a shot that stands (or none) */
export function handLay(R, H, t, fov, k, at = null, float = null) {
  const th = 2 * Math.tan(fov * Math.PI / 360) / 100;
  if (at) {
    const look = () => [Math.atan2(R.x - at[0], R.z - at[2]), Math.atan2(at[1] - R.y, Math.hypot(at[0] - R.x, at[2] - R.z))], d = Math.hypot(at[0] - R.x, at[1] - R.y, at[2] - R.z), f = Math.max(0.5, Math.min(2.4, d / 1.4)), L0 = look();
    const s = handN(H, 4, HAND.E, t) * k * f + (float != null ? H.side * HAND.FLOAT * Math.min(3, d) * float * Math.min(1, k) : 0), c = Math.cos(R.yaw), n = Math.sin(R.yaw);
    R.x += c * s; R.z -= n * s; R.y += handN(H, 5, HAND.E, t) * 0.75 * k * f; const L1 = look(); R.yaw += turnTo(L0[0], L1[0]); R.pitch += L1[1] - L0[1];
  }
  R.yaw += handN(H, 0, HAND.X, t) * th * k; R.pitch += handN(H, 1, HAND.Y, t) * th * k; R.roll += handN(H, 2, HAND.R, t) * k * Math.PI / 180; return R;
}
/* the breath of a lens that is his own eyes: no hand holds it, a slow drift alone (k: how frightening the film) */
export const breathN = (t, a, b, c) => 0.5 * Math.sin(t * a + 1.3) + 0.3 * Math.sin(t * b + 4.1) + 0.2 * Math.sin(t * c + 2.2);
export function breathLay(R, t, k) { R.yaw += 0.0032 * k * breathN(t, 0.41, 0.93, 1.71); R.pitch += 0.0026 * k * breathN(t + 7.3, 0.37, 0.81, 1.53); R.roll += 0.0016 * k * breathN(t + 3.1, 0.29, 0.67, 1.27); return R; }
/* A BLOW: Until Dawn's lens is thrown 2 to 9 hundredths of the picture's height in a tenth of a second, turned 1 to 3.7 degrees, and settles slowly (V34.0-LENS.md): `u` seconds since it landed, `w` how hard. What it throws the lens by: [turn, tilt, roll] of the whole, 0 to 1 */
export function blowN(u, w = 1) { if (u <= 0 || u > 2.4) return 0; const a = u < 0.13 ? smo(u / 0.13) : Math.exp(-(u - 0.13) / 0.34) * Math.cos((u - 0.13) * 9.5); return a * w; }

/* HIS STEPS, in a shot that is his own eyes on foot (episode 5 chapter 4's numbers, for Chad's R104 of docs/V32.0-E5C4-PLAN.md, 16 Dec 2026: "instead of a straight camera glide, it should have natural bobbing effect to show the walking effect"): a rise and a nod with every step, aside and a roll with every other.
   `ph` whole steps taken so far (stepLong: how long one is, at v metres a second), `k` how much of it, hx and hz the way he goes. None under SLOW metres a second, the whole of it from FULL, a little more at a run, none where a film rushes its lens to a place faster than anybody runs */
export const STEP = { up: 0.022, side: 0.012, roll: 0.005, nod: 0.004, SLOW: 0.45, FULL: 1.0 };
export const stepLong = (v) => 0.42 + 0.24 * Math.max(0.5, Math.min(3.2, v)), stepK = (v) => c01((v - STEP.SLOW) / (STEP.FULL - STEP.SLOW)) * (1 + 0.5 * c01((v - 1.6) / 1.6)) * (1 - c01((v - 3.4) / 1.2));
export function stepLay(R, ph, k, hx, hz) { const a = ph * 2 * Math.PI, h = a / 2; R.y += Math.sin(a) * STEP.up * k; R.x += hz * Math.sin(h) * STEP.side * k; R.z -= hx * Math.sin(h) * STEP.side * k; R.roll += Math.sin(h) * STEP.roll * k; R.pitch += Math.sin(a + 0.6) * STEP.nod * k; return R; }

/* THE FOCUS: on what the shot looks at, and only where that is near. Its whole strength within NEAR metres, none past FAR (a wide shot, a corridor, a street stay sharp); LENS the softening of a point a whole 1/metre off the focus (2^LENS pixels at 800 tall); BAND the depth left sharp round it (a face, its shoulders).
   `pull` 0 to 1 while it comes or goes; `f` a shot's own { blur, range, k } (`k`: this strong, however far it is). Back: { range, blur } for the engine's kit.focus, or null: sharp throughout */
export const FOCUS = { NEAR: 1.5, FAR: 3.0, LENS: 1.8, BAND: [0.15, 0.1], PULL: 0.42 };
export function focusOf(d, pull = 1, f = null) {
  const near = f && f.k != null ? f.k : 1 - smo(c01((d - FOCUS.NEAR) / Math.max(0.01, FOCUS.FAR - FOCUS.NEAR))), px = pull * near * Math.pow(2, f && f.blur != null ? f.blur : FOCUS.LENS);
  return px < 0.75 ? null : { range: f && f.range != null ? f.range : FOCUS.BAND[0] + FOCUS.BAND[1] * d, blur: Math.log2(px) };
}
/* from one distance to another as a lens turns, by one over the distance, never through the air between them: `u` seconds since it began */
export const rackDist = (d0, d1, u) => 1 / lp(1 / d0, 1 / d1, smo(c01(u / FOCUS.PULL)));

/* A FACE KEPT IN ITS PICTURE: `x` where the middle of the face stands across it (-1 and 1 its edges), `z` metres before the lens, `tw` the tangent of half its width. How far to turn (radians, to be taken off the yaw) so that it stands inside, with room for what a head sways; nought where it is well inside already */
export function keepTurn(x, z, tw) {
  const L = Math.max(0.08, 0.77 - 0.085 / (z * tw)), s = Math.abs(x) / L; if (s <= 0.6 || s > 40) return 0;
  const x1 = Math.sign(x) * L * (0.6 + 0.4 * Math.tanh((s - 0.6) / 0.4)); return Math.atan(x * tw) - Math.atan(x1 * tw);
}

/* WHERE A FACE STANDS IN ITS PICTURE, of a film directed so. EYEAT: [the face's height, brow to chin, as a share of the picture; its eyes' place from the top]; FOLLOW how much of a sway is followed, by that size, a tenth of a second late, never faster than FOLLOWA; SEEN the picture a film's bars leave; FACE a face's height, metres.
   `F` what is remembered from picture to picture (placeStart), `o`: { id, t, sx, sy, z (the eyes across and up by the lens's own measure, and metres before it), gx (which side they are turned to), one (one person, or several), stand (where they stand is meant, not how they sway), th, asp, narrow, lift, side } */
export const PLACE = { SEEN: 0.78, FACE: 0.19, EYEAT: [[0.05, 0.36], [0.15, 0.31], [0.30, 0.31], [0.42, 0.35], [0.55, 0.385], [0.72, 0.41], [1.2, 0.43]], FOLLOW: [[0.10, 0.45], [0.30, 0.6], [0.55, 0.88], [1.2, 0.92]], FOLLOWA: 3.0 };
export const placeStart = () => ({ id: '', t: 0, d: [0, 0], v: [0, 0], m: [0, 0], g: [0, 0] });
export function placeFace(F, o) {
  let { sx, sy } = o; const { t, gx, one, th, narrow } = o, zz = o.z, tw = th * o.asp, dt = t - F.t;
  if (F.id !== o.id || dt < -1e-3 || dt > 0.35) { F.id = o.id; F.m[0] = sx; F.m[1] = sy; F.g[0] = F.g[1] = gx; F.d[0] = F.d[1] = F.v[0] = F.v[1] = 0; }
  else if (dt > 0) { const k = (T) => 1 - Math.exp(-dt / T), l = [sx, sy], most = PLACE.FOLLOWA * dt; for (const i of [0, 1]) { F.m[i] += (l[i] - F.m[i]) * k(1.3); const v = (l[i] - F.m[i] - F.d[i]) / 0.11; F.v[i] += Math.max(-most, Math.min(most, v - F.v[i])); F.d[i] += F.v[i] * dt; }
    F.g[0] += (gx - F.g[0]) * k(0.26); F.g[1] += (F.g[0] - F.g[1]) * k(0.26); }
  F.t = t; if (!o.stand) { sx = F.m[0]; sy = F.m[1]; }
  const size = PLACE.FACE / (2 * zz * th * PLACE.SEEN), w = smo(c01((size - 0.035) / 0.05)) * (o.lift != null ? o.lift : 1); if (w < 1e-3) return null;
  const yw = PLACE.SEEN * (1 - 2 * onBend(PLACE.EYEAT, size)) * th; let turn = 0, tip = Math.atan(sy) - Math.atan(yw);
  if (one) { const g = Math.min(1, Math.abs(F.g[1])), u = 1 / (zz * tw), sd = Array.isArray(o.side) ? o.side[narrow ? 0 : 1] : o.side, back = (0.085 * g + Math.hypot(0.115 * g, 0.09 * Math.sqrt(1 - g * g))) * u,
    room = lp(Math.max(-0.2, 0.95 - back), Math.max(0, 0.78 - 0.032 * u), smo(c01((size - 0.36) / 0.08))),      // (the head whole, or cut boldly: the room before a face gives way where it would push the back of its head past the edge)
    xw = sd != null ? sd : -Math.sign(F.g[1]) * Math.min(g * (narrow ? 0.42 : 0.30), narrow ? 0.28 : 0.24, room), f = onBend(PLACE.FOLLOW, size);
    turn = Math.atan(sx) - Math.atan(xw * tw) + f * F.d[0]; tip += f * 0.8 * F.d[1]; }
  return { turn, tip, w };      // (yaw - turn * w, pitch + tip * w)
}

/* SOMEBODY ON THE MOVE, followed a tenth of a second late: q = [x, y, z, and the same once more], v where they are now; `whole` on a cut or after a gap */
export function lagStep(q, v, dt, whole) { const k = whole ? 1 : 1 - Math.exp(-Math.max(0, dt) / 0.055); for (let i = 0; i < 3; i++) { q[i] += (v[i] - q[i]) * k; q[i + 3] += (q[i] - q[i + 3]) * k; } return q; }

/* A LENS CARRIED, NOT SLID. A film that sets its lens off, turns it or stops it between two frames (1.8 metres a second from nothing, in episode 3 chapter 1's walk) moves it as no hand can. What is laid here is only the difference a carried thing would make: when the pace changes at once by so much, the
   lens goes on as it went and comes to the new pace in about a third of a second (a spring that is told the pace, critically damped: it lags behind nothing that goes evenly). A move that was eased already is left where it is: only what changes faster than a person could change it counts (EVEN: metres and radians a
   second, each second). G = { e, u, v } for each number that is followed; W how stiff (1/seconds); PLACE and TURN the furthest it may ever be from where the film has it. Back: how far each stands behind */
export const SOFT = { W: 8, PLACE: 0.2, TURN: 0.03, EVEN: [8, 8.7] };
export const softStart = (n) => ({ e: new Array(n).fill(0), u: new Array(n).fill(0), v: null });
export function softStep(G, step, dt, whole, W = SOFT.W, even = null) {      // (`step`: what each number moved by in these dt seconds; `even`: [[first, last, how much is even], ...])
  const n = G.e.length; if (whole) { G.e.fill(0); G.u.fill(0); G.v = null; return G.e; } if (!(dt > 1e-4)) return G.e;
  const v = step.map(d => d / dt), E = Math.exp(-W * dt), j = G.v ? v.map((x, i) => x - G.v[i]) : v.map(() => 0);
  for (const [a, b, m] of even || []) { let q = 0; for (let i = a; i < b; i++) q += j[i] * j[i]; q = Math.sqrt(q); const f = q > m * dt ? 1 - m * dt / q : 0; for (let i = a; i < b; i++) j[i] *= f; }
  for (let i = 0; i < n; i++) { G.u[i] += j[i]; const a = G.u[i] + W * G.e[i]; G.e[i] = (G.e[i] + a * dt) * E; G.u[i] = (G.u[i] - W * a * dt) * E; } G.v = v; return G.e;
}
