    /* ================================================================ HER FACE (R69, 22 Dec 2026: "You didnt even finish all
       of my asks ... still not satisfactory at all"; R41, "feels real and grounded like a real drama"; R71 the hour it was
       given). Until this no face in the game moved: she spoke with her lips shut. Her full body is three pieces now
       (tools/face: facerig.py cut her own lips along their line, laid teeth and a tongue behind them, lashes on her lids; facepack.mjs
       put them on her own bones), eleven shapes on the face and the mouth. Here they are played: her LIPS from the line itself (LIP55,
       tools/face/liptrack.py: the take's own sounds, 25 times a second), her LIDS (a blink every few seconds, never two alike; shut as
       she sleeps), her EYES (on whom she talks to, small darts between, the lids going a little with them), and what she FEELS (FEEL55, a line at a
       time, over what the scene already has her feel). In a film a pure function of the film's clock; in play on the chapter's. */
    const FM = { blink: 0, jaw: 1, wide: 2, round: 3, press: 4, smile: 5, browUp: 6, worry: 7, lookX: 8, lookY: 9, lidUp: 10 };
    /* s a smile, w worry, b the brows up, l the lids up (fear), e the eyes narrowed */
    const FEEL55 = {
      ch55o7: { w: 0.12, e: 0.08 }, ch55o8: { b: 0.10, w: 0.12 }, ch55o6: { w: 0.08, e: 0.12, b: 0.10 }, ch55o10: { s: 0.12, e: 0.10 }, ch55o11: { s: 0.16, b: 0.08 },
      ch55k0: { l: 0.7, b: 0.55, w: 0.35 }, ch55k1: { s: 0.45, b: 0.45 }, ch55k2: { w: 0.6, l: 0.45, b: 0.2 }, ch55k3: { w: 0.7, l: 0.35 }, ch55k4: { w: 0.3, s: 0.15 }, ch55k6: { w: 0.7, b: 0.25, l: 0.2 },
      ch55h1: { s: 0.22, w: 0.25 }, ch55h4: { s: 0.35, w: 0.2 }, ch55h2: { w: 0.5, l: 0.3 }, ch55h3: { s: 0.45, b: 0.35 },
      ch55m7: { w: 0.5, b: 0.3, l: 0.2 }, ch55m1: { w: 0.7, l: 0.6 }, ch55m5: { w: 0.8, l: 0.9, b: 0.35 }, ch55m2: { w: 0.55 }, ch55m6: { w: 0.6 }, ch55m3: { w: 1.0, e: 0.45 }, ch55m4: { w: 0.8, l: 0.5, b: 0.2 },
      ch55a1: { w: 0.45 }, ch55a2: { w: 0.55, b: 0.35, l: 0.2 }, ch55a9: { b: 0.5, w: 0.25 }, ch55a3: { w: 0.55, l: 0.2 }, ch55a4: { w: 0.4 }, ch55a10: { w: 0.55, l: 0.3 }, ch55a11: { b: 0.5, w: 0.2 }, ch55a5: { b: 0.25, w: 0.25 },
      ch55b1: { w: 0.7, l: 0.5 }, ch55b2: { w: 0.9, l: 0.7 }, ch55b3: { w: 0.9, l: 0.6 }, ch55b4: { w: 0.8, l: 0.6 }, ch55b5: { w: 0.45 }, ch55b7: { w: 0.45, l: 0.25 },
      ch55c1: { w: 0.5, b: 0.4 }, ch55c2: { w: 1.0, l: 0.9 }, ch55c3: { w: 1.0, e: 0.3 }, ch55c4: { w: 0.7 }, ch55c5: { w: 0.5, l: 0.15 },
      ch55d1: { b: 0.6, w: 0.3 }, ch55d2: { s: 0.08 }, ch55d9: { b: 0.22, w: 0.18 }, ch55d8: { w: 0.06, e: 0.14 }, ch55d3: { w: 0.9, l: 0.8 }, ch55d4: { w: 0.4, b: 0.1 }, ch55d10: { w: 0.15, s: 0.10 }, ch55d5: { w: 0.18 },
      ch55o12: { b: 0.10 }, ch55o14: { b: 0.08, s: 0.05 }, ch55k7: { w: 0.55, l: 0.5, b: 0.2 }, ch55h5: { w: 0.35, b: 0.35 }, ch55h6: { w: 0.45 }, ch55m8: { w: 1.0, l: 1.0, b: 0.9 },
      /* (R73, 22 Dec 2026: "Ok show zavier") his own: a calm man, listening; what frightens him is in his lids, not his brows */
      zv55o10: { s: 0.10 }, zv55o12: { s: 0.05 }, zv55h3: { w: 0.2, b: 0.15 }, zv55h4: { w: 0.15 }, zv55m6: { w: 0.4, b: 0.2 }, zv55a0: { w: 0.5, l: 0.3 }, zv55b0: { w: 0.5, l: 0.45 }, zv55c0: { w: 0.45, l: 0.3 }, zv55c5: { w: 0.35 }, zv55d0: { b: 0.15 },
      zv55o7: { w: 0.10, e: 0.08 }, zv55o8: { b: 0.08 }, zv55o4: { s: 0.10 }, zv55o9: { s: 0.16 }, zv55r3: { b: 0.4, l: 0.3 }, zv55k1: { b: 0.35, w: 0.15 }, zv55k5: { w: 0.3, l: 0.2 }, zv55k2: { w: 0.4, l: 0.35 }, zv55k3: { b: 0.15 },
      zv55h1: { w: 0.3 }, zv55h2: { w: 0.35, l: 0.25 }, zv55m5: { w: 0.35, l: 0.4 }, zv55m3: { w: 0.45, l: 0.4 }, zv55m4: { w: 0.45 }, zv55a1: { w: 0.4 }, zv55a9: { w: 0.55 }, zv55a3: { w: 0.35 }, zv55a7: { w: 0.35 }, zv55a4: { w: 0.35 }, zv55a8: { w: 0.4 },
      /* the night clerk (R103's checklist: his face still did not move): a polite man near the end of a long shift; the last time he looks up from the desk a moment longer */
      ck55o1: { s: 0.10, e: 0.10 }, ck55o3: { s: 0.12, e: 0.08 }, ck55o2: { s: 0.14, e: 0.06 }, ck55a1: { b: 0.14, s: 0.05 }, ck55a2: { b: 0.28, w: 0.22 }, ck55b1: { b: 0.14, s: 0.05 }, ck55b2: { b: 0.28, w: 0.22 }, ck55d1: { b: 0.18, w: 0.08 },
      zv55a5: { s: 0.12 }, zv55a6: { s: 0.22 }, zv55b1: { w: 0.35 }, zv55b2: { w: 0.4 }, zv55b4: { w: 0.45 }, zv55c1: { w: 0.45 }, zv55c2: { w: 0.4 }, zv55c4: { w: 0.35 }, zv55d1: { b: 0.1 }, zv55d2: { w: 0.65 }
    };
    /* what a scene has her feel between her lines */
    const MOOD55 = { open: { w: 0.14, e: 0.34 }, knock: { w: 0.4, l: 0.2 }, knockB: { w: 0.45, l: 0.2 }, mirror: { w: 0.55, l: 0.4 }, mirrorB: { w: 0.65, l: 0.4 }, A: { w: 0.35 }, B: { w: 0.6, l: 0.3 }, C: { w: 0.65, l: 0.2 }, D: { w: 0.45 }, play: { w: 0.3, l: 0.12 } };
    const MOODZ55 = { open: { w: 0.10, e: 0.16 }, knock: { w: 0.18, l: 0.1 }, knockB: { w: 0.25, l: 0.12 }, mirror: { w: 0.35, l: 0.3 }, mirrorB: { w: 0.4, l: 0.3 }, A: { w: 0.25 }, B: { w: 0.35, l: 0.15 }, C: { w: 0.3 }, D: { w: 0.3 } };
    /* the voice that is not his, in his mouth (the exchange): his lips say it, his face does nothing with it: eyes wide and fixed, no blink */
    const TAKEN55 = { l: 0.62, w: 0.42 };
    const _fcV = new THREE.Vector3(), _fcD = new THREE.Vector3(), _fcM = new THREE.Matrix4(), _fcL = [0, 0, 0, 0];
    const hash1 = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
    /* the lips at `u` seconds into a line, off its own track: a smooth curve through its samples, never straight lines between
       them (R74, 22 Dec 2026: "Make sure the facial animations speed is natural, with eased speed etc") */
    function lipsAt(key, u, out) {
      out[0] = out[1] = out[2] = out[3] = 0; const S = LIP55[key]; if (!S || u < 0) return out;
      const f = u * 25, i = Math.floor(f), k = f - i, n = S.length / 4; if (i >= n - 1) return out;
      const at = (j, c) => (j < 0 || j >= n ? 0 : parseInt(S[j * 4 + c], 16));
      for (let c = 0; c < 4; c++) { const p = at(i - 1, c), a = at(i, c), b = at(i + 1, c), q = at(i + 2, c), k2 = k * k, k3 = k2 * k;      // (a uniform B-spline: its speed and its change of speed are both unbroken)
        out[c] = ((1 - 3 * k + 3 * k2 - k3) * p + (4 - 6 * k2 + 3 * k3) * a + (1 + 3 * k + 3 * k2 - 3 * k3) * b + k3 * q) / 90; }
      return out;
    }
    /* a blink in every slot of 3.3 s, somewhere in it, one in five a double: shut in a tenth of a second, open again over two
       tenths, eased both ways (a real blink's: 100 to 150 ms down and held, about 200 up) */
    const lidK = (d) => d < 0 || d > 0.36 ? 0 : d < 0.10 ? smo(d / 0.10) : d < 0.14 ? 1 : 1 - smo((d - 0.14) / 0.22);
    function blinkAt(t, seed = 0) { let k = 0; const n = Math.floor(t / 3.3); for (let i = n - 1; i <= n; i++) { const at = i * 3.3 + 0.2 + hash1(i + seed) * 2.7; k = Math.max(k, lidK(t - at)); if (hash1(i * 3.1 + seed) < 0.2) k = Math.max(k, lidK(t - at - 0.42)); } return k; }
    /* WHERE THE EYES ARE, against where they are asked to be (R169, 23 Dec 2026: "Sonetimes the eyes and iris and the white glitter in the eyes of both characters seem to randomly twitch
       and move rapidly left to right or right to left that is very distracting, why does this happen? How to fix it in a way that works across all scenes automatically and in future
       chapters?"). What threw them, all measured (tools/filmcheck EYES=): random darts laid here on purpose, a new small place every second or so in 45 thousandths of a second; a change of whom they
       look at, 30 degrees across in half a second, by the longer way round for someone facing the back of a room (c_yfilm.js headTo); what stands far to the side looked for, let go and looked for
       again as the head came round to it. So nothing lays an eye but this one place, for everyone, in every film and in play, and an eye does two things only:
         it GOES, once, when what the person looks at is really elsewhere (over 5 degrees from where the eyes rest, and for three tenths of a second: a person's own time to see a thing and look): a spring that never swings past, 45 degrees a second at most, and then not
         again until a second and a third after it set off;
         else it RESTS, and only creeps after what it looks at (over six tenths of a second, eight degrees a second at most), so a nodding head does not set the eyes swinging in it.
       After a cut or a seek they are there already. A turn of 1 here is 18 degrees. The motion check reads them in every film of every build (its kind `face`) */
    const EYEW = 8, EYEV = 2.5, EYESTIR = 0.28, EYEREST = 1.3, EYECREEP = 0.6, EYEWAIT = 0.3;
    function eyesGo(P, gx, gy, t) {
      const G = P.eyeG || (P.eyeG = { x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, on: false, tm: -9, fs: -1, dx: 0, t: -1e9, seg: null }), d = t - G.t, seg = F1.film ? F1.seg : 'play';
      if (d < -1e-4 || d > 0.35 || seg !== G.seg) { G.x = G.hx = gx; G.y = G.hy = gy; G.vx = G.vy = G.dx = 0; G.on = false; G.tm = -9; G.fs = -1; }
      else if (d > 1e-5) {
        G.fs = Math.max(Math.abs(gx - G.hx), Math.abs(gy - G.hy)) > EYESTIR ? (G.fs < 0 ? t : G.fs) : -1;
        if (!G.on && G.fs >= 0 && t - G.fs >= EYEWAIT && t - G.tm > EYEREST) { G.on = true; G.tm = t; G.dx = Math.sign(gx - G.x); }
        if (G.on && (gx - G.x) * G.dx < -0.02) G.on = false;                                                  // (what it went for has come back past it: rest, and creep after it)
        if (G.on) { G.hx = gx; G.hy = gy; if (Math.hypot(gx - G.x, gy - G.y) < 0.05) G.on = false; }
        else { const c = 1 - Math.exp(-d / EYECREEP), m = 0.42 * d, k = (q) => Math.max(-m, Math.min(m, q * c)); G.hx += k(gx - G.hx); G.hy += k(gy - G.hy); }      // (eight degrees a second at most: a settle, never a second move)
        const n = Math.ceil(d / 0.017), h = d / n; for (let i = 0; i < n; i++) { G.vx += (EYEW * EYEW * (G.hx - G.x) - 2 * EYEW * G.vx) * h; G.vy += (EYEW * EYEW * (G.hy - G.y) - 2 * EYEW * G.vy) * h; const v = Math.hypot(G.vx, G.vy); if (v > EYEV) { G.vx *= EYEV / v; G.vy *= EYEV / v; } G.x += G.vx * h; G.y += G.vy * h; } }
      G.t = t; G.seg = seg; return G;
    }
    /* the pieces of a body's full skin that carry the shapes, and the middle of its eyes (the irises' own points: what the gaze moves most), once */
    function faceOf(P) {
      const LV = P && P.lv && (P.lv[0] || P.lv[1]); if (!LV) return null; if (P.face && P.face.of === LV) return P.face;      // (the clerk's one file carries its face: he has no fuller body)
      const ms = LV.filter(q => q.morphTargetInfluences && q.morphTargetInfluences.length >= 11); if (!ms.length) return (P.face = { of: LV, ms: null });
      const q = ms[0], g = q.geometry, pos = g.attributes.position, mx = g.morphAttributes.position[FM.lookX]; let top = 0; const c = [0, 0, 0]; let n = 0;
      for (let i = 0; i < mx.count; i++) top = Math.max(top, Math.abs(mx.getX(i)));
      for (let i = 0; i < mx.count; i++) if (Math.abs(mx.getX(i)) > top * 0.92) { c[0] += pos.getX(i); c[1] += pos.getY(i); c[2] += pos.getZ(i); n++; }
      const hi = q.skeleton.bones.indexOf(P.head); /* (the middle of each iris, the point of the skin nearest it: where the lamp's spark stands in his eye, c_cast.js facePlace) */
      const ir = [-1, 1].map((sd) => { const m = [0, 0, 0]; let k = 0; for (let i = 0; i < mx.count; i++) if (Math.abs(mx.getX(i)) > top * 0.92 && (pos.getX(i) - c[0] / n) * sd > 0) { m[0] += pos.getX(i); m[1] += pos.getY(i); m[2] += pos.getZ(i); k++; }
        let b = -1, bd = 1e9; if (k) for (let i = 0; i < mx.count; i++) if (Math.abs(mx.getX(i)) > top * 0.92) { const d = (pos.getX(i) - m[0] / k) ** 2 + (pos.getY(i) - m[1] / k) ** 2 + (pos.getZ(i) - m[2] / k) ** 2; if (d < bd) { bd = d; b = i; } } return b; });
      P.face = { of: LV, ms, q, hi, eye: new THREE.Vector3(c[0] / n, c[1] / n, c[2] / n), ir: ir[0] >= 0 && ir[1] >= 0 ? ir : null, last: 0 }; return P.face;
    }
    const _fcQ = new THREE.Quaternion(), _fcS = new THREE.Vector3(), _fcP = new THREE.Vector3();
    /* lay a face: `t` the clock its lids and darts run on; `L` {key, u} the line being said; `mood` what it feels; `at` the world point it looks at
       (null: ahead), `ak` how surely; `sleep` the eyes shut */
    function faceLay(P, t, L, mood, at, ak, sleep, taken = 0) {
      const F = faceOf(P); if (!F || !F.ms) return; const v = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], M = mood || {};
      const lp = L ? lipsAt(L.key, L.u, _fcL) : (_fcL[0] = _fcL[1] = _fcL[2] = _fcL[3] = 0, _fcL);           // (a track begins and ends shut, eased)
      const br = Math.sin(t * 1.35) * 0.5 + 0.5;                                       // (breath: the lips a hair apart and shut again)
      v[FM.press] = lp[3] * 0.95; const free = 1 - 0.85 * lp[3];
      v[FM.jaw] = Math.max((lp[0] * 0.80 + 0.035 * br * (sleep ? 1.6 : 1)) * free, M.j || 0); v[FM.wide] = Math.max(lp[1] * 0.75 * free, (M.j || 0) * 0.4); v[FM.round] = lp[2] * 0.85 * free * (1 - (M.j || 0));      // (`j`: a cry, the mouth open whatever the lips' track says, c_yfilm.js faceCry)
      v[FM.smile] = (M.s || 0) * (1 - 0.45 * lp[2]); v[FM.worry] = M.w || 0; v[FM.browUp] = (M.b || 0) + 0.22 * lp[0] * lp[0]; v[FM.lidUp] = M.l || 0;
      let bl = sleep ? 1 : Math.max(blinkAt(t, F.hi + (P.key || '').length) * (1 - taken), (M.e || 0));
      if (!sleep) { let gx = 0, gy = 0;
        if (at && ak > 1e-3 && P.head && F.hi >= 0) {
          _fcM.multiplyMatrices(P.head.matrixWorld, F.q.skeleton.boneInverses[F.hi]).multiply(F.q.bindMatrix); _fcV.copy(F.eye).applyMatrix4(_fcM); _fcM.decompose(_fcP, _fcQ, _fcS);
          _fcD.set(at[0], at[1], at[2]).sub(_fcV).normalize().applyQuaternion(_fcQ.invert());
          const yw = Math.atan2(_fcD.x, _fcD.z), pt = Math.atan2(_fcD.y, Math.hypot(_fcD.x, _fcD.z)), aw = Math.abs(yw), ax = (F.yw = yw, Math.max(-1, Math.min(1, yw / 0.32)) * (1 - 0.4 * smo(c01((aw - 0.9) / 0.6)))), ay = Math.max(-1, Math.min(1, pt / 0.24)), near = ak * (1 - smo(c01((aw - 1.75) / 0.55)));      // (what stands far to the side is looked for with three fifths of the turn, what stands behind not at all)
          gx = ax * near; gy = ay * near; }
        { const E = eyesGo(P, gx, gy, t), q = 1 - taken; gx = E.x + 0.018 * Math.sin(t * 0.83 + F.hi) * q; gy = E.y + 0.010 * Math.sin(t * 1.27 + F.hi) * q; }      // (and a third of a degree of slow drift, so they are not glass)
        v[FM.lookX] = Math.max(-1, Math.min(1, gx)); v[FM.lookY] = Math.max(-1, Math.min(1, gy)); if (gy < 0) bl = Math.max(bl, -gy * 0.30); else v[FM.lidUp] += gy * 0.25; }
      v[FM.blink] = Math.min(1, bl); v[FM.lidUp] = Math.min(1, v[FM.lidUp]) * (1 - v[FM.blink]);
      for (const q of F.ms) { const I = q.morphTargetInfluences; for (let i = 0; i < 11; i++) I[i] = v[i]; }
      if (P.faceU && P.faceU.b) P.faceU.b.value = v[FM.blink];      // (the lids are paint: the face's own shader is told how far they are down, c_cast.js lidHook)
      F.v = v; F.key = L ? L.key : null; F.tk = taken;      // (what the motion check reads: tools/filmcheck/page.js, kind `face`)
    }
    /* how much of a line's feeling is on her at `t` (R74): in over 0.65 s from half a second before she speaks, out over 1.3 s after,
       eased both ways; `lead` a part of the face that goes first (the brows and lids 0.14 s ahead of the voice, a smile 0.12 behind).
       Two lines close together share her face by their weights, so nothing jumps from one to the next */
    const feelW = (t, st, len, lead) => smo(c01((t - st + 0.5 + lead) / 0.65)) * (1 - smo(c01((t - st - len - 0.1) / 1.3)));
    /* a film's own, for the one or the other: which line is being said, what it has them feel (each line's feeling in and out by its
       own weight, over the film's mood), whom they look at. `at` a world point, or null for the lens */
    /* (his thoughts, said over the picture, never move his lips: he is in it now, R73) */
    const MUTE55 = /^ch55(t1|a6|a7|b6|d6)$/;                                              // (her messages and her call through the wall: never her lips)
    const WHO55 = { cheryl: { re: /^ch55/, c: 99, mute: MUTE55, mood: MOOD55 }, zavier: { re: /^zv55/, c: 122, mute: /^zv55(t1|A|B|C|D|o1|o5|r1|r2|r4|k4|m1|m2|l1|l2|l3|q1|q2|a2|b3|c3|d3|e1|e2)$/, mood: MOODZ55 }, clerk: { re: /^ck55/, c: 99, mute: /^$/, mood: { open: { e: 0.14 }, A: { w: 0.08, e: 0.12 }, B: { w: 0.10, e: 0.10 }, C: { e: 0.2 }, D: { e: 0.14 } } } };
    function faceFilm(who, T, t, name, at) {
      const P = cast[who], W = WHO55[who]; if (!P || !P.ready || P.hidden || !P.group.visible) return; let L = null, k = 0, sum = 0, taken = 0; const S0 = { s: 0, w: 0, b: 0, l: 0, e: 0 };
      for (const n in T) { if (n.charCodeAt(0) !== W.c || !W.re.test(n) || W.mute.test(n) || !LIP55[n] || !Number.isFinite(T[n])) continue; const st = T[n], len = SECS[n] || 2.5;
        if (t >= st && t < st + len + 0.25) L = { key: n, u: t - st };
        const V = /^zv55v/.test(n), G = V ? TAKEN55 : FEEL55[n] || {}, w = feelW(t, st, len, 0); sum += w; if (V) taken = Math.max(taken, w); else k = Math.max(k, w);
        for (const c in S0) S0[c] += feelW(t, st, len, c === 'b' || c === 'l' ? 0.14 : c === 's' ? -0.12 : 0) * (G[c] || 0); }
      const M = W.mood[name] || {}, r = Math.max(0, 1 - sum), q = Math.max(1, sum), F = {}; for (const c in S0) F[c] = S0[c] / q + (M[c] || 0) * r;
      const sleep = P.faceDoze === true; P.faceDoze = false; F.j = 0.6 * (P.faceCry || 0); P.faceCry = 0; P.group.updateWorldMatrix(true, true);
      const E = camera.matrixWorld.elements; faceLay(P, t, L, F, at || [E[12], E[13], E[14]], P.faceGaze != null ? P.faceGaze : name === 'open' && t < (T.porch || 0) ? 0 : 0.35 + 0.65 * k, sleep, taken);
    }
    { const FMS = FILMSAPI.films, wrap = (fn, nm) => (...a) => { const T = a.find(q => q && typeof q === 'object' && !(q instanceof Set) && !Array.isArray(q)) || {}, X = fn(...a); if (!X || !X.frame) return X;
        const f0 = X.frame, who = nm === 'end' ? a[0] : nm; X.frame = (t) => { const r = f0.call(X, t); for (const w of ['cheryl', 'zavier', 'clerk']) faceFilm(w, T, t, who, F1.eyesOn && F1.eyesOn[w] ? F1.eyesOn[w]() : null); return r; }; return X; };
      for (const n of ['open', 'knock', 'knockB', 'mirror', 'mirrorB', 'glimpse']) FMS[n] = wrap(FMS[n], n);
      FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }
    /* A FACE LARGE ENOUGH TO BE READ IS ALWAYS THE FULL ONE (R167, 23 Dec 2026: "Are the eyeball and lashes fixes always on and consistent throughout the entire chapter and every
       cutscene? Will there be instances where it somehow drops?"; R168, "from a code perspective"). The eyes, the lashes, the lids and the lips are part of a person's full body, and
       the two loops here lay them every frame of every film and in play: nothing can switch them off. But the full body gave way to the lighter one, whose face does not move, as soon
       as a person stood 2.2 m off through play's lens: a head 127 points tall on a phone. So in every wider shot nobody blinked and lips stood still over a line, and at the knock, her head
       139 tall, the first third of a second was the lighter body. Now it gives way at 7 m through play's lens (a head 40 points tall on a phone's 1,688, its eye 4 wide), a boundary crossed only 7 %
       past it. Called by peopleLevels (the assembler's EDITS lay the call into the line lifted from episode 5 chapter 1); held on every build by the motion check, kind `face` */
    const FACEFAR = 7.0;
    const faceFull = (P, d) => !!(P.lv[0] && P.lv[0].length) && d < (P.lvShown === 0 ? FACEFAR * 1.07 : FACEFAR);
    /* in play: the line she is saying, on the chapter's clock (c_play.js speakerStarts), and her full body wherever her face could be read */
    const FACEPLAY = { key: null, t0: 0, feel: null };
    function faceSay(name) { if (/^ch55/.test(name) && !MUTE55.test(name)) { FACEPLAY.key = name; FACEPLAY.t0 = dayClock.t; } }
    function facePlay(wdt) {
      const P = cast.cheryl; if (!P || !P.ready) return; const E = camera.matrixWorld.elements, near = !P.hidden && P.lv[0] && Math.hypot(P.group.position.x - E[12], P.group.position.z - E[14]) < (P.faceNear ? FACEFAR * 1.07 : FACEFAR);
      if (near && P.force == null) { P.force = 0; P.faceNear = true; } else if (!near && P.faceNear) { P.force = null; P.faceNear = false; }
      if (!near) return; const t = dayClock.t, key = FACEPLAY.key, u = t - FACEPLAY.t0, len = key ? SECS[key] || 2.5 : 0, on = !!key && u < len + 0.4;
      /* (R74: what she feels and how surely she looks at him eased toward what the moment asks, never set: half of the way in 0.2 s) */
      const Fp = FACEPLAY.feel || (FACEPLAY.feel = { s: 0, w: 0, b: 0, l: 0, e: 0, k: 0.35 }), G = on ? FEEL55[key] || {} : MOOD55.play, a = 1 - Math.exp(-Math.min(0.1, wdt || 0.016) * 3.4);
      for (const c of ['s', 'w', 'b', 'l', 'e']) Fp[c] += ((G[c] || 0) - Fp[c]) * a; Fp.k += ((on ? 1 : 0.35) - Fp.k) * a;
      faceLay(P, t, key && u < len + 0.25 ? { key, u } : null, Fp, [E[12], E[13], E[14]], Fp.k, false);
    }
