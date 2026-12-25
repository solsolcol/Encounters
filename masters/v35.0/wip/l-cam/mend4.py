L0='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/'
# mend4.py: the fresh judge's four mends in over.mjs (24 Dec 2026, 23:58, MAIN's word on judge2)
p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/t2/src/films/over.mjs'; s=open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/over.laid.mjs',encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
# --- the words
i=s.index("     place    true, how many degrees"); j=s.index("     cut      [[from, to,")
s=s[:i]+"""     place    true, how many degrees it may turn at the most (6), or [[from, to, most], ...]: a face that TODAY'S PICTURE CUTS, or has under one of the film's bars, or nearer than a tenth of the picture's height to an edge, is brought that far in and no further: across for a side, up or down for a bar, by the turn alone, never by a step.
              Whoever stands whole in the picture is left where the film has them, and so is the picture (a blind judge, 24 Dec 2026: placed as the finale places its faces, a shot whose people were whole already gave away the lamp, the tree crowns and the sky for nothing). There at once after a cut, else it is let be until they are well past it, and then
              corrected at three hundredths of the picture's height a second, which nobody feels, or inside a turn the film is making itself, which hides it; only for a face that is eight hundredths of the picture's height or more and is turned to be seen (not bowed, not from behind); never so far that somebody else's face goes out of the picture, or a head under the bars
"""+s[j:]
rep("`side`: which side of the person it stands on, 'left' or 'right' of them, or degrees round from straight before them; nothing said: the side the film's own lens is on. `far` how many metres off (1.3), `up` over their eyes. Where a wall\n              or somebody stands between, it goes round until it sees them; where nothing sees them the film's own picture stays.",
    "`side`: which side of the person it stands on, 'left' or 'right' of them, or degrees round from straight before them; nothing said: the side the film's own lens is on. `far` how many metres off (1.3), `up` over their eyes. `at`: which side of the picture they stand on, 'left' or 'right' (nothing said: the side that leaves the room before their face as it begins), and there they stay,\n              wherever they look afterwards. Where a wall or somebody stands between, or anybody else would be cut by the picture's edge, it goes round to the next of its places; where nothing sees them the film's own picture stays. What light he carries stays in his hand: a torch is never brought near with the lens.")
# --- numbers
rep("HOLD = [0.09, 0.05]","HOLD = [0.045, 0.03]")
rep("PAN = 0.35, BAND = [0.2, 0.5, 0.08], BARS = 0.78, CUTFAR = 1.3, CUTSIDES = [1, 0.6, 1.5, -1, -0.6, 0.2, -1.5];",
    "PAN = 0.35, BARS = 0.78, NEAR = 0.2 * BARS, FACEBOX = [0.075, 0.045, 0.115], CUTFAR = 1.3, CUTSIDES = [1, 0.6, -1, -0.6, 1.3, -1.3, 0.2, 1.6, -1.6], BODY = [[0, 0.1], [-0.25, 0.25], [-0.5, 0.29], [-0.8, 0.27], [-1.15, 0.2]];")
