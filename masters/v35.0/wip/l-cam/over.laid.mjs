/* over.mjs · THE SAME LIFE FOR A FILM WRITTEN WITHOUT IT (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; R241: "You should not remove or delete
   anything from the older chapters, but you can add to them"). An older film puts its lens where it wants it, every frame, by whatever words it was written in: the engine's own (camTo, yawTo, lens), a chapter's fLens, fmLens or f1Track. Nothing of that is read here and nothing of it is changed. After the
   whole frame has been worked out, and only while its picture is drawn, a hand is laid on the lens as it stands (hand.mjs, the finale's own); the picture drawn, it is taken off, to the last bit. So no film, no save, no mark, no minigame and no chapter's frame ever knows it was there, and a chapter that declares
   nothing never comes here.
   A chapter declares `filmLife: { <film>: { ... } }`. The films' names: 'intro' (the opening), 'endA' to 'endD' (the choices' own, in their order), a key of its `films`, 'closing'; '*' is laid under every one of them; `play` for the breath alone in play. 0, or no name: that film exactly as it was. For a film:
     hand     how much of an operator's hand there is (1 the finale's quiet scenes, 1.7 to 2.1 its frightening ones). A number alone, `endC: 1.4`, is this
     breath   the slow drift of a lens that is his own eyes, with no hand on it (0.6 to 1)
     float    a shot that stands still slides aside, a few millimetres a second, what it looks at held (1 the finale's)
     walk     his steps in a shot that is his own eyes on foot: a rise and a nod with every step, wherever the lens goes over the ground at a walker's pace and does not bob by itself (1: episode 5 chapter 4's); or [[from, to], ...]
     soft     a lens that sets off, turns or stops between two frames does it as somebody carrying it would, in about a third of a second (1; 2 twice as slowly); a move that was eased already is left where it is. Or [[from, to], ...]: only there (a shake of the film's own is made softer by it too)
     focus    true: soft behind whoever is nearest the picture's middle, where they are near (hand.mjs FOCUS); or a list from when to on what: [[0, 'face'], [12.5, 0.8], [15, null], [18, [x, y, z]], [21, 'darren'], [24, { on: [x, y, z], k: 1, blur: 1.4 }]] (metres before the lens; a place; a name the
              stage's filmHead(name) knows; null sharp; `k` how strong it is however far that is, for what stands near and soft in front of it)
     keep     true, or [[from, to], ...]: whoever it looks at is turned back into the picture before their face leaves its side (a phone's frame), by KEEPMOST degrees at the most, or by as many as a number here
     place    true, how many degrees it may turn at the most (6), or [[from, to, most], ...]: the lens is turned, never moved, so that the eyes of whoever it looks at stand about where the finale puts them (hand.mjs placeFace: a third of the way down the picture, a little off its middle with room on the side they look to), and no further than that asks: a shot whose eyes stand there already is left as it was made (BAND: within a tenth of a phone's width, a quarter of a desktop's, four hundredths of the height). There at once after a cut,
              else it is let be until they are well out of their place, and then corrected at three hundredths of the picture's height a second, which nobody feels, or inside a turn the film is making itself, which hides it; only for a face that is nine hundredths of the picture's height or more and is turned to be seen (not bowed, not from behind); never so far that somebody else's face goes out of the picture, or a head under the film's bars
     cut      [[from, to, { on: 'ryan', size: 0.3, side: 'left' }], ...]: A CLOSE PICTURE ADDED OVER THE FILM'S OWN SHOT. For those seconds the picture is taken by a lens of its own, that far from the eyes of whoever is named (a name the stage's filmHead knows, or [x, y, z]: whose eyes are nearest that place; nobody named: whom the film looks at) and as long as makes the face so large (brow to chin, a share of the picture's height; or
              [a phone's, a desktop's]); the film runs on underneath, not a word, a turn or a second of it touched. `side`: which side of the person it stands on, 'left' or 'right' of them, or degrees round from straight before them; nothing said: the side the film's own lens is on. `far` how many metres off (1.3), `up` over their eyes. Where a wall
              or somebody stands between, it goes round until it sees them; where nothing sees them the film's own picture stays. If the person goes, or the film goes on to another place, it is over
              there and then. The stage is told, if it has a filmCut(name, how): 'soon' (0.8 s before), 'on', 'draw' (as each of its pictures is about to be drawn, the engine's camera standing where it is taken from: whoever chooses a body's level of detail by the lens chooses again), 'off'
     look     the engine's film look by name and part (looks.mjs): eased in as the film begins (at once from black), out as it ends; another from a moment on (`at`) at once: a film's places change at a cut
     still    [[from, to], ...]: held perfectly still (a letter being read, a photograph looked at)
     blows    [[when, how hard], ...]: something strikes: the lens is thrown and the hand is less steady after
     throw    how far a blow throws it (1; 0: only the unsteadiness)
     at       [[when, { ... }], ...]: from then on these numbers instead of the film's own
   What it finds out by itself: where the film cuts (the lens is suddenly elsewhere): nothing is carried over a cut; whether a shot stands; whose face it looks at. While a minigame is open in a film the hand lets go. A film skipped is never drawn again, so nothing is laid */
