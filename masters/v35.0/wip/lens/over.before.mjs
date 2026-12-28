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
     place    true, how many degrees it may turn at the most (6), or [[from, to, most], ...]: a face that TODAY'S PICTURE CUTS, or has under one of the film's bars, or nearer than a tenth of the picture's height to an edge, is brought that far in and no further: across for a side, up or down for a bar, by the turn alone, never by a step.
              Whoever stands whole in the picture is left where the film has them, and so is the picture (a blind judge, 24 Dec 2026: placed as the finale places its faces, a shot whose people were whole already gave away the lamp, the tree crowns and the sky for nothing). There at once after a cut, else it is let be until they are well past it, and then
              corrected at three hundredths of the picture's height a second, which nobody feels, or inside a turn the film is making itself, which hides it; only for a face that is eight hundredths of the picture's height or more and is turned to be seen (not bowed, not from behind); never so far that somebody else's face goes out of the picture, or a head under the bars
     cut      [[from, to, { on: 'ryan', size: 0.3, side: 'left' }], ...]: A CLOSE PICTURE ADDED OVER THE FILM'S OWN SHOT. For those seconds the picture is taken by a lens of its own, that far from the eyes of whoever is named (a name the stage's filmHead knows, or [x, y, z]: whose eyes are nearest that place; nobody named: whom the film looks at) and as long as makes the face so large (brow to chin, a share of the picture's height; or
              [a phone's, a desktop's]); the film runs on underneath, not a word, a turn or a second of it touched. `side`: which side of the person it stands on, 'left' or 'right' of them, or degrees round from straight before them ([a phone's, a desktop's]); nothing said: the side the film's own lens is on. `far` how many metres off (1.3), `up` over their eyes ([a phone's, a desktop's]: from higher up whoever stands behind them is in the picture whole), `eye` [x, y, z]: the lens stands THERE, whoever is near ([a phone's, a desktop's]; null: found as ever), for a small room full of people; `only` 'phone' | 'desktop': on that kind of screen alone (whoever speaks is often just outside a phone's narrow picture, where a desktop's has them). What he holds up before his own eyes (a bowl, his hands) is not in it: it is not his eyes' picture. `at`: which side of the picture they stand on, 'left' or 'right' (nothing said: the side that leaves the room before their face as it begins), and there they stay,
              wherever they look afterwards. Where a wall or somebody stands between, or anybody else would be cut by the picture's edge, it goes round to the next of its places; where nothing sees them the film's own picture stays. What light he carries stays in his hand: a torch is never brought near with the lens. If the person goes, or the film goes on to another place, it is over
              there and then. The stage is told, if it has a filmCut(name, how): 'soon' (0.8 s before), 'on', 'draw' (as each of its pictures is about to be drawn, the engine's camera standing where it is taken from: whoever chooses a body's level of detail by the lens chooses again), 'off'
     shots    [{ t, face: 'lily', size: 0.3 }, ...]: THE FILM SHOT AGAIN (R291, 28 Dec 2026): a whole cut list laid over it, each picture from a lens of its own until the next one's second; `eyes: true` is the film's own picture. The language and what it knows: shots.mjs. Where a film has `shots`, its `cut` is not read. Everything else a
              film says here (hand, float, focus, look, blows, still) lies under them; `torch: 0`: what light he carries is not in them, `key`: it stands where they are lit from (never dark by a lamp the less, so no program is made anew). If the stage has a `filmHim`, it is told before and after each picture that is not his own eyes: he stands where they are
     look     the engine's film look by name and part (looks.mjs): eased in as the film begins (at once from black), out as it ends; another from a moment on (`at`) at once: a film's places change at a cut
     still    [[from, to], ...]: held perfectly still (a letter being read, a photograph looked at)
     blows    [[when, how hard], ...]: something strikes: the lens is thrown and the hand is less steady after
     throw    how far a blow throws it (1; 0: only the unsteadiness)
     at       [[when, { ... }], ...]: from then on these numbers instead of the film's own
   What it finds out by itself: where the film cuts (the lens is suddenly elsewhere): nothing is carried over a cut; whether a shot stands; whose face it looks at. While a minigame is open in a film the hand lets go. A film skipped is never drawn again, so nothing is laid */
import { HAND, FOCUS, PLACE, STEP, c01, smo, onBend, handOf, handN, handK, handLay, breathLay, blowN, stepLong, stepK, stepLay, softStart, softStep, SOFT, focusOf, rackDist, keepTurn, placeFace, placeStart, lagStep, turnTo } from './hand.mjs';
import { LOOKS, lookFrom } from './looks.mjs';
import { headsOf } from './heads.mjs';
import { shotsOf, windowsOf, kindOf, nameOf } from './shots.mjs';

const IS = (o) => o !== null && typeof o === 'object', KEYS = ['hand', 'breath', 'float', 'walk', 'soft', 'focus', 'keep', 'place', 'cut', 'shots', 'look', 'blows'], KEEPMOST = 3.5, PLACEMOST = 6, FLOATMOST = 0.06, HOLD = [0.045, 0.03], PACE = 0.03, PAN = 0.35, QUICK = 0.35, BARS = 0.78, NEAR = 0.2 * BARS, FACEBOX = [0.075, 0.045, 0.115], CUTFAR = 1.3, CUTSIDES = [1, 0.6, -1, -0.6, 1.3, -1.3, 0.2, 1.6, -1.6], BODY = [[0, 0.1], [-0.25, 0.25], [-0.5, 0.29], [-0.8, 0.27], [-1.15, 0.2]];
/* what is declared for one film: its own over '*'; null: nothing */
export function declOf(L, name) {
  if (!IS(L) || !name) return null; const own = Object.prototype.hasOwnProperty.call(L, name) ? L[name] : undefined; if (own === 0 || own === false || own === null) return null;
  const all = name === 'play' || name === 'faint' ? undefined : L['*'], one = (v) => (typeof v === 'number' ? { hand: v } : IS(v) ? v : {}), o = Object.assign({}, one(all), one(own)); return KEYS.some(k => o[k]) || (Array.isArray(o.at) && o.at.length) ? o : null;
}