# --- 1. a face is brought in only where the picture cuts it
i=s.index("  /* how far to turn, and to tip, so that those eyes stand where they should"); j=s.index("  /* A CLOSE PICTURE OVER THE FILM'S OWN: where its lens stands")
s=s[:i]+"""  /* how far to turn, and to tip, so that a face the picture cuts (or has under a bar, or within a tenth of the height of an edge) stands that tenth inside it (radians): [turn, tip]; nothing where it stands so already; no further than `most`, and no further than leaves everybody else's face in the picture and their head under neither bar */
  function placeOf(th, tw, m, most) { let p = null, a = 0, b = 0, best = 0; const in1 = (v, lo, hi) => (lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)));
    for (const o of S.all) { if (o.size < 0.07) continue; const e = o.H._e, toLens = e.f.x * m[8] + e.f.y * m[9] + e.f.z * m[10], w = smo(c01((o.size - 0.07) / 0.025)) * smo(c01((e.f.y + 0.62) / 0.2)) * smo(c01((toLens + 0.35) / 0.25)), T = o.H.tall / o.q[2]; if (w <= 0 || Math.abs(o.q[0]) - FACEBOX[0] * T / tw > 0.96 || Math.abs(o.q[1]) > 1) continue;      // (bowed, from behind; or nothing of that face is in the picture at all)
      const half = tw - FACEBOX[0] * T, ex = Math.max(0, half - Math.min(NEAR * th, 0.35 * half)), mv = Math.min(NEAR * th, Math.max(0, 0.3 * (BARS * th - 0.08 * T))), sx = o.q[0] * tw, sy = o.q[1] * th, u = Math.atan(sx) - Math.atan(in1(sx, -ex, ex)), v = Math.atan(sy) - Math.atan(in1(sy, mv - BARS * th + FACEBOX[2] * T, BARS * th - mv - FACEBOX[1] * T));      // (a face that fills the picture is only asked to be whole: a third of the room it leaves, not a tenth of the height, or every sway of it would be answered)\n      if (Math.hypot(u, v) < 1e-6) continue;
      const k = w * o.size * (o.H === S.placed ? 1.3 : 1); if (k > best) { best = k; p = o; a = u * w; b = v * w; } }      // (of two that are cut, the nearer; and the one it was, until the other is clearly nearer)
    S.placed = p && p.H; if (!p) return [0, 0]; { const d = Math.hypot(a, b), k = most * Math.tanh(d / most) / Math.max(1e-9, d); a *= k; b *= k; }
    for (const o of S.all) { if (o === p || Math.abs(o.q[0]) > 1 || Math.abs(o.q[1]) > 1 || o.size < 0.03) continue; const z = o.q[2], x = Math.atan(o.q[0] * tw), L = Math.max(Math.abs(x), Math.atan(0.92 * tw) - 0.085 * o.H.tall / z), up = Math.atan(o.q[1] * th + 0.13 * o.H.tall / z), dn = Math.atan(o.q[1] * th - 0.13 * o.H.tall / z), bar = Math.atan(BARS * 0.98 * th);
      a = Math.max(x - L, Math.min(x + L, a)); b = Math.max(Math.min(0, up - bar), Math.min(Math.max(0, dn + bar), b)); }
    return [a, b];
  }

"""+s[j:]
rep("if (k > 0) q = placeOf(p, t, th, tw, m, most * Math.PI / 180).map(v => v * k); }","if (k > 0) q = placeOf(th, tw, m, most * Math.PI / 180).map(v => v * k); }")
rep("if (O.place && p && (cut || !held))","if (O.place && S.all.length && (cut || !held))")
# --- 3 and 4: nobody else cut by its edge; where they stand in the picture is settled as it begins
rep("""    for (const q of [1, 0.78]) for (const k of CUTSIDES) { const a = y + a0 * k * Math.PI / 180, x = E.x + Math.sin(a) * far * q, z = E.z + Math.cos(a) * far * q, yy = E.y - 0.02 + (C.up || 0); if (!clear(x, yy, z)) continue;
      return { C, H, x, y: yy, z, E, yaw: Math.atan2(x - E.x, z - E.z), pitch: Math.atan2(E.y - yy, Math.hypot(x - E.x, z - E.z)), pf: placeStart(), t0: t, how: [q, k, a0] }; }
    return null;
  }""","""    /* the picture as it will be from there: which way its lens looks, how wide, and which side of it they stand on */
    const asp = camera.aspect, nar = asp < 1, seenFrom = (x, yy, z) => { const X = { C, H, x, y: yy, z, E, yaw: Math.atan2(x - E.x, z - E.z), pitch: Math.atan2(E.y - yy, Math.hypot(x - E.x, z - E.z)), pf: placeStart(), t0: t }, h2 = Math.tan(cutFov(X) * Math.PI / 360), L = Math.hypot(x - E.x, yy - E.y, z - E.z);
      const G = placeFace(placeStart(), { id: 'at', t, sx: 0, sy: 0, z: L / H.tall, gx: e.f.x * Math.cos(X.yaw) - e.f.z * Math.sin(X.yaw), one: true, stand: false, th: h2, asp, narrow: nar, lift: 1 }); X.sd = X.at = C.at === 'left' || C.at === 'right' ? (C.at === 'left' ? -1 : 1) * (nar ? 0.28 : 0.24) : G ? Math.tan(-G.turn) / (h2 * asp) : 0; X.up0 = G ? -G.tip : 0; X.look = [X.yaw + Math.atan(X.sd * h2 * asp), X.pitch + (G ? G.tip * G.w : 0), h2]; return X; };
    /* how much of anybody else the picture's left and right edges cut (shares of its half width, all of them together): a shoulder with no head on it at the side of a face is what an eye goes to first */
    const cutOthers = (X) => { const [a, p, h2] = X.look, w2 = h2 * asp, ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(p), sp = Math.sin(p); let bad = 0;
      for (const h of S.heads) { if (h === H || !HD.seen(h)) continue; const o = HD.eyes(h, h._e || (h._e = {})).p; let most = 0;
        for (const [d, r] of BODY) { const dx = o.x - X.x, dy = o.y + d * h.tall - X.y, dz = o.z - X.z, zc = -(dx * sa * cp - dy * sp + dz * ca * cp); if (zc < 0.3 || zc > 9) continue; const yc = (dx * sa * sp + dy * cp + dz * ca * sp) / (zc * h2), xc = (dx * ca - dz * sa) / (zc * w2), q = r * h.tall / (zc * w2); if (Math.abs(yc) > BARS + 0.1 * h.tall / (zc * h2)) continue;
          const lo = xc - q, hi = xc + q; if (lo < -1 && hi > -1) most = Math.max(most, Math.min(hi, 1) + 1); if (hi > 1 && lo < 1) most = Math.max(most, 1 - Math.max(lo, -1)); }
        /* (and a head half behind theirs reads as one person with two) */
        const T = (v, r) => { const dx = v.x - X.x, dy = v.y + 0.03 - X.y, dz = v.z - X.z, zc = -(dx * sa * cp - dy * sp + dz * ca * cp); return zc > 0.3 ? [(dx * ca - dz * sa) / (zc * h2), (dx * sa * sp + dy * cp + dz * ca * sp) / (zc * h2), r / (zc * h2), zc] : null; }, u = T(E, 0.13 * H.tall), v = T(o, 0.12 * h.tall);
        /* (nor a face in the picture with the top of its head over the bar) */
        if (v && v[3] < 9 && Math.abs(v[0]) < asp && Math.abs(v[1]) < BARS) { const top = v[1] + 0.17 * h.tall / (v[3] * h2); if (top > BARS) most = Math.max(most, 0.6 * (top - BARS) / (0.3 * h.tall / (v[3] * h2))); }
        if (u && v && v[3] > u[3] && v[3] < 9) { const d = Math.hypot(v[0] - u[0], v[1] - u[1]); if (d < u[2] + v[2]) most = Math.max(most, 0.25 * Math.min(1, (u[2] + v[2] - d) / v[2])); }
        bad += most; } return bad; };
    const tried = []; let best = null; for (const q of [1, 0.78]) for (const k of CUTSIDES) { if (Math.abs(a0 * k) > 62) continue; const a = y + a0 * k * Math.PI / 180, x = E.x + Math.sin(a) * far * q, z = E.z + Math.cos(a) * far * q, yy = E.y - 0.02 + (C.up || 0); if (!clear(x, yy, z)) continue;
      const X = seenFrom(x, yy, z), bad = cutOthers(X); X.how = [q, k, +a0.toFixed(1), +bad.toFixed(3)]; X.tried = tried; tried.push([q, k, X.how[3]]); if (bad < 0.02) return X; if (!best || bad < best.how[3]) best = X; }
    return best;
  }
  /* how wide the added picture's lens is: as wide as makes the face so large */
  const cutFov = (X) => { const nar = camera.aspect < 1, sz = Array.isArray(X.C.size) ? X.C.size[nar ? 0 : 1] : X.C.size || 0.3; return Math.max(8, Math.min(75, 2 * Math.atan(PLACE.FACE * X.H.tall / (2 * BARS * sz * Math.hypot(X.x - X.E.x, X.y - X.E.y, X.z - X.E.z))) * 180 / Math.PI)); };
  /* WHAT LIGHT HE CARRIES (a torch is hung on the engine's lens) stays where the film has it, whatever is laid on the lens: an added picture stands a metre from a face, and with the torch in it that face was burnt as by a flash (the same judge) */
  const lights = []; function lightsStay() { lights.length = 0; for (const l of camera.children) if (l.isLight) for (const o of l.target && l.target.parent === camera ? [l, l.target] : [l]) { if (o.matrixAutoUpdate) o.updateMatrix(); o.matrixWorld.multiplyMatrices(M0, o.matrix); lights.push([o, o.matrixWorldAutoUpdate]); o.matrixWorldAutoUpdate = false; } }""")
