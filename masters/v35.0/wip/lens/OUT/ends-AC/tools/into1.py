S='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/src/films/shots.mjs'; s=open(S,encoding='utf-8').read()
def one(a,b,n=1):
    global s; assert s.count(a)==n,(a[:140],s.count(a)); s=s.replace(a,b)
one("import { c01, smo, lp, turnTo, onBend, PLACE } from './hand.mjs';","import { c01, smo, lp, turnTo, onBend, PLACE, FOCUS } from './hand.mjs';")
# ---- how much of the picture he takes: the shoulder shot's own sum, for both
a=s.index("    /* HOW MUCH OF THE PICTURE THE NEAR ONE TAKES:"); b=s.index("    /* (first what each place would show",a); blk=s[a:b]
s=s[:a]+s[b:]
blk=blk.replace("    /* HOW MUCH","  /* HOW MUCH",1)
i=blk.index("    const taken = (Q, s) => {"); body=blk[i:].strip()
body=body.replace("const taken = (Q, s) => { const v = see(Q, Ac.x, Ac.y + 0.02, Ac.z);","const takenBy = (Q, s, c, tall) => { const v = see(Q, c.x, c.y + 0.02, c.z);",1).replace("N.tall","tall")
one("  /* ---------------------------------------------------------------- OVER A SHOULDER.", blk[:i]+"  "+body+"\n  /* ---------------------------------------------------------------- OVER A SHOULDER.")
one("mine = [H, N, ...(Array.isArray(C.with)","taken = (Q, s) => takenBy(Q, s, Ac, N.tall), mine = [H, N, ...(Array.isArray(C.with)")
# ---- the kind itself
one("  /* ---------------------------------------------------------------- GOING ALONG */","""  /* ---------------------------------------------------------------- INTO HIS EYES, AND OUT OF THEM. No lens of its own: an offset laid on the film's own eyes, whatever lies on them already (his step, his breath, the hand), whole at his shoulder and nothing at his eyes; so where it ends it IS his own eyes' picture, to the last bit, and nothing is cut.
     Found once: which shoulder, how far aside (as far as leaves him his part of the picture; never so far that it is no shoulder any more), and how far along its way nothing of him is in the picture any more. Everything is said from his own head as he stands, which is not quite where the film's eyes are */
  const HIS = []; for (const [y, r, n] of [[0.17, 0.05, 4], [0.1, 0.115, 8], [0, 0.125, 8], [-0.1, 0.11, 8], [-0.17, 0.085, 6], [-0.25, 0.15, 8], [-0.32, 0.235, 10], [-0.42, 0.26, 10]]) for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; HIS.push([Math.cos(a) * r, y, Math.sin(a) * r * (y < -0.2 ? 0.5 : 1)]); }
  const PASS = { FAR: [0.8, 0.62], UP: 0.05, TAKE: [0.36, 0.3], ASIDE: [0.17, 0.45], CHEEK: [0.2, 0.26], WIDE: 0.82, SEES: 6, NEAREST: 0.17 }, five = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  /* is anything of his head and shoulders in that picture (or the lens inside his head) */
  const heIsIn = (Q, c, yaw, tall) => { const ca = Math.cos(yaw), sa = Math.sin(yaw); return HIS.some(([x, y, z]) => { const s = see(Q, c.x + (ca * x - sa * z) * tall, c.y + y * tall, c.z + (-sa * x - ca * z) * tall); return s && Math.abs(s[0]) < 1.01 && Math.abs(s[1]) < 1.01; }); };
  /* the lens so far along its way (s: 0 at his shoulder, 1 on the film's own eyes): [forward, to the right, up] of the film's eyes. L: { hf, hr, hh: where the middle of his head and his eyes' height are from them, b, a, up, side, go } */
  function wayOf(L, s, tall) { const from = L.hf + 0.085 * tall - L.b, cheek = L.hr + L.side * Math.max(PASS.CHEEK[0], Math.min(PASS.CHEEK[1], L.a)) * tall, k = s < L.go ? smo(s / L.go) : five((s - L.go) / (1 - L.go)); return [from * (1 - s), s < L.go ? lp(L.hr + L.side * L.a, cheek, k) : cheek * (1 - k), (L.hh + L.up) * (1 - smo(s))]; }
  const lookAt = (yaw, pitch, x, y, z, d) => new THREE.Vector3(x - Math.sin(yaw) * Math.cos(pitch) * d, y + Math.sin(pitch) * d, z - Math.cos(yaw) * Math.cos(pitch) * d);
  function intoShot(C, m, t) {
    const name = nameOf(C), H = headOf(name); if (!H) return say(C, t, name + ' is not there: nobody whose eyes the lens could become'), null; const out = C.into !== 'eyes', word = out ? C.into : C.from, e = eyesOf(H), A = e.p.clone(), c = midOf(e, H.tall), tall = H.tall, yaw = Math.atan2(m[8], m[10]), pitch = Math.asin(Math.max(-1, Math.min(1, -m[9]))), ca = Math.cos(yaw), sa = Math.sin(yaw), O = [m[12], m[13], m[14]];
    const hf = -(c.x - O[0]) * sa - (c.z - O[2]) * ca, hr = (c.x - O[0]) * ca - (c.z - O[2]) * sa, hh = A.y - O[1], own = camera.fov, fov0 = pick(C.fov) || own * PASS.WIDE, up = pick(C.up) != null ? pick(C.up) : PASS.UP, want = pick(C.take, PASS.TAKE), P = C.at != null ? spotOf(C.at, new THREE.Vector3()) : null, D = P ? Math.max(1.2, Math.hypot(P.x - O[0], P.y - O[1], P.z - O[2])) : PASS.SEES;
    if (Math.hypot(hf, hr) > 0.6) say(C, t, name + ' stands ' + Math.hypot(hf, hr).toFixed(1) + ' m from the film\\'s own eyes: it goes to those');
    const Z = seedOf('into'), S = Z ? [Z.s] : word === 'right' ? [1] : word === 'left' ? [-1] : C.aside != null ? [Math.sign(pick(C.aside)) || 1] : [1, -1], B0 = pick(C.far, PASS.FAR) * tall, sees = P || lookAt(yaw, pitch, O[0], O[1], O[2], D); let best = null;
    for (const s of S) for (const g of Z ? [Z.g] : C.far != null ? [1] : [1, 0.8, 0.62]) { const L = { hf, hr, hh, b: B0 * g, up, side: s, a: 0, go: 0.8 }, at = (a, k = 0) => { L.a = a; const w = wayOf(L, k, tall), x = O[0] - sa * w[0] + ca * w[1], y = O[1] + w[2], z = O[2] - ca * w[0] - sa * w[1], f = 2 * Math.atan(lp(Math.tan(fov0 * RAD / 2), Math.tan(own * RAD / 2), k)) / RAD, [p, q] = aimed(x, y, z, sees); return { x, y, z, Q: camOf(x, y, z, p, q, f) }; };
      let a = pick(C.aside) != null ? Math.abs(pick(C.aside)) : Z ? Z.a : null; if (a == null) { let lo = PASS.ASIDE[0], hi = PASS.ASIDE[1]; for (let i = 0; i < 7; i++) { a = (lo + hi) / 2; if (takenBy(at(a).Q, s, c, tall)[0] > want) lo = a; else hi = a; } a = hi; }
      const q = at(a), stop = between(c, q.x, q.y, q.z, [H]) || (K.solid && K.solid(V.set(q.x, q.y, q.z), null) ? 2 : 0), bad = wrong(q.Q, [H]), beside = folk.filter(n => n.h !== H).some(n => { const w = at(a, 0.8); return Math.hypot(n.c.x - w.x, n.c.z - w.z) < 0.3; }) ? 1 : 0, score = stop * 4 + bad * 1.2 + beside * 1.5 + (1 - g) * 1.4 + (s < 0 ? 0.01 : 0); if (!best || score < best.score - 1e-6) { let go = 0.9; for (let k = 0.3; k < 0.9; k += 0.02) if (!heIsIn(at(a, k).Q, c, yaw, tall)) { go = k; break; } at(a); best = { score, stop, bad, L: { b: L.b, a, up, side: s, go: Math.max(0.45, Math.min(0.88, go + 0.02)) }, g, q, share: takenBy(q.Q, s, c, tall)[0] }; } if (score < 0.02) break; }
    if (!kept(C, t, best, 'it')) return null; tell(C, t, best, [name]); const secs = out ? pick(C.secs) || 0 : 0; if (C.out || C.stand) say(C, t, 'whoever is left out here, or stands aside, is back where they are as the lens becomes his eyes'); if (secs && secs < 1.4) say(C, t, secs + ' s is short for it: under a second and a half it is a jolt');
    return { stop: best.stop, kind: 'into', seed: { kind: 'into', s: best.L.side, g: best.g, a: best.L.a }, C, H, E: A, P, name, out, L: best.L, tall, D, fov0, shown: !out, x: best.q.x, y: best.q.y, z: best.q.z, fov: fov0, size: 0, how: ['into', out ? C.into : 'eyes', 'by his', best.L.side > 0 ? 'right' : 'left', 'far', +best.L.b.toFixed(2), 'aside', +best.L.a.toFixed(2), 'he takes', Math.round(best.share * 100) + ' %', 'let go at', +best.L.go.toFixed(2)] };
  }
  /* its picture at t: R, the film's own eyes as they would be drawn now ({ x, y, z, yaw, pitch }), taken to where the lens is; back: how wide it is. X.s: how far along; X.shown: is he to be seen */
  function pass(X, R, fov, t, dt, whole) {
    const C = X.C, L = X.L, len = X.t1 - X.t0, a = C.starts || 0, z = X.out ? Math.min(len, a + (pick(C.secs) || len - a)) : len, q = five(c01((t - X.t0 - a) / Math.max(0.05, z - a))), s = X.out ? 1 - q : q, k = (T) => (whole ? 1 : 1 - Math.exp(-Math.max(0, dt) / T)); X.s = s; X.u = q;
    X.h = X.h == null || whole ? R.yaw : X.h + turnTo(X.h, R.yaw) * k(0.3); const ca = Math.cos(X.h), sa = Math.sin(X.h), b = X.b || (X.b = [R.x, R.y, R.z]); [R.x, R.y, R.z].forEach((v, i) => { b[i] += (v - b[i]) * k(0.25); }); const O = [lp(b[0], R.x, s), lp(b[1], R.y, s), lp(b[2], R.z, s)];
    /* (from where his head is now, taken slowly: what sways in him does not sway the lens) */
    if (HD.seen(X.H)) { const e = eyesOf(X.H), c = midOf(e, X.tall); X.c = c; const n = [-(c.x - R.x) * sa - (c.z - R.z) * ca, (c.x - R.x) * ca - (c.z - R.z) * sa, e.p.y - R.y]; if (whole || L.hf == null) [L.hf, L.hr, L.hh] = n; else { L.hf += (n[0] - L.hf) * k(0.3); L.hr += (n[1] - L.hr) * k(0.3); L.hh += (n[2] - L.hh) * k(0.3); } }
    if (s >= 1) { X.shown = false; return fov; } const w = wayOf(L, s, X.tall), A = lookAt(R.yaw, R.pitch, R.x, R.y, R.z, X.D); if (C.at != null) { const p = spotOf(C.at, W); if (p) { X.P = X.P || p.clone(); X.P.lerp(p, k(0.2)); A.lerp(X.P, 1 - smo(c01(s / 0.85))); } }
    R.x = O[0] - sa * w[0] + ca * w[1]; R.y = O[1] + w[2]; R.z = O[2] - ca * w[0] - sa * w[1]; [R.yaw, R.pitch] = aimed(R.x, R.y, R.z, A); const f = 2 * Math.atan(lp(Math.tan(X.fov0 * RAD / 2), Math.tan(fov * RAD / 2), s)) / RAD;
    X.x = R.x; X.y = R.y; X.z = R.z; X.yaw = R.yaw; X.pitch = R.pitch; X.d = Math.hypot(R.x - A.x, R.y - A.y, R.z - A.z);
    /* (seen from the first of his pictures to the last: let go of once, or come once) */
    const c = X.c || X.E, near = Math.hypot(R.x - c.x, R.z - c.z) < PASS.NEAREST * X.tall, seen = !near && heIsIn(camOf(R.x, R.y, R.z, R.yaw, R.pitch, f), c, X.h, X.tall); if (whole) X.shown = X.out ? seen : seen || s < 0.3; else if (X.out) X.shown = X.shown || seen; else X.shown = X.shown && seen; return f;
  }
  /* ---------------------------------------------------------------- GOING ALONG */""")