import { HAND, FOCUS, PLACE, STEP, c01, smo, onBend, handOf, handN, handK, handLay, breathLay, blowN, stepLong, stepK, stepLay, softStart, softStep, SOFT, focusOf, rackDist, keepTurn, placeFace, placeStart, lagStep, turnTo } from './hand.mjs';
import { LOOKS, lookFrom } from './looks.mjs';
import { headsOf } from './heads.mjs';

const IS = (o) => o !== null && typeof o === 'object', KEYS = ['hand', 'breath', 'float', 'walk', 'soft', 'focus', 'keep', 'place', 'cut', 'look', 'blows'], KEEPMOST = 3.5, PLACEMOST = 6, FLOATMOST = 0.06, HOLD = [0.09, 0.05], PACE = 0.03, PAN = 0.35, BAND = [0.2, 0.5, 0.08], BARS = 0.78, CUTFAR = 1.3, CUTSIDES = [1, 0.6, 1.5, -1, -0.6, 0.2, -1.5];
/* what is declared for one film: its own over '*'; null: nothing */
export function declOf(L, name) {
  if (!IS(L) || !name) return null; const own = Object.prototype.hasOwnProperty.call(L, name) ? L[name] : undefined; if (own === 0 || own === false || own === null) return null;
  const all = name === 'play' || name === 'faint' ? undefined : L['*'], one = (v) => (typeof v === 'number' ? { hand: v } : IS(v) ? v : {}), o = Object.assign({}, one(all), one(own)); return KEYS.some(k => o[k]) || (Array.isArray(o.at) && o.at.length) ? o : null;
}