rep("""    if (X) { const e = HD.eyes(X.H, X.e || (X.e = {})), nar = camera.aspect < 1, sz = Array.isArray(X.C.size) ? X.C.size[nar ? 0 : 1] : X.C.size || 0.3; R.x = X.x; R.y = X.y; R.z = X.z; R.yaw = X.yaw; R.pitch = X.pitch;
      fov = Math.max(8, Math.min(75, 2 * Math.atan(PLACE.FACE * X.H.tall / (2 * BARS * sz * Math.hypot(X.x - X.E.x, X.y - X.E.y, X.z - X.E.z))) * 180 / Math.PI)); const h2""","""    if (X) { const e = HD.eyes(X.H, X.e || (X.e = {})), nar = camera.aspect < 1; R.x = X.x; R.y = X.y; R.z = X.z; R.yaw = X.yaw; R.pitch = X.pitch;
      fov = cutFov(X); const h2""")
rep("""      const G = placeFace(X.pf, { id: 'cut' + S.n, t, sx: x / z, sy: up / z, z: z / X.H.tall, gx: e.f.x * cy - e.f.z * sy, one: true, stand: false, th: h2, asp: camera.aspect, narrow: nar, lift: 1, side: X.C.room }); if (G) { R.yaw -= G.turn * G.w; R.pitch += G.tip * G.w; } S.d = z; S.stand = 1; }""","""      /* (he keeps his side of the picture, as far over as leaves his head whole however he turns; and a head that has gone further than a hand's breadth from there is followed, as a hand follows it, a third of a second late: a quick look is his own, and nobody wanders about in his own picture) */
      const w2 = h2 * camera.aspect, gx = e.f.x * cy - e.f.z * sy, k1 = (T) => 1 - Math.exp(-step / T); X.g = X.eye ? X.g + (gx - X.g) * k1(0.35) : gx;
      const g = Math.min(1, Math.abs(X.g)), u = X.H.tall / (z * w2), size = PLACE.FACE * u * camera.aspect / (2 * BARS), back = (X.g * X.sd < 0 ? 0.085 * g + Math.hypot(0.115 * g, 0.09 * Math.sqrt(1 - g * g)) : 0.1) * u, room = 0.9 - back + smo(c01((size - 0.36) / 0.08)) * (Math.max(0, 0.78 - 0.032 * u) - 0.9 + back), want = Math.sign(X.sd) * Math.min(Math.abs(X.sd), Math.max(-0.2, room)); X.at = X.eye ? X.at + (want - X.at) * k1(0.4) : want;
      const G = placeFace(X.pf, { id: 'cut' + S.n, t, sx: x / z, sy: up / z, z: z / X.H.tall, gx, one: true, stand: false, th: h2, asp: camera.aspect, narrow: nar, lift: 1, side: X.at }); if (G) {
        const most = (v, l) => v - l * Math.tanh(v / l), ex = Math.atan(x / z) - G.turn, ey = Math.atan(up / z) - G.tip, far = [most(ex - Math.atan(X.at * w2), Math.atan((nar ? 0.13 : 0.09) * w2)), most(ey - X.up0, Math.atan(0.09 * h2))], f = X.f || (X.f = [...far, ...far]), k = k1(0.13); for (const i of [0, 1]) { f[i] += (far[i] - f[i]) * k; f[i + 2] += (f[i] - f[i + 2]) * k; } R.yaw -= G.turn + f[2]; R.pitch += G.tip + f[3]; X.eye = [Math.tan(ex - f[2]) / w2, Math.tan(ey - f[3]) / h2]; } S.d = z; S.stand = 1; }""")