one("k === 'with' ? withShot(C, m, t) : null; } catch","k === 'with' ? withShot(C, m, t) : k === 'into' ? intoShot(C, m, t) : null; } catch")
# ---- the focus: a middle shot's, and this one's
one("""  function focus(X, t, fov) {
    const C = X.C; let w = C.focus;""","""  function focus(X, t, fov) {
    const C = X.C; let w = C.focus; if (X.kind === 'into') return passFocus(X, w, fov);""")
one("return { z, id, range, k: C.soft != null","range = C.band != null ? +pick(C.band) : bandOf(z, range != null ? range : FOCUS.BAND[0] + FOCUS.BAND[1] * z, X.kind === 'face' || X.kind === 'over' ? X.now || X.size : X.size);\n    return { z, id, range, k: C.soft != null")
one("  /* where the light on them stands (`key`)","""  /* (his shoulder soft before what he sees, until he is let go of; and then it opens, and his own eyes are sharp throughout) */
  function passFocus(X, w, fov) {
    if (w === null || w === false) return null; const k = (1 - smo(c01((X.s - X.L.go) / (1 - X.L.go)))) * (X.C.soft != null ? X.C.soft : 1); if (k < 0.03) return null; const Q = camOf(X.x, X.y, X.z, X.yaw, X.pitch, fov), p = w !== undefined ? spotOf(w, W) : X.C.at != null ? spotOf(X.C.at, W) : null; let z = X.D, s = p && see(Q, p.x, p.y, p.z); if (s) z = s[2]; else { let near = 9; for (const { h, p: q } of folk) { if (h === X.H) continue; const v = see(Q, q.x, q.y, q.z); if (v && Math.abs(v[0]) < 0.6 && Math.abs(v[1]) < 0.7 && v[2] > 1 && v[2] < near) { near = v[2]; z = near; } } }
    X.z1 = X.z1 == null ? z : X.z1 + (z - X.z1) * 0.12; return { z: X.z1, id: 'into' + X.t0, range: X.C.band != null ? +pick(X.C.band) : bandOf(X.z1, FOCUS.BAND[0] + FOCUS.BAND[1] * X.z1, 0), k, blur: X.C.blur != null ? X.C.blur : Math.log2(1.5 * OPENING * 800 / (2 * Math.tan(fov * RAD / 2))) };
  }
  /* where the light on them stands (`key`)""")
