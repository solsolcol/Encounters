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
      ch55o7: { s: 0.10, b: 0.10 }, ch55o8: { b: 0.40, s: 0.10 }, ch55o9: { b: 0.25, w: 0.12 }, ch55o6: { s: 0.40, b: 0.35 }, ch55o10: { s: 0.55 },
      ch55k0: { l: 0.7, b: 0.55, w: 0.35 }, ch55k1: { s: 0.45, b: 0.45 }, ch55k2: { w: 0.6, l: 0.45, b: 0.2 }, ch55k3: { w: 0.7, l: 0.35 }, ch55k4: { w: 0.3, s: 0.15 }, ch55k6: { w: 0.7, b: 0.25, l: 0.2 },
      ch55h1: { s: 0.22, w: 0.25 }, ch55h4: { s: 0.35, w: 0.2 }, ch55h2: { w: 0.5, l: 0.3 }, ch55h3: { s: 0.45, b: 0.35 },
      ch55m7: { w: 0.5, b: 0.3, l: 0.2 }, ch55m1: { w: 0.7, l: 0.6 }, ch55m5: { w: 0.8, l: 0.9, b: 0.35 }, ch55m2: { w: 0.55 }, ch55m6: { w: 0.6 }, ch55m3: { w: 1.0, e: 0.45 }, ch55m4: { w: 0.8, l: 0.5, b: 0.2 },
      ch55a1: { w: 0.45 }, ch55a2: { w: 0.55, b: 0.35, l: 0.2 }, ch55a9: { b: 0.5, w: 0.25 }, ch55a3: { w: 0.55, l: 0.2 }, ch55a4: { w: 0.4 }, ch55a10: { w: 0.55, l: 0.3 }, ch55a11: { b: 0.5, w: 0.2 }, ch55a5: { b: 0.25, w: 0.25 },
      ch55b1: { w: 0.7, l: 0.5 }, ch55b2: { w: 0.9, l: 0.7 }, ch55b3: { w: 0.9, l: 0.6 }, ch55b4: { w: 0.8, l: 0.6 }, ch55b5: { w: 0.45 }, ch55b7: { w: 0.45, l: 0.25 },
      ch55c1: { w: 0.5, b: 0.4 }, ch55c2: { w: 1.0, l: 0.9 }, ch55c3: { w: 1.0, e: 0.3 }, ch55c4: { w: 0.7 }, ch55c5: { w: 0.5, l: 0.15 },
      ch55d1: { b: 0.6, w: 0.3 }, ch55d2: { s: 0.08 }, ch55d9: { b: 0.4, w: 0.5 }, ch55d8: { w: 0.15, e: 0.15 }, ch55d3: { w: 0.9, l: 0.8 }, ch55d4: { w: 0.6, e: 0.12 }, ch55d10: { w: 0.8 }, ch55d5: { w: 0.45 }
    };
    /* what a scene has her feel between her lines */
    const MOOD55 = { open: { s: 0.08 }, knock: { w: 0.4, l: 0.2 }, knockB: { w: 0.45, l: 0.2 }, mirror: { w: 0.55, l: 0.4 }, mirrorB: { w: 0.65, l: 0.4 }, A: { w: 0.35 }, B: { w: 0.6, l: 0.3 }, C: { w: 0.65, l: 0.2 }, D: { w: 0.45 }, play: { w: 0.3, l: 0.12 } };
    const _fcV = new THREE.Vector3(), _fcD = new THREE.Vector3(), _fcM = new THREE.Matrix4(), _fcL = [0, 0, 0, 0];
    const hash1 = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
    /* the lips at `u` seconds into a line, off its own track */
    function lipsAt(key, u, out) {
      out[0] = out[1] = out[2] = out[3] = 0; const S = LIP55[key]; if (!S || u < 0) return out;
      const f = u * 25, i = Math.floor(f), k = f - i, n = S.length / 4; if (i >= n - 1) return out;
      for (let c = 0; c < 4; c++) { const a = parseInt(S[i * 4 + c], 16), b = parseInt(S[(i + 1) * 4 + c], 16); out[c] = (a + (b - a) * k) / 15; }
      return out;
    }
    /* a blink in every slot of 3.3 s, somewhere in it, one in five a double: shut in 70 ms, open again by 240 */
    const lidK = (d) => d < 0 || d > 0.26 ? 0 : d < 0.07 ? smo(d / 0.07) : d < 0.105 ? 1 : 1 - smo((d - 0.105) / 0.155);
    function blinkAt(t, seed = 0) { let k = 0; const n = Math.floor(t / 3.3); for (let i = n - 1; i <= n; i++) { const at = i * 3.3 + 0.2 + hash1(i + seed) * 2.7; k = Math.max(k, lidK(t - at)); if (hash1(i * 3.1 + seed) < 0.2) k = Math.max(k, lidK(t - at - 0.34)); } return k; }
    /* where the eyes rest between darts: a new small place every 0.5 to 1.6 s, reached in 45 ms */
    function dartAt(t, seed, out) { const n = Math.floor(t / 0.55), g = (i) => { let j = i; while (hash1(j * 1.7 + seed) < 0.55 && i - j < 4) j--; return j; }; const a = g(n), b = g(n - 1), k = smo(c01((t - n * 0.55) / 0.045)); const X = (j) => (hash1(j + seed + 0.3) - 0.5) * 0.30, Y = (j) => (hash1(j + seed + 7.3) - 0.5) * 0.16; out[0] = X(b) + (X(a) - X(b)) * k; out[1] = Y(b) + (Y(a) - Y(b)) * k; return out; }
    /* the pieces of a body's full skin that carry the shapes, and the middle of its eyes (the irises' own points: what the gaze moves most), once */
    function faceOf(P) {
      if (!P || !P.lv || !P.lv[0]) return null; if (P.face && P.face.of === P.lv[0]) return P.face;
      const ms = P.lv[0].filter(q => q.morphTargetInfluences && q.morphTargetInfluences.length >= 11); if (!ms.length) return (P.face = { of: P.lv[0], ms: null });
      const q = ms[0], g = q.geometry, pos = g.attributes.position, mx = g.morphAttributes.position[FM.lookX]; let top = 0; const c = [0, 0, 0]; let n = 0;
      for (let i = 0; i < mx.count; i++) top = Math.max(top, Math.abs(mx.getX(i)));
      for (let i = 0; i < mx.count; i++) if (Math.abs(mx.getX(i)) > top * 0.92) { c[0] += pos.getX(i); c[1] += pos.getY(i); c[2] += pos.getZ(i); n++; }
      const hi = q.skeleton.bones.indexOf(P.head); P.face = { of: P.lv[0], ms, q, hi, eye: new THREE.Vector3(c[0] / n, c[1] / n, c[2] / n), last: 0 }; return P.face;
    }
    const _fcQ = new THREE.Quaternion(), _fcS = new THREE.Vector3(), _fcP = new THREE.Vector3(), _fcG = [0, 0];
    /* lay a face: `t` the clock its lids and darts run on; `L` {key, u} the line being said; `mood` what it feels; `at` the world point it looks at
       (null: ahead), `ak` how surely; `sleep` the eyes shut */
    function faceLay(P, t, L, mood, at, ak, sleep) {
      const F = faceOf(P); if (!F || !F.ms) return; const v = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], M = mood || {};
      const lp = L ? lipsAt(L.key, L.u, _fcL) : (_fcL[0] = _fcL[1] = _fcL[2] = _fcL[3] = 0, _fcL);
      const br = Math.sin(t * 1.35) * 0.5 + 0.5;                                       // (breath: the lips a hair apart and shut again)
      v[FM.press] = lp[3] * 0.95; const free = 1 - 0.85 * lp[3];
      v[FM.jaw] = (lp[0] * 0.80 + 0.035 * br * (sleep ? 1.6 : 1)) * free; v[FM.wide] = lp[1] * 0.75 * free; v[FM.round] = lp[2] * 0.85 * free;
      v[FM.smile] = (M.s || 0) * (1 - 0.45 * lp[2]); v[FM.worry] = M.w || 0; v[FM.browUp] = (M.b || 0) + 0.22 * lp[0] * lp[0]; v[FM.lidUp] = M.l || 0;
      let bl = sleep ? 1 : Math.max(blinkAt(t, F.hi + 0.5), (M.e || 0));
      if (!sleep) { dartAt(t, F.hi, _fcG); let gx = _fcG[0], gy = _fcG[1];
        if (at && ak > 1e-3 && P.head && F.hi >= 0) {
          _fcM.multiplyMatrices(P.head.matrixWorld, F.q.skeleton.boneInverses[F.hi]).multiply(F.q.bindMatrix); _fcV.copy(F.eye).applyMatrix4(_fcM); _fcM.decompose(_fcP, _fcQ, _fcS);
          _fcD.set(at[0], at[1], at[2]).sub(_fcV).normalize().applyQuaternion(_fcQ.invert());
          const yw = Math.atan2(_fcD.x, _fcD.z), pt = Math.atan2(_fcD.y, Math.hypot(_fcD.x, _fcD.z)), ax = Math.max(-1, Math.min(1, yw / 0.32)), ay = Math.max(-1, Math.min(1, pt / 0.24)), near = Math.abs(yw) < 1.2 ? ak : 0;
          gx = gx * (1 - 0.72 * near) + ax * near; gy = gy * (1 - 0.72 * near) + ay * near; }
        v[FM.lookX] = Math.max(-1, Math.min(1, gx)); v[FM.lookY] = Math.max(-1, Math.min(1, gy)); if (gy < 0) bl = Math.max(bl, -gy * 0.30); else v[FM.lidUp] += gy * 0.25; }
      v[FM.blink] = Math.min(1, bl); v[FM.lidUp] = Math.min(1, v[FM.lidUp]) * (1 - v[FM.blink]);
      for (const q of F.ms) { const I = q.morphTargetInfluences; for (let i = 0; i < 11; i++) I[i] = v[i]; }
      F.v = v;
    }
    const feelMix = (A, B, k) => { const o = {}; for (const c of ['s', 'w', 'b', 'l', 'e']) o[c] = ((A && A[c]) || 0) * (1 - k) + ((B && B[c]) || 0) * k; return o; };
    /* a film's own: which line she is in, what it has her feel (in from 0.35 s before it, out over 0.9 s after), whom she looks at */
    const MUTE55 = /^ch55(t1|a6|a7|b6|d6)$/;                                              // (her messages and her call through the wall: never her lips)
    function faceFilm(T, t, name) {
      const P = cast.cheryl; if (!P || !P.ready || P.hidden || !P.group.visible) return; let L = null, k = 0, F = null;
      for (const n in T) { if (n.charCodeAt(0) !== 99 || !/^ch55/.test(n) || MUTE55.test(n) || !Number.isFinite(T[n])) continue; const st = T[n], len = SECS[n] || 2.5;
        if (t >= st && t < st + len + 0.25) L = { key: n, u: t - st };
        const w = smo(c01((t - st + 0.35) / 0.4)) * (1 - smo(c01((t - st - len - 0.15) / 0.9))); if (w > k) { k = w; F = FEEL55[n]; } }
      const sleep = P.faceDoze === true; P.faceDoze = false; P.group.updateWorldMatrix(true, true);
      const E = camera.matrixWorld.elements; faceLay(P, t, L, feelMix(MOOD55[name], F, k), [E[12], E[13], E[14]], name === 'open' && t < (T.porch || 0) ? 0 : 0.35 + 0.65 * k, sleep);
    }
    { const FL = FILMSAPI.films, wrap = (fn, nm) => (...a) => { const T = a.find(q => q && typeof q === 'object' && !(q instanceof Set) && !Array.isArray(q)) || {}, X = fn(...a); if (!X || !X.frame) return X;
        const f0 = X.frame, who = nm === 'end' ? a[0] : nm; X.frame = (t) => { const r = f0.call(X, t); faceFilm(T, t, who); return r; }; return X; };
      for (const n of ['open', 'knock', 'knockB', 'mirror', 'mirrorB', 'glimpse']) FL[n] = wrap(FL[n], n);
      FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }
    /* in play: the line she is saying, on the chapter's clock (c_play.js speakerStarts), and her full body wherever her lips could be seen */
    const FACEPLAY = { key: null, t0: 0, feel: null };
    function faceSay(name) { if (/^ch55/.test(name) && !MUTE55.test(name)) { FACEPLAY.key = name; FACEPLAY.t0 = dayClock.t; } }
    function facePlay() {
      const P = cast.cheryl; if (!P || !P.ready) return; const E = camera.matrixWorld.elements, near = !P.hidden && P.lv[0] && Math.hypot(P.group.position.x - E[12], P.group.position.z - E[14]) < (P.faceNear ? 4.9 : 4.4);
      if (near && P.force == null) { P.force = 0; P.faceNear = true; } else if (!near && P.faceNear) { P.force = null; P.faceNear = false; }
      if (!near) return; const t = dayClock.t, key = FACEPLAY.key, u = t - FACEPLAY.t0, len = key ? SECS[key] || 2.5 : 0, k = key ? smo(c01(u / 0.3)) * (1 - smo(c01((u - len - 0.15) / 0.9))) : 0;
      faceLay(P, t, key && u < len + 0.25 ? { key, u } : null, feelMix(MOOD55.play, key && FEEL55[key], k), [E[12], E[13], E[14]], 0.35 + 0.65 * k, false);
    }