rep("side = C.side === 'left' ? 28 : C.side === 'right' ? -28 : typeof C.side === 'number' ? C.side : null;","cs = Array.isArray(C.side) ? C.side[camera.aspect < 1 ? 0 : 1] : C.side, side = cs === 'left' ? 28 : cs === 'right' ? -28 : typeof cs === 'number' ? cs : null;")
rep("or degrees round from straight before them; nothing said:","or degrees round from straight before them ([a phone's, a desktop's]); nothing said:")
# --- 2. the lights
rep("camera.matrixWorldAutoUpdate = false; camera.matrixWorld.copy(Mr); camera.matrixWorldInverse.copy(Mr).invert(); S.laid = true;","camera.matrixWorldAutoUpdate = false; camera.matrixWorld.copy(Mr); camera.matrixWorldInverse.copy(Mr).invert(); lightsStay(); S.laid = true;")
rep("function off() { if (!S.laid) return; camera.matrixWorldAutoUpdate = true;","function off() { if (!S.laid) return; for (const [o, a] of lights) o.matrixWorldAutoUpdate = a; lights.length = 0; camera.matrixWorldAutoUpdate = true;")
rep("shot: S.shot ? { how: S.shot.how, size: S.shot.C.size, on: S.shot.C.on || null } : null","shot: S.shot ? { how: S.shot.how, size: S.shot.C.size, on: S.shot.C.on || null, sd: +S.shot.sd.toFixed(3), tried: S.shot.tried, eye: S.shot.eye } : null")
rep("else if (!held) { if (far > 1) S.go = true; else if (far < 0.25) S.go = false;","else if (!held) { if (own > QUICK * step) { q = [L[2], L[3]]; S.go = false; }      // (faces passing in a quick turn of the film's ask for nothing; where the turn slows down onto somebody, it is brought in under the end of it)\n        else if (!q[0] && !q[1]) S.go = Math.abs(L[2]) + Math.abs(L[3]) > 1e-4; else if (far > 1) S.go = true; else if (far < 0.25) S.go = false;      // (nobody cut any more: back to the film's own aim)\n       ")
rep("PAN = 0.35, BARS","PAN = 0.35, QUICK = 0.35, BARS")
# --- 5. a thing held up before the lens (25 Dec 2026, my own find: his telephone in e5c3's ending B carried half out of a phone's picture by six centimetres of drift)
rep("function headsRead(t) {","/* (and on the same way through, every small thing: HD.nearest) */\n  function headsRead(t) {")
rep("""    if (p) { const z = Math.max(0.25, p.q[2]); S.d = S.d == null || whole ? z : S.d + (z - S.d) * (1 - Math.exp(-step / 0.15)); } else if (whole) S.d = null;""","""    if (p) { const z = Math.max(0.25, p.q[2]); S.d = S.d == null || whole ? z : S.d + (z - S.d) * (1 - Math.exp(-step / 0.15)); } else if (whole) S.d = null;
    /* A THING HELD UP BEFORE THE LENS (a telephone to be read, a card, a cup; nearer than a metre) is what the hand turns round then, and the nearer it is the less it drifts: six centimetres aside, which nobody sees in a room, carry a telephone at arm's length half out of a phone's picture. Asked at a cut and eight times a second */
    if (X) S.nz = null; else if (S.kf > 0 || S.kh > 0) { if (whole || t < S.nzAt || t - S.nzAt > 0.12) { const back = whole || t < S.nzAt; S.nzAt = t; S.nz = HD.nearest(m, th, tw, t, back); } } S.nk = ease(S.nk, S.nz == null ? 1 : Math.max(0.15, Math.min(1, S.nz)), 0.4);""")