one("  return { open, frame, focus, along, keyed, say,","  return { open, frame, pass, focus, along, keyed, say,")
one("X.kind === 'wide' || X.kind === 'thing' ? null : K1;","X.kind === 'wide' || X.kind === 'thing' || X.kind === 'into' ? null : K1;")
open(S,'w',encoding='utf-8').write(s); print('shots.mjs', len(s))

P='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/src/films/over.mjs'; s=open(P,encoding='utf-8').read()
one("lens: null, all: [], out: [0, 0, 0, 0, 0, 0], foc: null });","lens: null, all: [], out: [0, 0, 0, 0, 0, 0], foc: null, into: null });")
one("""  function dress(C, t) {
    if (K.him && !him) { him = true; K.him(true, t); }""","""  function dress(C, t, alone = false) {
    if (K.him && !him && !alone) { him = true; K.him(true, t); }""")
one("  function undress() {","  /* (the lens goes into his eyes: he alone is let go of, whoever else is dressed for that picture stays so) */\n  const letGo = () => { if (him) { him = false; if (K.him) K.him(false, S.t); } };\n  function undress() {")
one("    if (on) dress(on[2], t);","    if (on) dress(on[2], t, !!S.into && S.into.of === on[2] && !S.into.out && !S.into.shown && t >= S.t);      // (gone into his eyes: he is not asked for again)")
one("    if ((on ? on[2] : null) !== (S.shot ? S.shot.of || S.shot.C : S.miss || null)) { cut = true; S.whip = false; S.shot = null; S.miss = null; if (on) {",
"""    const will = on ? on[2] : null, was = S.into ? S.into.of : S.shot ? S.shot.of || S.shot.C : S.miss || null; if (will !== was) {
      /* (the lens has become his eyes: they are the film's own from here, and nothing is cut; or it leaves them, from where it is) */
      if (!(S.into && !S.into.out && !will && dt >= -1e-3 && !first) && !(will && will.into != null && will.into !== 'eyes' && !was && !first)) { cut = true; S.whip = false; } else { S.pull = 0; S.foc = null; }
      S.shot = null; S.miss = null; S.into = null; if (on) {""")