export function filmLife(THREE, K) {
  const { scene, camera } = K, M0 = new THREE.Matrix4(), I0 = new THREE.Matrix4(), Mr = new THREE.Matrix4(), Mq = new THREE.Matrix4(), Mz = new THREE.Matrix4(), ax = new THREE.Vector3(), V = new THREE.Vector3(), HD = headsOf(THREE, scene), PJ = new THREE.Matrix4(), PI = new THREE.Matrix4();
  const FRESH = () => ({ name: '', D: null, steps: null, laid: false, t: 0, n: 0, wall: 0, b: null, H: null, flo: 0, stand: 0, kh: 0, kb: 0, kf: 0, ev: 1, heads: [], headsAt: -9, who: null, rival: null, rivalT: 0, d: null, da: 2, nz: null, nzAt: -9, nk: 1, dp: 2, dq: 2, d0: 1, d1: 1, rackT: -9, pull: 0, keep: 0, whip: false, v: 0, hx: 0, hz: 1, ph: 0, vy: 0, nods: 0, soft: softStart(5), pf: placeStart(), pl: [0, 0, 0, 0], shot: null, miss: null, told: null, lens: null, all: [], out: [0, 0, 0, 0, 0, 0], foc: null });
  let S = FRESH(); const N = { lays: 0, cuts: [], films: 0 }, SH = shotsOf(THREE, { camera, HD, heads: () => S.heads, group: (n) => (K.head ? K.head(n) : null), solid: K.solid });
  /* whom a picture is of, for the stage: an added one says it (`on`), a shot by its kind */
  const whoOf = (C) => (kindOf(C) ? nameOf(C) : C.on);
  /* FOR A PICTURE THAT IS NOT HIS OWN EYES: he is there (filmHim), somebody is left out of it, somebody stands a little aside; and all of it is put back when it has been drawn */
  let him = false; const cheats = [];
  function dress(C, t) {
    if (K.him && !him) { him = true; K.him(true, t); } if (!C || !(C.out || C.stand) || cheats.length) return; const g = (n) => { const q = K.head && K.head(n); return q && q.isObject3D ? q : null; };
    for (const n of C.out || []) { const q = g(n); if (q) { cheats.push([q, q.visible, null]); q.visible = false; } }
    for (const n in C.stand || {}) { const q = g(n), [x = 0, z = 0, a = 0] = C.stand[n]; if (!q) continue; cheats.push([q, null, [q.position.x, q.position.z, q.rotation.y]]); q.position.x += x; q.position.z += z; q.rotation.y += a * Math.PI / 180; q.updateMatrixWorld(true); }
  }
  function undress() { for (const [q, v, p] of cheats) { if (v !== null) q.visible = v; if (p) { q.position.x = p[0]; q.position.z = p[1]; q.rotation.y = p[2]; q.updateMatrixWorld(true); } } cheats.length = 0; if (him) { him = false; if (K.him) K.him(false, S.t); } }

  function begin(name, D) { if (S.told && S.told[1] !== 'off') tell(S.told[0], 'off'); S = FRESH(); S.name = name; S.D = D; SH.begin(name); S.steps = D ? [[-1e9, D]].concat((Array.isArray(D.at) ? D.at : []).map(([t, o]) => [t, Object.assign({}, D, typeof o === 'number' ? { hand: o } : o || {})])) : null; if (D) N.films++; }
  const setAt = (t) => { let o = S.steps[0][1]; for (let i = 1; i < S.steps.length && S.steps[i][0] <= t; i++) o = S.steps[i][1]; return o; };
  /* inside one of the windows: 1, its edges eased */
  const within = (W, t, e) => { let k = 0; for (const [a, b] of Array.isArray(W) ? W : []) k = Math.max(k, smo(c01((t - a + e) / e)) * smo(c01((b + e - t) / e))); return k; };

  /* everybody whose head has a bone, looked for once at each cut */
  /* (and on the same way through, every small thing: HD.nearest) */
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
  /* how far to turn, and to tip, so that a face the picture cuts (or has under a bar, or within a tenth of the height of an edge) stands that tenth inside it (radians): [turn, tip]; nothing where it stands so already; no further than `most`, and no further than leaves everybody else's face in the picture and their head under neither bar */
  function placeOf(th, tw, m, most) { let p = null, a = 0, b = 0, best = 0; const in1 = (v, lo, hi) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)));
    for (const o of S.all) { if (o.size < 0.07) continue; const e = o.H._e, toLens = e.f.x * m[8] + e.f.y * m[9] + e.f.z * m[10], w = smo(c01((o.size - 0.07) / 0.025)) * smo(c01((e.f.y + 0.62) / 0.2)) * smo(c01((toLens + 0.35) / 0.25)), T = o.H.tall / o.q[2]; if (w <= 0 || Math.abs(o.q[0]) - FACEBOX[0] * T / tw > 0.96 || Math.abs(o.q[1]) > 1) continue;      // (bowed, from behind; or nothing of that face is in the picture at all)
      const half = tw - FACEBOX[0] * T, ex = Math.max(0, half - Math.min(NEAR * th, 0.35 * half)), mv = Math.min(NEAR * th, Math.max(0, 0.3 * (BARS * th - 0.08 * T))), sx = o.q[0] * tw, sy = o.q[1] * th, u = Math.atan(sx) - Math.atan(in1(sx, -ex, ex)), v = Math.atan(sy) - Math.atan(in1(sy, mv - BARS * th + FACEBOX[2] * T, BARS * th - mv - FACEBOX[1] * T));      // (a face that fills the picture is only asked to be whole: a third of the room it leaves, not a tenth of the height, or every sway of it would be answered)
      if (Math.hypot(u, v) < 1e-6) continue;
      const k = w * o.size * (o.H === S.placed ? 1.3 : 1); if (k > best) { best = k; p = o; a = u * w; b = v * w; } }      // (of two that are cut, the nearer; and the one it was, until the other is clearly nearer)
    S.placed = p && p.H; if (!p) return [0, 0]; { const d = Math.hypot(a, b), k = most * Math.tanh(d / most) / Math.max(1e-9, d); a *= k; b *= k; }
    for (const o of S.all) { if (o === p || Math.abs(o.q[0]) > 1 || Math.abs(o.q[1]) > 1 || o.size < 0.03) continue; const z = o.q[2], x = Math.atan(o.q[0] * tw), L = Math.max(Math.abs(x), Math.atan(0.92 * tw) - 0.085 * o.H.tall / z), up = Math.atan(o.q[1] * th + 0.13 * o.H.tall / z), dn = Math.atan(o.q[1] * th - 0.13 * o.H.tall / z), bar = Math.atan(BARS * 0.98 * th);
      a = Math.max(x - L, Math.min(x + L, a)); b = Math.max(Math.min(0, up - bar), Math.min(Math.max(0, dn + bar), b)); }
    return [a, b];
  }

  /* A CLOSE PICTURE OVER THE FILM'S OWN: where its lens stands, worked out as it begins, from where that person stands and which way they are turned then. null: nothing sees them */
  function shotOf(C, m, t) {
    let H = null; if (C.on != null) { const g = Array.isArray(C.on) ? C.on : K.head ? K.head(C.on) : null; if (!g) return null; H = g.isObject3D ? S.heads.find(h => HD.seen(h) && under(h.bone, g)) : S.heads.filter(h => HD.seen(h)).map(h => [h, HD.eyes(h, h._e || (h._e = {})).p]).map(([h, q]) => [h, Math.hypot(q.x - g[0], q.y - g[1], q.z - g[2])]).filter(q => q[1] < 0.8).sort((a, b) => a[1] - b[1]).map(q => q[0])[0]; } else { const th = Math.tan(camera.fov * Math.PI / 360), a = subject(m, th, th * camera.aspect, 0, true); H = a && a.H; }
    if (!H) return null; const e = HD.eyes(H, {}), E = e.p.clone(), y = HD.heading(H), far = (C.far || CUTFAR) * H.tall, cs = Array.isArray(C.side) ? C.side[camera.aspect < 1 ? 0 : 1] : C.side, side = cs === 'left' ? 28 : cs === 'right' ? -28 : typeof cs === 'number' ? cs : null;
    let film = turnTo(y, Math.atan2(m[12] - E.x, m[14] - E.z)) * 180 / Math.PI; const a0 = side != null ? side : (film < 0 ? -1 : 1) * Math.max(12, Math.min(40, Math.abs(film)));
    const clear = (x, yy, z) => { const L = Math.hypot(x - E.x, yy - E.y, z - E.z), n = Math.max(2, Math.ceil(L / 0.08)); for (let i = 0; i <= n; i++) { const k = i / n, d = k * L; if (d < 0.22) continue; V.set(E.x + (x - E.x) * k, E.y + (yy - E.y) * k, E.z + (z - E.z) * k); if (K.solid && K.solid(V, E)) return false; }
      for (const h of S.heads) { if (h === H || !HD.seen(h)) continue; const o = HD.eyes(h, h._e || (h._e = {})).p, k = c01(((o.x - E.x) * (x - E.x) + (o.z - E.z) * (z - E.z)) / (L * L)), dx = E.x + (x - E.x) * k - o.x, dz = E.z + (z - E.z) * k - o.z; if (Math.hypot(dx, dz) < (k > 0.85 ? 0.42 : 0.24) && E.y + (yy - E.y) * k < o.y + 0.25) return false; } return true; };
    /* the picture as it will be from there: which way its lens looks, how wide, and which side of it they stand on */
    const asp = camera.aspect, nar = asp < 1, atOf = Array.isArray(C.at) ? C.at[nar ? 0 : 1] : C.at, seenFrom = (x, yy, z) => { const X = { C, H, x, y: yy, z, E, yaw: Math.atan2(x - E.x, z - E.z), pitch: Math.atan2(E.y - yy, Math.hypot(x - E.x, z - E.z)), pf: placeStart(), t0: t }, h2 = Math.tan(cutFov(X) * Math.PI / 360), L = Math.hypot(x - E.x, yy - E.y, z - E.z);
      const G = placeFace(placeStart(), { id: 'at', t, sx: 0, sy: 0, z: L / H.tall, gx: e.f.x * Math.cos(X.yaw) - e.f.z * Math.sin(X.yaw), one: true, stand: false, th: h2, asp, narrow: nar, lift: 1 }); X.sd = X.at = atOf === 'left' || atOf === 'right' ? (atOf === 'left' ? -1 : 1) * (nar ? 0.28 : 0.24) : G ? Math.tan(-G.turn) / (h2 * asp) : 0; X.up0 = G ? -G.tip : 0; X.look = [X.yaw + Math.atan(X.sd * h2 * asp), X.pitch + (G ? G.tip * G.w : 0), h2]; return X; };
    /* how much of anybody else the picture's left and right edges cut (shares of its half width, all of them together): a shoulder with no head on it at the side of a face is what an eye goes to first */
    const cutOthers = (X) => { const [a, p, h2] = X.look, w2 = h2 * asp, ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(p), sp = Math.sin(p); let bad = 0;
      for (const h of S.heads) { if (h === H || !HD.seen(h)) continue; const o = HD.eyes(h, h._e || (h._e = {})).p; let most = 0;
        for (const [d, r] of BODY) { const dx = o.x - X.x, dy = o.y + d * h.tall - X.y, dz = o.z - X.z, zc = -(dx * sa * cp - dy * sp + dz * ca * cp); if (zc < 0.3 || zc > 9) continue; const yc = (dx * sa * sp + dy * cp + dz * ca * sp) / (zc * h2), xc = (dx * ca - dz * sa) / (zc * w2), q = r * h.tall / (zc * w2); if (Math.abs(yc) > BARS + 0.1 * h.tall / (zc * h2)) continue;
          const lo = xc - q, hi = xc + q; if (lo < -1 && hi > -1) most = Math.max(most, Math.min(hi, 1) + 1); if (hi > 1 && lo < 1) most = Math.max(most, 1 - Math.max(lo, -1)); }
        /* (and a head half behind theirs reads as one person with two) */
        const T = (v, r) => { const dx = v.x - X.x, dy = v.y + 0.03 - X.y, dz = v.z - X.z, zc = -(dx * sa * cp - dy * sp + dz * ca * cp); return zc > 0.3 ? [(dx * ca - dz * sa) / (zc * h2), (dx * sa * sp + dy * cp + dz * ca * sp) / (zc * h2), r / (zc * h2), zc] : null; }, u = T(E, 0.13 * H.tall), v = T(o, 0.12 * h.tall);
        /* (nor a face in the picture with the top of its head over the bar) */
        if (v && v[3] < 9 && Math.abs(v[0]) < asp && Math.abs(v[1]) < BARS) { const top = v[1] + 0.17 * h.tall / (v[3] * h2); if (top > BARS) most = Math.max(most, 0.6 * (top - BARS) / (0.3 * h.tall / (v[3] * h2))); }
        /* (nor somebody standing behind them with no head at all: their shoulders in the picture and their face over the bar) */
        else if (v && v[3] < 9 && v[1] >= BARS && Math.abs(v[0]) < asp + 0.12 * h.tall / (v[3] * h2) && v[1] - 0.42 * h.tall / (v[3] * h2) < BARS) most = Math.max(most, 0.5);
        if (u && v && v[3] > u[3] && v[3] < 9) { const d = Math.hypot(v[0] - u[0], v[1] - u[1]); if (d < u[2] + v[2]) most = Math.max(most, 0.25 * Math.min(1, (u[2] + v[2] - d) / v[2])); }
        bad += most; } return bad; };
    const own = C.eye && (Array.isArray(C.eye[0]) || C.eye[0] === null ? C.eye[nar ? 0 : 1] : C.eye); if (own) { const X = seenFrom(own[0], own[1], own[2]); X.how = ['eye', ...own]; return X; }
    const tried = []; let best = null; for (const q of [1, 0.78]) for (const k of CUTSIDES) { if (Math.abs(a0 * k) > 62) continue; const a = y + a0 * k * Math.PI / 180, x = E.x + Math.sin(a) * far * q, z = E.z + Math.cos(a) * far * q, yy = E.y - 0.02 + ((Array.isArray(C.up) ? C.up[nar ? 0 : 1] : C.up) || 0); if (!clear(x, yy, z)) continue;
      const X = seenFrom(x, yy, z), bad = cutOthers(X); X.how = [q, k, +a0.toFixed(1), +bad.toFixed(3)]; X.tried = tried; tried.push([q, k, X.how[3]]); if (bad < 0.02) return X; if (!best || bad < best.how[3]) best = X; }
    return best;
  }
  /* how wide the added picture's lens is: as wide as makes the face so large */
  const cutFov = (X) => { const nar = camera.aspect < 1, sz = Array.isArray(X.C.size) ? X.C.size[nar ? 0 : 1] : X.C.size || 0.3; return Math.max(8, Math.min(75, 2 * Math.atan(PLACE.FACE * X.H.tall / (2 * BARS * sz * Math.hypot(X.x - X.E.x, X.y - X.E.y, X.z - X.E.z))) * 180 / Math.PI)); };
  /* WHAT LIGHT HE CARRIES (a torch is hung on the engine's lens) stays where the film has it, whatever is laid on the lens: an added picture stands a metre from a face, and with the torch in it that face was burnt as by a flash (the same judge) */
  /* (`key`: that same lamp stood where a shot wants its light, src/films/shots.mjs: its place, its aim, its strength and its cone are numbers handed to the graphics chip each picture, never a new program; every one of them is put back by off()) */
  const lights = [], lamps = []; function lightsStay(k = 1, key = null) { lights.length = 0; lamps.length = 0; if (k !== 1) for (const l of camera.children) if (l.isLight) { lights.push([l, l.matrixWorldAutoUpdate, l.intensity]); l.intensity *= k; }
    for (const l of camera.children) if (l.isLight) for (const o of l.target && l.target.parent === camera ? [l, l.target] : [l]) { if (o.matrixAutoUpdate) o.updateMatrix(); o.matrixWorld.multiplyMatrices(M0, o.matrix); lights.push([o, o.matrixWorldAutoUpdate]); o.matrixWorldAutoUpdate = false; }
    if (!key) return true; const l = camera.children.find(q => q.isSpotLight && q.visible && q.target); if (!l) return false; lamps.push([l, l.intensity, l.angle, l.penumbra, l.decay, l.distance, l.color.getHex()]); l.intensity = key.k * key.f * key.f; l.angle = key.wide; l.penumbra = 0.9; l.decay = 2; l.distance = 0; if (key.color != null) l.color.setHex(key.color);
    l.matrixWorld.makeTranslation(key.at[0], key.at[1], key.at[2]); l.target.matrixWorld.makeTranslation(key.to[0], key.to[1], key.to[2]); return true; }
  const tell = (C, how) => { if (K.cue && (S.told === null || S.told[0] !== C || S.told[1] !== how)) { S.told = [C, how]; K.cue(whoOf(C), how); } };

  /* laid on the lens as this frame's picture is about to be drawn. c: { t, dur (its end), event (a minigame is open), now (the wall's clock, seconds) } */
  function lay(c) {
    if (S.laid) off(); if (!S.D || !c) return false;
    const t = c.t, narrow = camera.aspect < 1; if (S.D.shots && S.narrow !== narrow) { if (S.narrow != null) { S.shot = null; S.miss = null; } S.narrow = narrow; S.cuts = windowsOf(S.D.shots, narrow, c.dur).filter(q => kindOf(q[2]) !== 'eyes'); }
    let on = null; for (const q of S.cuts || (S.cuts = Array.isArray(S.D.cut) ? S.D.cut : [])) { if (!S.D.shots && q[2] && q[2].only && (q[2].only === 'phone') !== narrow) continue; if (t >= q[0] && t < q[1]) on = q; else if (t >= q[0] - 0.8 && t < q[0]) tell(q[2], 'soon'); else if (S.told && S.told[0] === q[2] && S.told[1] === 'on' && t >= q[1]) tell(q[2], 'off'); }
    const first = S.n === 0, dt = first ? 0 : t - S.t, gap = first || dt < -1e-3 || dt > 0.35, wd = Math.max(0, Math.min(0.25, c.now - S.wall)), O = setAt(t); S.wall = c.now;
    camera.updateWorldMatrix(true, false); const m = camera.matrixWorld.elements, b = { x: m[12], y: m[13], z: m[14], bx: m[8], by: m[9], bz: m[10], fov: camera.fov }, w = S.b;
    /* A CUT: the lens is further than it could have gone by itself since the last picture. (A pan too quick for this is taken for one, which nobody can see: the whole picture is moving) */
    let cut = first || dt < -1e-3, own = 0; const step = Math.max(0, dt);      // (own: how far the film itself turns its lens in this picture)
    if (!cut) { const da = Math.acos(Math.max(-1, Math.min(1, b.bx * w.bx + b.by * w.by + b.bz * w.bz))) * 180 / Math.PI, dp = Math.hypot(b.x - w.x, b.y - w.y, b.z - w.z); const g = Math.min(0.12, step); own = da * Math.PI / 180; cut = dp > 0.12 + 9 * g || da > 4 + 200 * g || Math.abs(b.fov - w.fov) > 2 + 60 * g;      // (after a stall it is given no more than an eighth of a second's way)
      if (!cut && dt > 1e-4) { const go = Math.max(dp / dt / 0.05, da / dt / 1.2); S.stand += (1 - smo(c01(go)) - S.stand) * (1 - Math.exp(-dt / 0.35)); } }
    /* (one jump after another is not a row of cuts: it is one quick turn of the lens, and the same hand holds it through) */
    if (on) dress(on[2], t);
    if (S.shot && !S.shot.shot && on && on[2] === S.shot.C) { const e = HD.seen(S.shot.H) ? HD.eyes(S.shot.H, S.shot.e || (S.shot.e = {})).p : null; if (!e || e.distanceTo(S.shot.E) > 2.2) { tell(on[2], 'off'); S.shot = null; S.miss = on[2]; cut = true; S.whip = false; } }
    if ((on ? on[2] : null) !== (S.shot ? S.shot.of || S.shot.C : S.miss || null)) { cut = true; S.whip = false; S.shot = null; S.miss = null; if (on) { headsRead(t); S.shot = S.D.shots ? SH.open(on[2], on[0], on[1], m, t) : shotOf(on[2], m, t); if (S.shot) tell(on[2], 'on'); else { S.miss = on[2]; if (!S.said && !S.D.shots) { S.said = true; console.warn('filmLife: ' + S.name + ' at ' + t.toFixed(1) + ' s: no lens sees ' + (on[2].on == null ? 'anybody' : on[2].on) + '; the film\'s own picture stays'); } } } }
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
    /* A THING HELD UP BEFORE THE LENS (a telephone to be read, a card, a cup; nearer than a metre) is what the hand turns round then, and the nearer it is the less it drifts: six centimetres aside, which nobody sees in a room, carry a telephone at arm's length half out of a phone's picture. Asked at a cut and eight times a second */
    if (X) S.nz = null; else if (S.kf > 0 || S.kh > 0) { if (whole || t < S.nzAt || t - S.nzAt > 0.12) { const back = whole || t < S.nzAt; S.nzAt = t; S.nz = HD.nearest(m, th, tw, t, back); } } S.nk = ease(S.nk, S.nz == null ? 1 : Math.max(0.15, Math.min(1, S.nz)), 0.4);

    const R = { x: b.x, y: b.y, z: b.z, yaw: Math.atan2(b.bx, b.bz), pitch: Math.asin(Math.max(-1, Math.min(1, -b.by))), roll: 0 }, y0 = R.yaw, p0 = R.pitch; let fov = camera.fov;
    /* THE ADDED PICTURE: from its own lens, those eyes where they should stand in it; a nod is followed late and in part, as the finale follows one */
    if (!X && on) undress();      // (nothing sees whom it is of: his own eyes, and he is not before them)
    if (X && X.shot) { fov = SH.frame(X, t, step, whole); R.x = X.x; R.y = X.y; R.z = X.z; R.yaw = X.yaw; R.pitch = X.pitch; R.roll = (X.C.roll || 0) * Math.PI / 180; S.d = X.d; S.stand = X.moves || X.C.hand === 0 ? 0 : 1; }
    else if (X) { const e = HD.eyes(X.H, X.e || (X.e = {})), nar = camera.aspect < 1; R.x = X.x; R.y = X.y; R.z = X.z; R.yaw = X.yaw; R.pitch = X.pitch;
      fov = cutFov(X); const h2 = Math.tan(fov * Math.PI / 360), cy = Math.cos(X.yaw), sy = Math.sin(X.yaw), cp = Math.cos(X.pitch), sp = Math.sin(X.pitch), dx = e.p.x - X.x, dy = e.p.y - X.y, dz = e.p.z - X.z, z = Math.max(0.2, -(dx * sy * cp - dy * sp + dz * cy * cp)), x = dx * cy - dz * sy, up = dx * sy * sp + dy * cp + dz * cy * sp;
      /* (he keeps his side of the picture, as far over as leaves his head whole however he turns; and a head that has gone further than a hand's breadth from there is followed, as a hand follows it, a third of a second late: a quick look is his own, and nobody wanders about in his own picture) */
      const w2 = h2 * camera.aspect, gx = e.f.x * cy - e.f.z * sy, k1 = (T) => 1 - Math.exp(-step / T); X.g = X.eye ? X.g + (gx - X.g) * k1(0.35) : gx;
      const g = Math.min(1, Math.abs(X.g)), u = X.H.tall / (z * w2), size = PLACE.FACE * u * camera.aspect / (2 * BARS), back = (X.g * X.sd < 0 ? 0.085 * g + Math.hypot(0.115 * g, 0.09 * Math.sqrt(1 - g * g)) : 0.1) * u, room = 0.9 - back + smo(c01((size - 0.36) / 0.08)) * (Math.max(0, 0.78 - 0.032 * u) - 0.9 + back), want = Math.sign(X.sd) * Math.min(Math.abs(X.sd), Math.max(-0.2, room)); X.at = X.eye ? X.at + (want - X.at) * k1(0.4) : want;
      const G = placeFace(X.pf, { id: 'cut' + S.n, t, sx: x / z, sy: up / z, z: z / X.H.tall, gx, one: true, stand: false, th: h2, asp: camera.aspect, narrow: nar, lift: 1, side: X.at }); if (G) {
        const most = (v, l) => v - l * Math.tanh(v / l), ex = Math.atan(x / z) - G.turn, ey = Math.atan(up / z) - G.tip, far = [most(ex - Math.atan(X.at * w2), Math.atan((nar ? 0.13 : 0.09) * w2)), most(ey - X.up0, Math.atan(0.09 * h2))], f = X.f || (X.f = [...far, ...far]), k = k1(0.13); for (const i of [0, 1]) { f[i] += (far[i] - f[i]) * k; f[i + 2] += (f[i] - f[i + 2]) * k; } R.yaw -= G.turn + f[2]; R.pitch += G.tip + f[3]; X.eye = [Math.tan(ex - f[2]) / w2, Math.tan(ey - f[3]) / h2]; } S.d = z; S.stand = 1; }
    /* carried, not slid */
    if (O.soft && !X) { const e = softStep(S.soft, w ? [b.x - w.x, b.y - w.y, b.z - w.z, turnTo(Math.atan2(w.bx, w.bz), y0), p0 - Math.asin(Math.max(-1, Math.min(1, -w.by)))] : [0, 0, 0, 0, 0], step, whole, SOFT.W / Math.max(0.2, typeof O.soft === 'number' ? O.soft : 1), [[0, 3, SOFT.EVEN[0]], [3, 5, SOFT.EVEN[1]]]);
      const k = edge * smo(S.ev) * (1 - within(O.still, t, 0.5)) * (Array.isArray(O.soft) ? within(O.soft, t, 0.2) : 1), d = Math.hypot(e[0], e[1], e[2]), g = Math.hypot(e[3], e[4]), a = d > 1e-9 ? k * SOFT.PLACE * Math.tanh(d / SOFT.PLACE) / d : 0, q = g > 1e-9 ? k * SOFT.TURN * Math.tanh(g / SOFT.TURN) / g : 0;
      R.x -= e[0] * a; R.y -= e[1] * a; R.z -= e[2] * a; R.yaw -= e[3] * q; R.pitch -= e[4] * q; } else if (S.soft.v) S.soft = softStart(5);
    if (S.ks > 0 && !X) { const k = S.ks * stepK(S.v) * (1 - smo(c01((S.nods - 0.02) / 0.05))) * quiet * edge, l = Math.hypot(S.hx, S.hz) || 1; if (k > 1e-4) stepLay(R, S.ph, k, S.hx / l, S.hz / l); }
    /* whose eyes stand where they should: turned there at once after a cut, else in about a second, and held where it is while the film says to be still */
    if (!X) { const W = Array.isArray(O.place) ? O.place : null, held = within(O.still, t, 0.01) > 0.5; let q = [0, 0];
      if (O.place && S.all.length && (cut || !held)) { let most = W ? 0 : typeof O.place === 'number' ? O.place : PLACEMOST, k = W ? 0 : 1; for (const [a, z, n] of W || []) { const v = within([[a, z]], t, 0.4); if (v > k) { k = v; most = n || PLACEMOST; } } if (k > 0) q = placeOf(th, tw, m, most * Math.PI / 180).map(v => v * k); }
      const L = S.pl, far = Math.max(Math.abs(q[0] - L[2]) / (HOLD[0] * 2 * tw), Math.abs(q[1] - L[3]) / (HOLD[1] * 2 * th)); if (cut) { L[0] = L[2] = q[0]; L[1] = L[3] = q[1]; S.go = false; } else if (!held) { if (own > QUICK * step) { q = [L[2], L[3]]; S.go = false; }      // (faces passing in a quick turn of the film's ask for nothing; where the turn slows down onto somebody, it is brought in under the end of it)
        else if (!q[0] && !q[1]) S.go = Math.abs(L[2]) + Math.abs(L[3]) > 1e-4; else if (far > 1) S.go = true; else if (far < 0.25) S.go = false;      // (nobody cut any more: back to the film's own aim)
        const d = Math.hypot(q[0] - L[2], q[1] - L[3]), v = S.go && d > 1e-6 ? Math.min(1, (PACE * 2 * th * step + PAN * own) / d) : 0, k = 1 - Math.exp(-step / 0.4); for (const n of [0, 1]) { L[n + 2] += (q[n] - L[n + 2]) * v; L[n] += (L[n + 2] - L[n]) * k; } } const k = smo(S.ev) * edge; R.yaw -= L[0] * k; R.pitch += L[1] * k; }
    /* a face turned back into the picture, before the hand is laid, so a sway never lets it out */
    { let g = 0; if (p && O.keep) { const most = (typeof O.keep === 'number' ? O.keep : KEEPMOST) * Math.PI / 180, x = Math.tan(Math.atan(p.q[0] * tw) - S.pl[0]) / tw; g = most * Math.tanh(keepTurn(x, p.q[2], tw) / most) * (Array.isArray(O.keep) ? within(O.keep, t, 0.4) : 1); } S.keep = cut ? g : S.keep + (g - S.keep) * (1 - Math.exp(-step / 0.2)); R.yaw -= S.keep * smo(S.ev) * edge; }
    const kh = handK(t, S.kh * (X && X.C.hand != null ? X.C.hand : 1), 0, c.dur, O.blows) * quiet;
    /* (how far off what it holds is: taken slowly, so that nothing slips aside when it looks at somebody else) */
    { if (S.d != null) S.da = S.d; else if (cut) S.da = 2; const d = Math.min(S.nz != null && S.d == null ? 9 : S.da, S.nz != null ? S.nz : 9); if (cut) S.dp = S.dq = d; else { const k = 1 - Math.exp(-step / 0.5); S.dq += (d - S.dq) * k; S.dp += (S.dq - S.dp) * k; } }
    if (S.kf > 0 && !cut) S.flo += step * S.stand * S.kf * quiet * HAND.FLOAT * Math.min(3, S.dp);
    if (kh > 1e-4 || S.flo > 0) {
      const d = S.dp, cy = Math.cos(R.pitch), at = [R.x - Math.sin(R.yaw) * cy * d, R.y + Math.sin(R.pitch) * d, R.z - Math.cos(R.yaw) * cy * d];
      if (kh > 1e-4) handLay(R, S.H, t, fov, kh, at, null);
      /* (it never goes further than a hand's breadth: a shot that stands long comes to rest) */
      if (S.flo > 0) { const s = S.H.side * FLOATMOST * S.nk * Math.tanh(S.flo / FLOATMOST) * edge, a0 = Math.atan2(R.x - at[0], R.z - at[2]), q0 = Math.atan2(at[1] - R.y, Math.hypot(at[0] - R.x, at[2] - R.z)); R.x += Math.cos(R.yaw) * s; R.z -= Math.sin(R.yaw) * s;
        R.yaw += turnTo(a0, Math.atan2(R.x - at[0], R.z - at[2])); R.pitch += Math.atan2(at[1] - R.y, Math.hypot(at[0] - R.x, at[2] - R.z)) - q0; }
    }
    const kb = S.kb * quiet * edge * (X ? 0.6 : 1); if (kb > 1e-4) breathLay(R, t, kb);
    /* a blow: thrown up and aside by up to three hundredths of the picture's height, turned a degree and a half */
    const kt = (O.throw == null ? 1 : +O.throw || 0) * smo(S.ev); if (kt > 0) for (const [tb, wt] of O.blows || []) { const v = blowN(t - tb, wt) * kt; if (v) { const g = 0.03 * 2 * th; R.pitch += v * g; R.yaw += S.H.side * v * g * 0.6; R.roll += S.H.side * v * 1.5 * Math.PI / 180; } }

    /* THE FOCUS */
    if (O.focus && K.focus) {
      let at = 'face'; if (X) at = X.C.focus === false ? null : 'face'; else if (Array.isArray(O.focus)) { at = null; for (const [ta, what] of O.focus) if (t >= ta) at = what; } else if (O.focus !== true) at = O.focus; const own = IS(at) && !Array.isArray(at) ? at : null; if (own) at = own.on === undefined ? 'face' : own.on;
      let z = null; if (at === 'face') z = p || X ? S.d : null; else if (typeof at === 'number') z = at; else if (at != null) { const g = Array.isArray(at) ? at : K.head && K.head(at), h = g && g.isObject3D ? S.heads.find(q => HD.seen(q) && under(q.bone, g)) : null, q = g && put(h ? HD.eyes(h, h._e || (h._e = {})).p : spot(g), m, th, tw); z = q ? q[2] : null; }
      const sf = X && X.shot ? SH.focus(X, t, fov) : null; if (X && X.shot) z = sf ? sf.z : null;
      const who = sf ? sf.id : X ? X : at === 'face' ? S.who : JSON.stringify(at); if (z != null) { if (whole || S.foc == null) { S.d0 = S.d1 = z; S.rackT = -9; } else if (who !== S.foc) { S.d0 = S.d1; S.rackT = t; } S.foc = who; }
      const to = z != null ? 1 : 0; S.pull = whole ? to : S.pull + Math.max(-step / 0.5, Math.min(step / 0.5, to - S.pull)); if (z != null) S.d1 = rackDist(S.d0, z, t - S.rackT); if (S.pull <= 0) S.foc = null;
      const f = S.pull > 0 ? focusOf(S.d1, smo(S.pull) * smo(S.ev) * smo(c01((c.dur - t) / 0.6)) * (c.black ? 1 : smo(c01(t / 0.6))), { blur: sf && sf.blur != null ? sf.blur : own && own.blur != null ? own.blur : O.blur, range: own && own.range, k: sf ? sf.k : own && own.k }) : null; K.focus(f ? { dist: S.d1, range: f.range, blur: f.blur, edge: true } : null);
    } else if (S.foc != null && K.focus) { S.foc = null; S.pull = 0; K.focus(null); }

    /* the difference, laid in the world on the lens as it stands: whatever stands above it in the rig, and however it is turned; an added picture's lens whole */
    const dy = turnTo(y0, R.yaw), dp = R.pitch - p0, o = S.out; o[0] = R.x - b.x; o[1] = R.y - b.y; o[2] = R.z - b.z; o[3] = dy; o[4] = dp; o[5] = R.roll; if (!o.some(v => v !== 0) && !X) return false;
    M0.copy(camera.matrixWorld); I0.copy(camera.matrixWorldInverse);
    if (X) Mr.makeRotationY(R.yaw).multiply(Mq.makeRotationX(R.pitch)).multiply(Mz.makeRotationZ(R.roll)).setPosition(R.x, R.y, R.z);
    else { Mr.makeRotationAxis(ax.set(Math.cos(y0), 0, -Math.sin(y0)), dp).premultiply(Mq.makeRotationY(dy)); Mq.copy(camera.matrixWorld).setPosition(0, 0, 0); Mr.multiply(Mq).multiply(Mz.makeRotationZ(R.roll)).setPosition(R.x, R.y, R.z); }
    if (fov !== camera.fov) { S.lens = camera.fov; PJ.copy(camera.projectionMatrix); PI.copy(camera.projectionMatrixInverse); camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.matrixWorldAutoUpdate = false; camera.matrixWorld.copy(Mr); camera.matrixWorldInverse.copy(Mr).invert(); { const key = X && X.shot ? SH.keyed(X, O.key) : null; if (!lightsStay(X && X.shot ? (X.C.torch != null ? X.C.torch : O.torch != null ? O.torch : 1) : 1, key)) SH.say(X.C, X.t0, 'no lamp of his burns here to light them with (key)'); if (c.event && X && X.shot && !X.C.game) SH.say(X.C, X.t0, 'a game is open under this picture: his own eyes there (eyes), or game: true'); } S.laid = true; N.lays++; if (X && K.cue) K.cue(whoOf(X.C), 'draw'); return true;
  }
  /* taken off: the lens to the last bit as the film had it */
  function off() { undress(); if (!S.laid) return; for (const [l, a, b, c, d, e, h] of lamps) { l.intensity = a; l.angle = b; l.penumbra = c; l.decay = d; l.distance = e; l.color.setHex(h); } lamps.length = 0; for (let i = lights.length - 1; i >= 0; i--) { const [o, a, v] = lights[i]; o.matrixWorldAutoUpdate = a; if (v !== undefined) o.intensity = v; } lights.length = 0; camera.matrixWorldAutoUpdate = true; camera.matrixWorld.copy(M0); camera.matrixWorldInverse.copy(I0); if (S.lens != null) { camera.fov = S.lens; camera.projectionMatrix.copy(PJ); camera.projectionMatrixInverse.copy(PI); S.lens = null; } S.laid = false; }
  /* a film's look, the same object each time it is asked for (the engine reads a new one as a new look) */
  const looks = new Map();
  function lookOf(L, name, t = 0) { const D = declOf(L, name); if (!D) return null; let O = D; for (const [a, o] of Array.isArray(D.at) ? D.at : []) if (t >= a && IS(o)) O = Object.assign({}, D, o); if (!(O.look || O.focus)) return null; const src = O.look || 'plain', key = typeof src === 'string' ? src : JSON.stringify(src); let o = looks.get(key); if (o === undefined) { o = lookFrom(src); looks.set(key, o); } return o; }
  const asksLook = (L) => IS(L) && Object.keys(L).some(k => { const D = declOf(L, k === '*' ? 'intro' : k); return !!D && !!(D.look || D.focus || (Array.isArray(D.at) && D.at.some(a => a[1] && (a[1].look || a[1].focus)))); }), asksFocus = (L) => IS(L) && Object.keys(L).some(k => { const D = declOf(L, k === '*' ? 'intro' : k); return !!D && !!(D.focus || (Array.isArray(D.at) && D.at.some(a => a[1] && a[1].focus))); });
  /* a film's shots as this screen has them, for whoever photographs or steps them */
  const listed = (D) => (D && D.shots ? windowsOf(D.shots, camera.aspect < 1, Infinity).map(([a, b, C], i) => ({ i, t0: a, t1: b, kind: kindOf(C), who: whoOf(C) || null, why: C.why || null })) : null);
  /* (under the curtain) does any film ask whom it looks at: then everybody is read there */
  const asksHeads = (L) => IS(L) && Object.keys(L).some(k => { const D = declOf(L, k === '*' ? 'intro' : k); return !!D && ['float', 'focus', 'keep', 'place', 'cut', 'shots'].some(n => D[n] || (Array.isArray(D.at) && D.at.some(a => a[1] && a[1][n]))); });
  return { begin, lay, off, declOf, list: (L, name) => listed(declOf(L, name)), lookOf, asksLook, asksFocus, warm: (L) => (asksHeads(L) ? HD.warm() : 0), get name() { return S.name; }, get laid() { return S.laid; }, get other() { return !!(S.laid && S.shot); }, get shotAt() { return S.shot && S.shot.shot ? S.shot.t0 : null; }, forget: () => { off(); if (S.told && S.told[1] !== 'off') tell(S.told[0], 'off'); S = FRESH(); },
    report: () => ({ film: S.name, on: !!S.D, lays: N.lays, films: N.films, n: S.n, cuts: N.cuts.slice(-60), notes: SH.notes.slice(), shots: S.D && S.D.shots ? { all: listed(S.D), now: S.shot && S.shot.shot ? { t0: S.shot.t0, how: S.shot.how, d: S.shot.d, x: S.shot.x, y: S.shot.y, z: S.shot.z, now: S.shot.now } : null } : null, out: S.out.slice(), kh: S.kh, kb: S.kb, ev: S.ev, stand: S.stand, flo: S.flo, nz: S.nz, v: S.v, ph: S.ph, nods: S.nods, heads: S.heads.length, who: S.who ? S.who.bone.name + '#' + S.who.bone.id : null, eyes: (a => (a ? { q: a.q, size: a.size } : null))(S.all.find(a => a.H === S.who)), shot: S.shot ? { how: S.shot.how, size: S.shot.C.size, on: whoOf(S.shot.C) || null, sd: +(S.shot.sd || 0).toFixed(3), tried: S.shot.tried, eye: S.shot.eye } : null, pl: S.pl.slice(0, 2), d: S.d, pull: S.pull, keep: S.keep, laid: S.laid, faces: S.D ? S.heads.filter(h => HD.seen(h)).map(h => { const e = HD.eyes(h, h._r || (h._r = {})); return [h.bone.id, ...[e.p.x, e.p.y, e.p.z, h.tall, e.f.x, e.f.y, e.f.z].map(v => +v.toFixed(4))]; }) : [] }) };
}
export { HAND, FOCUS, PLACE, STEP, SOFT, LOOKS, stepLong, stepK, stepLay, softStart, softStep, handOf, handN, handLay, handK, breathLay, blowN, focusOf, rackDist, keepTurn, placeFace, placeStart, lagStep, onBend, lookFrom };