rep("{ const d = S.d != null ? S.d : S.dp || 2; if (cut)","{ if (S.d != null) S.da = S.d; else if (cut) S.da = 2; const d = Math.min(S.nz != null && S.d == null ? 9 : S.da, S.nz != null ? S.nz : 9); if (cut)")
rep("const s = S.H.side * FLOATMOST * Math.tanh(S.flo / FLOATMOST) * edge,","const s = S.H.side * FLOATMOST * S.nk * Math.tanh(S.flo / FLOATMOST) * edge,")
rep("stand: S.stand, flo: S.flo,","stand: S.stand, flo: S.flo, nz: S.nz,")
rep("d: null, dp: 2, dq: 2,","d: null, da: 2, nz: null, nzAt: -9, nk: 1, dp: 2, dq: 2,")
h=open(L0+'heads.laid.mjs',encoding='utf-8').read()
def reph(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:90]); h=h.replace(a,b)
reph("  function list() { const by = new Map(); scene.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton) return; let H","  let things = [], soon = null;      // (and on the same way through, whatever is no part of anybody and could be held in a hand: `nearest`; a wall or a floor is never asked again; `soon`: when each is worth asking again)\n  const big = (o) => { const B = o.geometry.boundingSphere; return !!B && up(o) && B.radius * o.matrixWorld.getMaxScaleOnAxis() > 0.6; };\n  function list() { const by = new Map(); things = []; soon = null; scene.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton) { if (o.isMesh && !o.isInstancedMesh && o.geometry && o.geometry.attributes.position && !big(o)) things.push(o); return; } let H")
reph("  /* under the curtain: everybody measured,","""  /* how far off (metres) the nearest small thing is that somebody holds up before the lens m: nearer than a metre, no longer than an arm, a twelfth of the picture across or more, its middle in the picture; null: none */
  function nearest(m, th, tw, t, afresh) { let z0 = null; if (!soon || afresh) soon = new Float64Array(things.length); for (let i = 0; i < things.length; i++) { if (t < soon[i]) continue; const o = things[i], g = o.geometry; if (!g.boundingSphere) { if (g.attributes.position.count > 5000 || !up(o)) continue; g.computeBoundingSphere(); } const B = g.boundingSphere, e = o.matrixWorld.elements, c = B.center, dx = e[0] * c.x + e[4] * c.y + e[8] * c.z + e[12] - m[12], dy = e[1] * c.x + e[5] * c.y + e[9] * c.z + e[13] - m[13], dz = e[2] * c.x + e[6] * c.y + e[10] * c.z + e[14] - m[14], d2 = dx * dx + dy * dy + dz * dz; if (d2 > 1) { soon[i] = t + Math.min(0.5, (Math.sqrt(d2) - 1) / 6); continue; }      // (nothing comes nearer by more than six metres in a second; but a thing taken out of nowhere, a telephone just shown, is seen within half a second)
    const z = -(dx * m[8] + dy * m[9] + dz * m[10]); if (z < 0.06 || (z0 !== null && z >= z0) || Math.abs(dx * m[0] + dy * m[1] + dz * m[2]) > z * tw || Math.abs(dx * m[4] + dy * m[5] + dz * m[6]) > z * th * 0.9) continue; const r = B.radius * o.matrixWorld.getMaxScaleOnAxis(); if (r < 0.35 && r > 0.08 * z * Math.min(th, tw) && up(o)) z0 = z; } return z0; }
  /* under the curtain: everybody measured,""")
reph("return { list, seen, eyes, heading, warm };","return { list, seen, eyes, heading, warm, nearest };")
open(L0+'t2/src/films/heads.mjs','w',encoding='utf-8').write(h)
import re
s=re.sub(r'\n +\n','\n',s)
open(p,'w',encoding='utf-8').write(s); print('mended', len(s))