one("S.shot = SH.open(on[2], on[0], on[1], m, t, foundOf(on[2], narrow)); N.opens.push(","S.shot = SH.open(on[2], on[0], on[1], m, t, foundOf(on[2], narrow)); if (S.shot && S.shot.kind === 'into') { S.into = S.shot; S.shot = null; } N.opens.push(")
one("if (S.shot) tell(on[2], 'on'); else { S.miss = on[2];","if (S.shot || S.into) tell(on[2], 'on'); else { S.miss = on[2];")
one("    if (!X && on) undress();      // (nothing sees whom it is of: his own eyes, and he is not before them)","    if (!X && !S.into && on) undress();      // (nothing sees whom it is of: his own eyes, and he is not before them)")
one("    /* THE FOCUS */\n","""    /* INTO HIS EYES: all of the above is his own eyes' picture; the lens stands off it by as much as it still has to go (shots.mjs pass) */
    const I = S.into; if (I) { fov = SH.pass(I, R, fov, t, step, whole); I.fovNow = fov; if (!I.shown) { letGo(); if (S.told && S.told[0] === I.of && S.told[1] !== 'off' && !I.out) tell(I.of, 'off'); } else if (S.told && S.told[1] === 'off') tell(I.of, 'on'); }

    /* THE FOCUS */
""")
one("      const sf = X && X.shot ? SH.focus(X, t, fov) : null; if (X && X.shot) z = sf ? sf.z : null;","      const sf = (X && X.shot) || I ? SH.focus(I || X, t, fov) : null; if ((X && X.shot) || I) z = sf ? sf.z : null; if (I && !sf) S.pull = 0;")
one("lightsStay(X && X.shot ? (X.C.torch != null ? X.C.torch : O.torch != null ? O.torch : 1) : 1, key)","lightsStay(X && X.shot ? (X.C.torch != null ? X.C.torch : O.torch != null ? O.torch : 1) : I && I.C.torch != null ? I.C.torch + (1 - I.C.torch) * smo(I.s) : 1, key)")
one("if (X && K.cue) K.cue(whoOf(X.C), 'draw'); return true;","if ((X || (I && I.shown)) && K.cue) K.cue(whoOf((X || I).C), 'draw'); return true;")
one("if (c.event && X && X.shot && !X.C.game) SH.say(X.C, X.t0,","if (c.event && ((X && X.shot) || I) && !(I || X).C.game) SH.say((I || X).C, (I || X).t0,")
one("outside: () => !!(S.D && S.D.shots && S.shot)","outside: () => !!(S.D && S.D.shots && (S.shot || (S.into && S.into.shown)))")
one("get other() { return !!(S.laid && S.shot); }, get shotAt() { return S.shot && S.shot.shot ? S.shot.t0 : null; }","get other() { return !!(S.laid && (S.shot || (S.into && S.into.shown))); }, get away() { return !!(S.laid && (S.shot || S.into)); }, get shotAt() { return S.into ? S.into.t0 : S.shot && S.shot.shot ? S.shot.t0 : null; }")
one("shots: S.D && S.D.shots ? { all: listed(S.D), now: S.shot","shots: S.D && S.D.shots ? { all: listed(S.D), now: S.into ? { t0: S.into.t0, how: S.into.how.concat(['along', +(S.into.s || 0).toFixed(3), S.into.shown ? 'he is seen' : 'he is let go of']), d: S.into.d, x: S.into.x, y: S.into.y, z: S.into.z, s: S.into.s, shown: S.into.shown, yaw: S.into.yaw, pitch: S.into.pitch, fov: S.into.fovNow, of: [] } : S.shot")
open(P,'w',encoding='utf-8').write(s); print('over.mjs', len(s))

M='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/src/main.js'; s=open(M,encoding='utf-8').read()
one("laid: LIFE.laid, other: LIFE.other, shot: LIFE.shotAt }; },","laid: LIFE.laid, other: LIFE.away, shot: LIFE.shotAt }; },")
open(M,'w',encoding='utf-8').write(s)
B='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/tools/films/board.mjs'; s=open(B,encoding='utf-8').read()
one("at = len < 0.7 ? [s.t0 + len / 2]","at = s.kind === 'into' ? [0.03, 0.35, 0.5, 0.62, 0.74, 0.97].map(k => s.t0 + len * k) : len < 0.7 ? [s.t0 + len / 2]")
open(B,'w',encoding='utf-8').write(s); print('board')