export function filmLife(THREE, K) {
  const { scene, camera } = K, M0 = new THREE.Matrix4(), I0 = new THREE.Matrix4(), Mr = new THREE.Matrix4(), Mq = new THREE.Matrix4(), Mz = new THREE.Matrix4(), ax = new THREE.Vector3(), V = new THREE.Vector3(), HD = headsOf(THREE, scene), PJ = new THREE.Matrix4(), PI = new THREE.Matrix4();
  const FRESH = () => ({ name: '', D: null, steps: null, laid: false, t: 0, n: 0, wall: 0, b: null, H: null, flo: 0, stand: 0, kh: 0, kb: 0, kf: 0, ev: 1, heads: [], headsAt: -9, who: null, rival: null, rivalT: 0, d: null, dp: 2, dq: 2, d0: 1, d1: 1, rackT: -9, pull: 0, keep: 0, whip: false, v: 0, hx: 0, hz: 1, ph: 0, vy: 0, nods: 0, soft: softStart(5), pf: placeStart(), pl: [0, 0, 0, 0], shot: null, miss: null, told: null, lens: null, all: [], out: [0, 0, 0, 0, 0, 0], foc: null });
  let S = FRESH(); const N = { lays: 0, cuts: [], films: 0 };

  function begin(name, D) { if (S.told && S.told[1] !== 'off') tell(S.told[0], 'off'); S = FRESH(); S.name = name; S.D = D; S.steps = D ? [[-1e9, D]].concat((Array.isArray(D.at) ? D.at : []).map(([t, o]) => [t, Object.assign({}, D, typeof o === 'number' ? { hand: o } : o || {})])) : null; if (D) N.films++; }
  const setAt = (t) => { let o = S.steps[0][1]; for (let i = 1; i < S.steps.length && S.steps[i][0] <= t; i++) o = S.steps[i][1]; return o; };
  /* inside one of the windows: 1, its edges eased */
  const within = (W, t, e) => { let k = 0; for (const [a, b] of Array.isArray(W) ? W : []) k = Math.max(k, smo(c01((t - a + e) / e)) * smo(c01((b + e - t) / e))); return k; };

  /* everybody whose head has a bone, looked for once at each cut */
  function headsRead(t) { S.headsAt = t; S.heads = HD.list(); }
  /* where a point stands in the lens's picture: [across, up (its edges -1 and 1), metres before it] */
  function put(p, m, th, tw) { const dx = p.x - m[12], dy = p.y - m[13], dz = p.z - m[14], z = -(dx * m[8] + dy * m[9] + dz * m[10]); return z > 0.3 ? [(dx * m[0] + dy * m[1] + dz * m[2]) / (z * tw), (dx * m[4] + dy * m[5] + dz * m[6]) / (z * th), z] : null; }
  const spot = (h) => (h.isObject3D ? h.updateWorldMatrix(true, false) || V.setFromMatrixPosition(h.matrixWorld) : V.set(h[0], h[1], h[2])), under = (o, top) => { for (let q = o; q; q = q.parent) if (q === top) return true; return false; };
  /* whose face the shot looks at: the one nearest its middle, the larger the likelier; another takes over only when it has been the better by a clear margin for a third of a second (or at a cut). Everybody near enough to matter is read on the way: `S.all` [{ H, q (across, up, how far), size }] */
  function subject(m, th, tw, dt, whole) {
    let best = null, bs = 9, mine = null, ms = 9; S.all = [];
    for (const h of S.heads) { const e = h.bone.matrixWorld.elements, dx = e[12] - m[12], dy = e[13] - m[13], dz = e[14] - m[14]; if (!whole && (dx * dx + dy * dy + dz * dz > 81 || dx * m[8] + dy * m[9] + dz * m[10] > 0.5)) continue; if (!HD.seen(h)) continue;
      const o = HD.eyes(h, h._e || (h._e = {})), q = put(o.p, m, th, tw); if (!q || q[2] > 8) continue; const size = PLACE.FACE * h.tall / (2 * q[2] * th * BARS), a = { H: h, q, size }; S.all.push(a); if (Math.abs(q[0]) > (h === S.who ? 1.5 : 0.98) || Math.abs(q[1]) > (h === S.who ? 1.2 : 0.98)) continue;
      const s = Math.hypot(q[0] * 0.9, q[1] * 0.7) - Math.min(0.5, 1.2 * size); if (h === S.who) { mine = a; ms = s; } if (s < bs) { bs = s; best = a; } }
    if (!best) { S.who = null; S.rival = null; return null; }
    if (whole || !mine) { S.who = best.H; S.rival = null; return best; }
    if (best.H !== S.who && bs < ms - 0.18) { if (S.rival !== best.H) { S.rival = best.H; S.rivalT = 0; } else S.rivalT += dt; if (S.rivalT > 0.33) { S.who = best.H; S.rival = null; return best; } } else S.rival = null;
    return mine;
  }
  /* how far to turn, and to tip, so that those eyes stand where they should (radians): [turn, tip], no further than `most`, and no further than leaves everybody else's face in the picture and their head under neither bar */
  function placeOf(p, t, th, tw, m, most) { const right = [m[0], m[1], m[2]];
    const e = p.H._e, g = HD.heading(p.H), f = Math.max(-1, Math.min(1, Math.sin(g) * right[0] + Math.cos(g) * right[2])), toLens = e.f.x * m[8] + e.f.y * m[9] + e.f.z * m[10], w = smo(c01((p.size - 0.085) / 0.03)) * smo(c01((e.f.y + 0.62) / 0.2)) * smo(c01((toLens + 0.35) / 0.25)); if (w <= 0) return [0, 0];
    const alone = !S.all.some(a => a !== p && Math.abs(a.q[0]) < 0.95 && a.size > 0.55 * p.size), G = placeFace(S.pf, { id: S.n + '|' + p.H.bone.id, t, sx: p.q[0] * tw, sy: p.q[1] * th, z: p.q[2] / p.H.tall, gx: f, one: alone, stand: false, th, asp: camera.aspect, narrow: camera.aspect < 1, lift: 1 }); if (!G) return [0, 0];
    const ba = Math.atan(BAND[camera.aspect < 1 ? 0 : 1] * tw), bb = Math.atan(BAND[2] * th), past = (v, e) => Math.sign(v) * Math.max(0, Math.abs(v) - e);
    let a = past(G.turn, ba) * w, b = past(G.tip, bb) * w, d = Math.hypot(a, b); if (d > 1e-6) { const k = most * Math.tanh(d / most) / d; a *= k; b *= k; }
    for (const o of S.all) { if (o === p || Math.abs(o.q[0]) > 1 || Math.abs(o.q[1]) > 1 || o.size < 0.03) continue; const z = o.q[2], x = Math.atan(o.q[0] * tw), L = Math.max(Math.abs(x), Math.atan(0.92 * tw) - 0.085 * o.H.tall / z), up = Math.atan(o.q[1] * th + 0.13 * o.H.tall / z), dn = Math.atan(o.q[1] * th - 0.13 * o.H.tall / z), bar = Math.atan(BARS * 0.98 * th);
      a = Math.max(x - L, Math.min(x + L, a)); b = Math.max(Math.min(0, up - bar), Math.min(Math.max(0, dn + bar), b)); }
    return [a, b];
  }

  /* A CLOSE PICTURE OVER THE FILM'S OWN: where its lens stands, worked out as it begins, from where that person stands and which way they are turned then. null: nothing sees them */
  function shotOf(C, m, t) {
    let H = null; if (C.on != null) { const g = Array.isArray(C.on) ? C.on : K.head ? K.head(C.on) : null; if (!g) return null; H = g.isObject3D ? S.heads.find(h => HD.seen(h) && under(h.bone, g)) : S.heads.filter(h => HD.seen(h)).map(h => [h, HD.eyes(h, h._e || (h._e = {})).p]).map(([h, q]) => [h, Math.hypot(q.x - g[0], q.y - g[1], q.z - g[2])]).filter(q => q[1] < 0.8).sort((a, b) => a[1] - b[1]).map(q => q[0])[0]; } else { const th = Math.tan(camera.fov * Math.PI / 360), a = subject(m, th, th * camera.aspect, 0, true); H = a && a.H; }
    if (!H) return null; const e = HD.eyes(H, {}), E = e.p.clone(), y = HD.heading(H), far = (C.far || CUTFAR) * H.tall, side = C.side === 'left' ? 28 : C.side === 'right' ? -28 : typeof C.side === 'number' ? C.side : null;
    let film = turnTo(y, Math.atan2(m[12] - E.x, m[14] - E.z)) * 180 / Math.PI; const a0 = side != null ? side : (film < 0 ? -1 : 1) * Math.max(12, Math.min(40, Math.abs(film)));
    const clear = (x, yy, z) => { const L = Math.hypot(x - E.x, yy - E.y, z - E.z), n = Math.max(2, Math.ceil(L / 0.08)); for (let i = 0; i <= n; i++) { const k = i / n, d = k * L; if (d < 0.22) continue; V.set(E.x + (x - E.x) * k, E.y + (yy - E.y) * k, E.z + (z - E.z) * k); if (K.solid && K.solid(V)) return false; }
      for (const h of S.heads) { if (h === H || !HD.seen(h)) continue; const o = HD.eyes(h, h._e || (h._e = {})).p, k = c01(((o.x - E.x) * (x - E.x) + (o.z - E.z) * (z - E.z)) / (L * L)), dx = E.x + (x - E.x) * k - o.x, dz = E.z + (z - E.z) * k - o.z; if (Math.hypot(dx, dz) < (k > 0.85 ? 0.42 : 0.24) && E.y + (yy - E.y) * k < o.y + 0.25) return false; } return true; };
    for (const q of [1, 0.78]) for (const k of CUTSIDES) { const a = y + a0 * k * Math.PI / 180, x = E.x + Math.sin(a) * far * q, z = E.z + Math.cos(a) * far * q, yy = E.y - 0.02 + (C.up || 0); if (!clear(x, yy, z)) continue;
      return { C, H, x, y: yy, z, E, yaw: Math.atan2(x - E.x, z - E.z), pitch: Math.atan2(E.y - yy, Math.hypot(x - E.x, z - E.z)), pf: placeStart(), t0: t, how: [q, k, a0] }; }
    return null;
  }
  const tell = (C, how) => { if (K.cue && (S.told === null || S.told[0] !== C || S.told[1] !== how)) { S.told = [C, how]; K.cue(C.on, how); } };

  /* laid on the lens as this frame's picture is about to be drawn. c: { t, dur (its end), event (a minigame is open), now (the wall's clock, seconds) } */
  function lay(c) {
    if (S.laid) off(); if (!S.D || !c) return false;
    const t = c.t; let on = null; for (const q of S.cuts || (S.cuts = Array.isArray(S.D.cut) ? S.D.cut : [])) { if (t >= q[0] && t < q[1]) on = q; else if (t >= q[0] - 0.8 && t < q[0]) tell(q[2], 'soon'); else if (S.told && S.told[0] === q[2] && S.told[1] === 'on' && t >= q[1]) tell(q[2], 'off'); }
    const first = S.n === 0, dt = first ? 0 : t - S.t, gap = first || dt < -1e-3 || dt > 0.35, wd = Math.max(0, Math.min(0.25, c.now - S.wall)), O = setAt(t); S.wall = c.now;
    camera.updateWorldMatrix(true, false); const m = camera.matrixWorld.elements, b = { x: m[12], y: m[13], z: m[14], bx: m[8], by: m[9], bz: m[10], fov: camera.fov }, w = S.b;
    /* A CUT: the lens is further than it could have gone by itself since the last picture. (A pan too quick for this is taken for one, which nobody can see: the whole picture is moving) */
    let cut = first || dt < -1e-3, own = 0; const step = Math.max(0, dt);      // (own: how far the film itself turns its lens in this picture)
    if (!cut) { const da = Math.acos(Math.max(-1, Math.min(1, b.bx * w.bx + b.by * w.by + b.bz * w.bz))) * 180 / Math.PI, dp = Math.hypot(b.x - w.x, b.y - w.y, b.z - w.z); const g = Math.min(0.12, step); own = da * Math.PI / 180; cut = dp > 0.12 + 9 * g || da > 4 + 200 * g || Math.abs(b.fov - w.fov) > 2 + 60 * g;      // (after a stall it is given no more than an eighth of a second's way)
     
      if (!cut && dt > 1e-4) { const go = Math.max(dp / dt / 0.05, da / dt / 1.2); S.stand += (1 - smo(c01(go)) - S.stand) * (1 - Math.exp(-dt / 0.35)); } }
    /* (one jump after another is not a row of cuts: it is one quick turn of the lens, and the same hand holds it through) */
    if (S.shot && on && on[2] === S.shot.C) { const e = HD.seen(S.shot.H) ? HD.eyes(S.shot.H, S.shot.e || (S.shot.e = {})).p : null; if (!e || e.distanceTo(S.shot.E) > 2.2) { tell(on[2], 'off'); S.shot = null; S.miss = on[2]; cut = true; S.whip = false; } }
    if ((on ? on[2] : null) !== (S.shot ? S.shot.C : S.miss || null)) { cut = true; S.whip = false; S.shot = null; S.miss = null; if (on) { headsRead(t); S.shot = shotOf(on[2], m, t); if (S.shot) tell(on[2], 'on'); else { S.miss = on[2]; if (!S.said) { S.said = true; console.warn('filmLife: ' + S.name + ' at ' + t.toFixed(1) + ' s: no lens sees ' + (on[2].on == null ? 'anybody' : on[2].on) + '; the film\'s own picture stays'); } } } }
    if (cut && !(S.whip && !first && dt >= -1e-3)) { S.n = dt < -1e-3 ? 1 : S.n + 1; S.H = handOf(S.name + '|' + S.n); S.flo = 0; S.stand = first ? 0 : 1; S.who = null; if (N.cuts.length < 400) N.cuts.push([S.name, +t.toFixed(3)]); } S.whip = cut && !first;
    /* how he goes: the pace of the lens over the ground, which way, the steps taken, and whether it already rises and falls by itself (a film that bobs is not bobbed twice) */
    if (cut || gap) { S.v = 0; S.vy = 0; S.nods = 0; } else if (dt > 1e-4) { const dx = b.x - w.x, dz = b.z - w.z, ds = Math.hypot(dx, dz), v = ds / dt, vy = (b.y - w.y) / dt, k = 1 - Math.exp(-dt / 0.22); S.v += (v - S.v) * k; S.vy += (vy - S.vy) * (1 - Math.exp(-dt / 0.4)); S.nods += (Math.abs(vy - S.vy) - S.nods) * (1 - Math.exp(-dt / 0.4));
      if (v > 0.1) { S.hx += (dx / ds - S.hx) * k; S.hz += (dz / ds - S.hz) * k; } S.ph += ds / stepLong(S.v); }
    S.t = t; S.b = b; const whole = cut || gap, ease = (v, to, T) => (whole ? to : v + (to - v) * (1 - Math.exp(-step / T)));
    S.kh = ease(S.kh, +O.hand || 0, 0.2); S.kb = ease(S.kb, +O.breath || 0, 0.2); S.kf = ease(S.kf, +O.float || 0, 0.2); S.ks = ease(S.ks || 0, Array.isArray(O.walk) ? within(O.walk, t, 0.3) : +O.walk || 0, 0.2);
    S.ev = c.event ? Math.max(0, S.ev - wd / 0.25) : Math.min(1, S.ev + wd / 0.6);
    const quiet = smo(S.ev) * (1 - within(O.still, t, 0.5)), th = Math.tan(camera.fov * Math.PI / 360), tw = th * camera.aspect, edge = smo(c01(t / 0.9)) * smo(c01((c.dur - t) / 0.9));

    /* whom it looks at, asked only where something wants to know; and how far off their eyes stand */
    const X = S.shot, wants = O.focus || O.keep || O.place || S.kf > 0; let p = null; if (!X) S.all = [];
    if (wants && !X) { if ((cut && S.headsAt !== t) || (!S.heads.length && t - S.headsAt > 1)) headsRead(t); p = subject(m, th, tw, step, whole); }
    if (p) { const z = Math.max(0.25, p.q[2]); S.d = S.d == null || whole ? z : S.d + (z - S.d) * (1 - Math.exp(-step / 0.15)); } else if (whole) S.d = null;

    const R = { x: b.x, y: b.y, z: b.z, yaw: Math.atan2(b.bx, b.bz), pitch: Math.asin(Math.max(-1, Math.min(1, -b.by))), roll: 0 }, y0 = R.yaw, p0 = R.pitch; let fov = camera.fov;
    /* THE ADDED PICTURE: from its own lens, those eyes where they should stand in it; a nod is followed late and in part, as the finale follows one */
    if (X) { const e = HD.eyes(X.H, X.e || (X.e = {})), nar = camera.aspect < 1, sz = Array.isArray(X.C.size) ? X.C.size[nar ? 0 : 1] : X.C.size || 0.3; R.x = X.x; R.y = X.y; R.z = X.z; R.yaw = X.yaw; R.pitch = X.pitch;
      fov = Math.max(8, Math.min(75, 2 * Math.atan(PLACE.FACE * X.H.tall / (2 * BARS * sz * Math.hypot(X.x - X.E.x, X.y - X.E.y, X.z - X.E.z))) * 180 / Math.PI)); const h2 = Math.tan(fov * Math.PI / 360), cy = Math.cos(X.yaw), sy = Math.sin(X.yaw), cp = Math.cos(X.pitch), sp = Math.sin(X.pitch), dx = e.p.x - X.x, dy = e.p.y - X.y, dz = e.p.z - X.z, z = Math.max(0.2, -(dx * sy * cp - dy * sp + dz * cy * cp)), x = dx * cy - dz * sy, up = dx * sy * sp + dy * cp + dz * cy * sp;
      const G = placeFace(X.pf, { id: 'cut' + S.n, t, sx: x / z, sy: up / z, z: z / X.H.tall, gx: e.f.x * cy - e.f.z * sy, one: true, stand: false, th: h2, asp: camera.aspect, narrow: nar, lift: 1, side: X.C.room }); if (G) { R.yaw -= G.turn * G.w; R.pitch += G.tip * G.w; } S.d = z; S.stand = 1; }
    /* carried, not slid */
    if (O.soft && !X) { const e = softStep(S.soft, w ? [b.x - w.x, b.y - w.y, b.z - w.z, turnTo(Math.atan2(w.bx, w.bz), y0), p0 - Math.asin(Math.max(-1, Math.min(1, -w.by)))] : [0, 0, 0, 0, 0], step, whole, SOFT.W / Math.max(0.2, typeof O.soft === 'number' ? O.soft : 1), [[0, 3, SOFT.EVEN[0]], [3, 5, SOFT.EVEN[1]]]);
      const k = edge * smo(S.ev) * (1 - within(O.still, t, 0.5)) * (Array.isArray(O.soft) ? within(O.soft, t, 0.2) : 1), d = Math.hypot(e[0], e[1], e[2]), g = Math.hypot(e[3], e[4]), a = d > 1e-9 ? k * SOFT.PLACE * Math.tanh(d / SOFT.PLACE) / d : 0, q = g > 1e-9 ? k * SOFT.TURN * Math.tanh(g / SOFT.TURN) / g : 0;
      R.x -= e[0] * a; R.y -= e[1] * a; R.z -= e[2] * a; R.yaw -= e[3] * q; R.pitch -= e[4] * q; } else if (S.soft.v) S.soft = softStart(5);
    if (S.ks > 0 && !X) { const k = S.ks * stepK(S.v) * (1 - smo(c01((S.nods - 0.02) / 0.05))) * quiet * edge, l = Math.hypot(S.hx, S.hz) || 1; if (k > 1e-4) stepLay(R, S.ph, k, S.hx / l, S.hz / l); }
    /* whose eyes stand where they should: turned there at once after a cut, else in about a second, and held where it is while the film says to be still */
    if (!X) { const W = Array.isArray(O.place) ? O.place : null, held = within(O.still, t, 0.01) > 0.5; let q = [0, 0];
      if (O.place && p && (cut || !held)) { let most = W ? 0 : typeof O.place === 'number' ? O.place : PLACEMOST, k = W ? 0 : 1; for (const [a, z, n] of W || []) { const v = within([[a, z]], t, 0.4); if (v > k) { k = v; most = n || PLACEMOST; } } if (k > 0) q = placeOf(p, t, th, tw, m, most * Math.PI / 180).map(v => v * k); }
      const L = S.pl, far = Math.max(Math.abs(q[0] - L[2]) / (HOLD[0] * 2 * tw), Math.abs(q[1] - L[3]) / (HOLD[1] * 2 * th)); if (cut) { L[0] = L[2] = q[0]; L[1] = L[3] = q[1]; S.go = false; } else if (!held) { if (far > 1) S.go = true; else if (far < 0.25) S.go = false;
        const d = Math.hypot(q[0] - L[2], q[1] - L[3]), v = S.go && d > 1e-6 ? Math.min(1, (PACE * 2 * th * step + PAN * own) / d) : 0, k = 1 - Math.exp(-step / 0.4); for (const n of [0, 1]) { L[n + 2] += (q[n] - L[n + 2]) * v; L[n] += (L[n + 2] - L[n]) * k; } } const k = smo(S.ev) * edge; R.yaw -= L[0] * k; R.pitch += L[1] * k; }
    /* a face turned back into the picture, before the hand is laid, so a sway never lets it out */
    { let g = 0; if (p && O.keep) { const most = (typeof O.keep === 'number' ? O.keep : KEEPMOST) * Math.PI / 180, x = Math.tan(Math.atan(p.q[0] * tw) - S.pl[0]) / tw; g = most * Math.tanh(keepTurn(x, p.q[2], tw) / most) * (Array.isArray(O.keep) ? within(O.keep, t, 0.4) : 1); } S.keep = cut ? g : S.keep + (g - S.keep) * (1 - Math.exp(-step / 0.2)); R.yaw -= S.keep * smo(S.ev) * edge; }
    const kh = handK(t, S.kh * (X && X.C.hand != null ? X.C.hand : 1), 0, c.dur, O.blows) * quiet;
    /* (how far off what it holds is: taken slowly, so that nothing slips aside when it looks at somebody else) */
    { const d = S.d != null ? S.d : S.dp || 2; if (cut) S.dp = S.dq = d; else { const k = 1 - Math.exp(-step / 0.5); S.dq += (d - S.dq) * k; S.dp += (S.dq - S.dp) * k; } }
    if (S.kf > 0 && !cut) S.flo += step * S.stand * S.kf * quiet * HAND.FLOAT * Math.min(3, S.dp);
    if (kh > 1e-4 || S.flo > 0) {
      const d = S.dp, cy = Math.cos(R.pitch), at = [R.x - Math.sin(R.yaw) * cy * d, R.y + Math.sin(R.pitch) * d, R.z - Math.cos(R.yaw) * cy * d];
      if (kh > 1e-4) handLay(R, S.H, t, fov, kh, at, null);
      /* (it never goes further than a hand's breadth: a shot that stands long comes to rest) */
      if (S.flo > 0) { const s = S.H.side * FLOATMOST * Math.tanh(S.flo / FLOATMOST) * edge, a0 = Math.atan2(R.x - at[0], R.z - at[2]), q0 = Math.atan2(at[1] - R.y, Math.hypot(at[0] - R.x, at[2] - R.z)); R.x += Math.cos(R.yaw) * s; R.z -= Math.sin(R.yaw) * s;
        R.yaw += turnTo(a0, Math.atan2(R.x - at[0], R.z - at[2])); R.pitch += Math.atan2(at[1] - R.y, Math.hypot(at[0] - R.x, at[2] - R.z)) - q0; }
    }
    const kb = S.kb * quiet * edge * (X ? 0.6 : 1); if (kb > 1e-4) breathLay(R, t, kb);
    /* a blow: thrown up and aside by up to three hundredths of the picture's height, turned a degree and a half */
    const kt = (O.throw == null ? 1 : +O.throw || 0) * smo(S.ev); if (kt > 0) for (const [tb, wt] of O.blows || []) { const v = blowN(t - tb, wt) * kt; if (v) { const g = 0.03 * 2 * th; R.pitch += v * g; R.yaw += S.H.side * v * g * 0.6; R.roll += S.H.side * v * 1.5 * Math.PI / 180; } }

    /* THE FOCUS */
    if (O.focus && K.focus) {
      let at = 'face'; if (X) at = X.C.focus === false ? null : 'face'; else if (Array.isArray(O.focus)) { at = null; for (const [ta, what] of O.focus) if (t >= ta) at = what; } else if (O.focus !== true) at = O.focus; const own = IS(at) && !Array.isArray(at) ? at : null; if (own) at = own.on === undefined ? 'face' : own.on;
      let z = null; if (at === 'face') z = p || X ? S.d : null; else if (typeof at === 'number') z = at; else if (at != null) { const g = Array.isArray(at) ? at : K.head && K.head(at), h = g && g.isObject3D ? S.heads.find(q => HD.seen(q) && under(q.bone, g)) : null, q = g && put(h ? HD.eyes(h, h._e || (h._e = {})).p : spot(g), m, th, tw); z = q ? q[2] : null; }
      const who = X ? X : at === 'face' ? S.who : JSON.stringify(at); if (z != null) { if (whole || S.foc == null) { S.d0 = S.d1 = z; S.rackT = -9; } else if (who !== S.foc) { S.d0 = S.d1; S.rackT = t; } S.foc = who; }
      const to = z != null ? 1 : 0; S.pull = whole ? to : S.pull + Math.max(-step / 0.5, Math.min(step / 0.5, to - S.pull)); if (z != null) S.d1 = rackDist(S.d0, z, t - S.rackT); if (S.pull <= 0) S.foc = null;
      const f = S.pull > 0 ? focusOf(S.d1, smo(S.pull) * smo(S.ev) * smo(c01((c.dur - t) / 0.6)) * (c.black ? 1 : smo(c01(t / 0.6))), { blur: own && own.blur != null ? own.blur : O.blur, range: own && own.range, k: own && own.k }) : null; K.focus(f ? { dist: S.d1, range: f.range, blur: f.blur } : null);
    } else if (S.foc != null && K.focus) { S.foc = null; S.pull = 0; K.focus(null); }

    /* the difference, laid in the world on the lens as it stands: whatever stands above it in the rig, and however it is turned; an added picture's lens whole */
    const dy = turnTo(y0, R.yaw), dp = R.pitch - p0, o = S.out; o[0] = R.x - b.x; o[1] = R.y - b.y; o[2] = R.z - b.z; o[3] = dy; o[4] = dp; o[5] = R.roll; if (!o.some(v => v !== 0) && !X) return false;
    M0.copy(camera.matrixWorld); I0.copy(camera.matrixWorldInverse);
    if (X) Mr.makeRotationY(R.yaw).multiply(Mq.makeRotationX(R.pitch)).multiply(Mz.makeRotationZ(R.roll)).setPosition(R.x, R.y, R.z);
    else { Mr.makeRotationAxis(ax.set(Math.cos(y0), 0, -Math.sin(y0)), dp).premultiply(Mq.makeRotationY(dy)); Mq.copy(camera.matrixWorld).setPosition(0, 0, 0); Mr.multiply(Mq).multiply(Mz.makeRotationZ(R.roll)).setPosition(R.x, R.y, R.z); }
    if (fov !== camera.fov) { S.lens = camera.fov; PJ.copy(camera.projectionMatrix); PI.copy(camera.projectionMatrixInverse); camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.matrixWorldAutoUpdate = false; camera.matrixWorld.copy(Mr); camera.matrixWorldInverse.copy(Mr).invert(); S.laid = true; N.lays++; if (X && K.cue) K.cue(X.C.on, 'draw'); return true;
  }
  /* taken off: the lens to the last bit as the film had it */
  function off() { if (!S.laid) return; camera.matrixWorldAutoUpdate = true; camera.matrixWorld.copy(M0); camera.matrixWorldInverse.copy(I0); if (S.lens != null) { camera.fov = S.lens; camera.projectionMatrix.copy(PJ); camera.projectionMatrixInverse.copy(PI); S.lens = null; } S.laid = false; }
  /* a film's look, the same object each time it is asked for (the engine reads a new one as a new look) */
  const looks = new Map();
  function lookOf(L, name, t = 0) { const D = declOf(L, name); if (!D) return null; let O = D; for (const [a, o] of Array.isArray(D.at) ? D.at : []) if (t >= a && IS(o)) O = Object.assign({}, D, o); if (!(O.look || O.focus)) return null; const src = O.look || 'plain', key = typeof src === 'string' ? src : JSON.stringify(src); let o = looks.get(key); if (o === undefined) { o = lookFrom(src); looks.set(key, o); } return o; }
  const asksLook = (L) => IS(L) && Object.keys(L).some(k => { const D = declOf(L, k === '*' ? 'intro' : k); return !!D && !!(D.look || D.focus || (Array.isArray(D.at) && D.at.some(a => a[1] && (a[1].look || a[1].focus)))); }), asksFocus = (L) => IS(L) && Object.keys(L).some(k => { const D = declOf(L, k === '*' ? 'intro' : k); return !!D && !!(D.focus || (Array.isArray(D.at) && D.at.some(a => a[1] && a[1].focus))); });
  /* (under the curtain) does any film ask whom it looks at: then everybody is read there */
  const asksHeads = (L) => IS(L) && Object.keys(L).some(k => { const D = declOf(L, k === '*' ? 'intro' : k); return !!D && ['float', 'focus', 'keep', 'place', 'cut'].some(n => D[n] || (Array.isArray(D.at) && D.at.some(a => a[1] && a[1][n]))); });
  return { begin, lay, off, declOf, lookOf, asksLook, asksFocus, warm: (L) => (asksHeads(L) ? HD.warm() : 0), get name() { return S.name; }, get laid() { return S.laid; }, forget: () => { off(); if (S.told && S.told[1] !== 'off') tell(S.told[0], 'off'); S = FRESH(); },
    report: () => ({ film: S.name, on: !!S.D, lays: N.lays, films: N.films, n: S.n, cuts: N.cuts.slice(-60), out: S.out.slice(), kh: S.kh, kb: S.kb, ev: S.ev, stand: S.stand, flo: S.flo, v: S.v, ph: S.ph, nods: S.nods, heads: S.heads.length, who: S.who ? S.who.bone.name + '#' + S.who.bone.id : null, eyes: (a => (a ? { q: a.q, size: a.size } : null))(S.all.find(a => a.H === S.who)), shot: S.shot ? { how: S.shot.how, size: S.shot.C.size, on: S.shot.C.on || null } : null, pl: S.pl.slice(0, 2), d: S.d, pull: S.pull, keep: S.keep, laid: S.laid }) };
}
export { HAND, FOCUS, PLACE, STEP, SOFT, LOOKS, stepLong, stepK, stepLay, softStart, softStep, handOf, handN, handLay, handK, breathLay, blowN, focusOf, rackDist, keepTurn, placeFace, placeStart, lagStep, onBend, lookFrom };
