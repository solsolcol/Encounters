    /* ================================================================ THE FACES, PLAYED BY THE EXPRESSION ENGINE (R170, 23 Dec 2026; docs/V34.0-FACES-PLAN.md). A TRIAL: this part stands in the place of the finale's
       c_zface.js only in a copy made by make.mjs beside it, never in the game yet. A person's face at a moment is worked out from who says what and when (the film's own times, or play's clock), each line's score and its
       voice's own track (FACES55), the scene's mood, whom the film has them look at, and what happens to them: FACE.face, a function of the clock and nothing else. What is said here is only the chapter's own: who is
       who, the moods, how a face is laid on this chapter's bodies. A body whose file still has the first eleven shapes takes the same script, said in those */
    const FM = { blink: 0, jaw: 1, wide: 2, round: 3, press: 4, smile: 5, browUp: 6, worry: 7, lookX: 8, lookY: 9, lidUp: 10 };
    const SELF55 = { cheryl: FACE.person({ seed: 5, lead: 'right', shows: 1, blink: 3.2, head: 0.8 }), zavier: FACE.person({ seed: 9, lead: 'left', shows: 0.8, blink: 3.6, head: 0.7 }), clerk: FACE.person({ seed: 14, lead: 'left', shows: 0.9, blink: 3.4, head: 0.8 }) };
    /* what a scene is to them between the lines */
    const MOOD55 = { open: { cheryl: ['tired', 0.6], zavier: ['tired', 0.45], clerk: ['polite', 0.4] }, knock: { cheryl: ['uneasy', 0.5], zavier: ['concerned', 0.4] }, knockB: { cheryl: ['uneasy', 0.6], zavier: ['uneasy', 0.4] }, mirror: { cheryl: ['uneasy', 0.7], zavier: ['uneasy', 0.5] }, mirrorB: { cheryl: ['frightened', 0.55], zavier: ['concerned', 0.5] },
      A: { cheryl: ['concerned', 0.45], zavier: ['concerned', 0.35], clerk: ['polite', 0.35] }, B: { cheryl: ['uneasy', 0.6], zavier: ['concerned', 0.45], clerk: ['polite', 0.35] }, C: { cheryl: ['uneasy', 0.55], zavier: ['concerned', 0.4], clerk: ['tired', 0.4] }, D: { cheryl: ['concerned', 0.5], zavier: ['concerned', 0.35], clerk: ['polite', 0.35] }, play: { cheryl: ['uneasy', 0.45] } };
    /* a cry: her whole face (c_yfilm.js faceCry: how much of it, from the fall's own clock) */
    const CRY55 = Object.entries({ jawOpen: 0.80, mouthStretchLeft: 0.60, mouthStretchRight: 0.52, mouthUpperUpLeft: 0.40, mouthUpperUpRight: 0.40, mouthLowerDownLeft: 0.55, mouthLowerDownRight: 0.55, mouthClose: 0, browInnerUpLeft: 0.95, browInnerUpRight: 0.88, browOuterUpLeft: 0.70, browOuterUpRight: 0.62, browDownLeft: 0.40, browDownRight: 0.40, eyeWideLeft: 1, eyeWideRight: 1, nostrilWideLeft: 0.6, nostrilWideRight: 0.6 }).map(([n, v]) => [FACE.I[n], v]);
    const TRK55 = new Map(), trackOf = (n) => { if (!TRK55.has(n)) { const L = FACES55.lines[n], T = L && L.t ? FACE.open(L.t, FACE.NG) : null; if (T) T.gap = FACES55.gap; TRK55.set(n, T); } return TRK55.get(n); };
    const _fcV = new THREE.Vector3(), _fcD = new THREE.Vector3(), _fcM = new THREE.Matrix4(), _fcQ = new THREE.Quaternion(), _fcS = new THREE.Vector3(), _fcP = new THREE.Vector3(), _fnE = new THREE.Euler(), _fnQ = new THREE.Quaternion(), _fnR = new THREE.Quaternion(), D2R = Math.PI / 180;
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
      const ms = LV.filter(q => q.morphTargetInfluences && q.morphTargetInfluences.length >= 11 && q.geometry.morphAttributes.position); if (!ms.length) return (P.face = { of: LV, ms: null });
      const q = ms[0], g = q.geometry, pos = g.attributes.position, full = !!(q.morphTargetDictionary && 'mouthSmileLeft' in q.morphTargetDictionary), lx = full ? q.morphTargetDictionary.eyeLookOutLeft : FM.lookX, lx2 = full ? q.morphTargetDictionary.eyeLookOutRight : -1, A = g.morphAttributes.position, mv = (i) => Math.max(Math.abs(A[lx].getX(i)), lx2 >= 0 ? Math.abs(A[lx2].getX(i)) : 0); let top = 0; const c = [0, 0, 0]; let n = 0;
      for (let i = 0; i < pos.count; i++) top = Math.max(top, mv(i));
      for (let i = 0; i < pos.count; i++) if (mv(i) > top * 0.92) { c[0] += pos.getX(i); c[1] += pos.getY(i); c[2] += pos.getZ(i); n++; }
      const hi = q.skeleton.bones.indexOf(P.head); /* (the middle of each iris, the point of the skin nearest it: where the lamp's spark stands in his eye, c_cast.js facePlace) */
      const ir = [-1, 1].map((sd) => { const m = [0, 0, 0]; let k = 0; for (let i = 0; i < pos.count; i++) if (mv(i) > top * 0.92 && (pos.getX(i) - c[0] / n) * sd > 0) { m[0] += pos.getX(i); m[1] += pos.getY(i); m[2] += pos.getZ(i); k++; }
        let b = -1, bd = 1e9; if (k) for (let i = 0; i < pos.count; i++) if (mv(i) > top * 0.92) { const d = (pos.getX(i) - m[0] / k) ** 2 + (pos.getY(i) - m[1] / k) ** 2 + (pos.getZ(i) - m[2] / k) ** 2; if (d < bd) { bd = d; b = i; } } return b; });
      const map = full ? ms.map(m => Int16Array.from(FACE.NAMES, (nm) => m.morphTargetDictionary && nm in m.morphTargetDictionary ? m.morphTargetDictionary[nm] : -1)) : null, gap = q.userData && q.userData.lipGap ? Float64Array.from(FACE.NAMES, (nm) => q.userData.lipGap[nm] || 0) : null;
      P.face = { of: LV, ms, q, hi, full, map, gap, eye: new THREE.Vector3(c[0] / n, c[1] / n, c[2] / n), ir: ir[0] >= 0 && ir[1] >= 0 ? ir : null, irMv: ir.map(j => { if (j < 0) return [0, 0, 0, 0, 0, 0]; const D = q.morphTargetDictionary || {}, S = full ? [['eyeLookOutLeft', 'eyeLookInRight'], ['eyeLookUpLeft', 'eyeLookUpRight']] : [[FM.lookX], [FM.lookY]]; return S.flatMap(L => [0, 1, 2].map(c => L.reduce((s, k) => { const a = A[full ? D[k] : k]; return s + (a ? [a.getX(j), a.getY(j), a.getZ(j)][c] : 0); }, 0))); }), last: 0 }; return P.face;
    }
    /* the clocks: what a face does by itself never stands still, and a voice goes on, while a film waits for a choice or runs slow under a quick moment. `held`: how much longer than the film the wall has gone since the
       film began (nothing, always, where nobody tells the wall's time: a film stepped by a measure is a function of its own clock) */
    let WCLK55 = 0; const HELD55 = { id: null, t: 0, w: 0, h: 0, at: new Map() };
    const faceClock = (wdt) => { WCLK55 += Math.max(0, Math.min(0.5, wdt || 0)); };
    function heldAt(id, t, say) { const K = HELD55, d = t - K.t; if (K.id !== id || d < -1e-4 || d > 0.6) { K.id = id; K.h = 0; K.at.clear(); } else K.h += Math.max(0, WCLK55 - K.w - Math.max(0, d)); K.t = t; K.w = WCLK55; for (const l of say) if (t >= l.t && !K.at.has(l)) K.at.set(l, K.h); return K; }
    /* a small turn of the head over whatever the pose and the look have made of it, in the face's own axes; given back with the look before the next pose (lookBack) */
    function headBeat(P, h) {
      if (!P.head || !P.headRest || Math.abs(h[0]) + Math.abs(h[1]) + Math.abs(h[2]) < 0.02) return; if (!P.lkSave || !P.lkSave.on) lookSave(P);
      _fnQ.setFromEuler(_fnE.set(h[0] * D2R, h[1] * D2R, h[2] * D2R, 'YXZ')); _fnR.copy(P.headRest); P.head.quaternion.multiply(_fnR).multiply(_fnQ).multiply(_fnR.invert()); P.head.updateWorldMatrix(false, true);
    }
    /* where a point of the world stands against their face, from the head as it now stands, in the eyes' own turns (1: 18 degrees across, 14 up and down): what is far to the side is looked for with three fifths of the
       turn, what is behind not at all (R169's own reading, unchanged) */
    function eyesAsk(P, F, p, sure) {
      if (!p || F.hi < 0 || !(sure > 1e-3)) return [0, 0];
      _fcM.multiplyMatrices(P.head.matrixWorld, F.q.skeleton.boneInverses[F.hi]).multiply(F.q.bindMatrix); _fcV.copy(F.eye).applyMatrix4(_fcM); _fcM.decompose(_fcP, _fcQ, _fcS); _fcD.set(p[0], p[1], p[2]).sub(_fcV).normalize().applyQuaternion(_fcQ.invert());
      const yw = Math.atan2(_fcD.x, _fcD.z), pt = Math.atan2(_fcD.y, Math.hypot(_fcD.x, _fcD.z)), aw = Math.abs(yw), k = sure * (1 - smo(c01((aw - 1.75) / 0.55))); F.yw = yw; return [Math.max(-1, Math.min(1, yw / 0.32)) * (1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k, Math.max(-1, Math.min(1, pt / 0.24)) * k]; }
    const FO55 = new Float64Array(FACE.M), FE55 = new Float64Array(11);
    /* the face laid on the body: the whole set where its file has it, the first eleven where it has not */
    function faceWrite(P, F, o, key, taken) {
      FACE.eleven(o, FE55); F.ms.forEach((q, m) => { const I = q.morphTargetInfluences, A = F.full ? F.map[m] : null, X = q.userData.fx; if (A) { for (let i = 0; i < A.length; i++) if (A[i] >= 0) I[A[i]] = o[i]; } else for (let i = 0; i < 11; i++) I[i] = FE55[i];
        if (X) { const h = I[4]; if (!F.full && q.material && q.material.name === 'lid') I[4] = 4 * FE55[0] * (1 - FE55[0]); FACE.fxSet(X, I); I[4] = h; } });      // (the lashes' half way: c_cast.js lashHook)
      if (P.faceU && P.faceU.b) P.faceU.b.value = FE55[FM.blink]; (P.fv = P.fv || new Float64Array(FACE.M)).set(o); F.v = F.v || new Float64Array(11); F.v.set(FE55); F.key = key; F.tk = taken;      // (what the motion check reads: tools/filmcheck/page.js, kind `face`)
    }
    function faceDo(P, F, q, t, id, at, sure) {
      const K = heldAt(id + P.key, t, q.say), live = t + K.h, cry = P.faceCry || 0, doze = P.faceDoze === true; P.faceCry = 0; P.faceDoze = false; P.group.updateWorldMatrix(true, true); if (!doze) headBeat(P, FACE.headAt(P.self, q, t));
      const E = doze ? null : (() => { const g = eyesAsk(P, F, at, sure), e = eyesGo(P, g[0], g[1], t); return { x: (e.x + 0.018 * Math.sin(live * 0.83 + F.hi)) * 18, y: (e.y + 0.010 * Math.sin(live * 1.27 + F.hi)) * 12 }; })();
      FACE.face(P.self, q, t, { eyes: E || { x: 0, y: 0 }, heard: (l, u) => u + K.h - (K.at.has(l) ? K.at.get(l) : K.h), live, gap: F.gap, over: cry > 0 ? { w: cry, v: CRY55 } : null, asleep: doze ? 1 : 0 }, FO55);
      let key = null, taken = 0; for (const l of q.say) if (t >= l.t && t < l.t + (l.score ? l.score.secs : 2.5) + 0.25 && l.track) key = l.key; for (const l of q.say) if (l.score && l.score.blank && t > l.t - 1.4 && t < l.t + l.score.end + 1.6) taken = 1; faceWrite(P, F, FO55, key, taken);
    }
    /* a film's own: the script made once for each of its stretches (a list of looks is a stretch's own), from the film's times */
    const MUTE55 = /^ch55(t1|a6|a7|b6|d6)$/;                                              // (her messages and her call through the wall: never her lips)
    const WHO55 = { cheryl: { re: /^ch55/, c: 99, mute: MUTE55 }, zavier: { re: /^zv55/, c: 122, mute: /^zv55(t1|A|B|C|D|o1|o5|r1|r2|r4|k4|m1|m2|l1|l2|l3|q1|q2|a2|b3|c3|d3|e1|e2)$/ }, clerk: { re: /^ck55/, c: 99, mute: /^$/ } }, SCR55 = new WeakMap();
    function filmScript(who, T, name, L) {
      let m = SCR55.get(T); if (!m) SCR55.set(T, m = new Map()); const id = who + name, a = m.get(id) || []; if (!a.length) m.set(id, a); const old = a.find(s => s.seq === (L ? L.seq : null)); if (old) return old.q;
      const W = WHO55[who], say = [], hear = []; for (const n in T) { const F = FACES55.lines[n]; if (!F || !F.s || !Number.isFinite(T[n])) continue; if (n.charCodeAt(0) === W.c && W.re.test(n)) say.push({ t: T[n], key: n, score: F.s, track: W.mute.test(n) ? null : trackOf(n) }); else if (F.s.hear && F.s.hear[who]) hear.push({ t: T[n], score: F.s.hear[who] }); }
      for (const b of FACES55.beats || []) if (b.w === who && b.f === name && Number.isFinite(T[b.at])) say.push({ t: T[b.at] + b.dt, key: null, score: b.s, track: null });
      const M = (MOOD55[name] || {})[who] || ['calm', 0.4], q = FACE.ready({ say, hear, mood: [{ t: -1e4, name: M[0], k: M[1] }], looks: false, look: L ? L.seq.map(([t, at]) => ({ t: t - 0.16, at, now: true })) : [{ t: -1e4, at: 'lens', now: true }], react: (F1.starts || []).map(t => ({ t, name: 'startle', k: who === 'zavier' ? 0.55 : 0.9 })) }, FACE.FEEL); a.push({ seq: L ? L.seq : null, q }); return q;
    }
    function faceFilm(who, T, t, name) {
      const P = cast[who]; if (!P || !P.ready || P.hidden || !P.group.visible) return; const F = faceOf(P); if (!F || !F.ms) return; P.self = SELF55[who]; const L = F1.eyesOn && F1.eyesOn[who] && F1.looks && F1.looks[who] || null;
      const E = camera.matrixWorld.elements; faceDo(P, F, filmScript(who, T, name, L), t, name, F1.eyesOn && F1.eyesOn[who] ? F1.eyesOn[who]() : [E[12], E[13], E[14]], P.faceGaze != null ? P.faceGaze : name === 'open' && t < (T.porch || 0) ? 0 : 0.9); FPL.film = true;
    }
    { const FMS = FILMSAPI.films, wrap = (fn, nm) => (...a) => { const T = a.find(q => q && typeof q === 'object' && !(q instanceof Set) && !Array.isArray(q)) || {}, X = fn(...a); if (!X || !X.frame) return X;
        const f0 = X.frame, who = nm === 'end' ? a[0] : nm; X.frame = (t) => { const r = f0.call(X, t); for (const w of ['cheryl', 'zavier', 'clerk']) faceFilm(w, T, t, who); return r; }; return X; };
      for (const n of ['open', 'knock', 'knockB', 'mirror', 'mirrorB', 'glimpse']) FMS[n] = wrap(FMS[n], n);
      FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }
    /* A FACE LARGE ENOUGH TO BE READ IS ALWAYS THE FULL ONE (R167): it gives way to the lighter body at 7 m through play's lens, a boundary crossed only 7 % past it */
    const FACEFAR = 7.0;
    const faceFull = (P, d) => !!(P.lv[0] && P.lv[0].length) && d < (P.lvShown === 0 ? FACEFAR * 1.07 : FACEFAR);
    /* in play: every line heard, hers or another's, on the chapter's clock (c_play.js speakerStarts), and what she looks at; each change a new script the face she has gives way to, eased */
    const FPL = { say: [], hear: [], look: [{ t: -1e4, at: 'lens', now: true }], tg: 'lens', q: null, film: true, n: 0 };
    function faceSay(name) { const F = FACES55.lines[name], t = dayClock.t; if (!F || !F.s) return; if (/^ch55/.test(name)) FPL.say.push({ t, key: name, score: F.s, track: MUTE55.test(name) ? null : trackOf(name) }); else if (F.s.hear && F.s.hear.cheryl) FPL.hear.push({ t, score: F.s.hear.cheryl }); else return; FPL.q = null; }
    function facePlay(wdt) {
      const P = cast.cheryl; if (!P || !P.ready) return; const E = camera.matrixWorld.elements, near = !P.hidden && P.lv[0] && Math.hypot(P.group.position.x - E[12], P.group.position.z - E[14]) < (P.faceNear ? FACEFAR * 1.07 : FACEFAR);
      if (near && P.force == null) { P.force = 0; P.faceNear = true; } else if (!near && P.faceNear) { P.force = null; P.faceNear = false; }
      if (!near) return; const F = faceOf(P); if (!F || !F.ms) return; P.self = SELF55.cheryl; const t = dayClock.t, g = P.gaze && P.gaze.target, tg = g && g !== 'lens' ? g : 'lens';
      if (tg !== FPL.tg) { FPL.tg = tg; const at = tg === 'lens' ? 'lens' : 'spot' + FPL.n++; FPL.look.push({ t, at, now: true }); if (FPL.look.length > 6) FPL.look.shift(); FPL.q = null; }
      if (!FPL.q || FPL.film) { const old = (l) => t - l.t < 14; FPL.say = FPL.say.filter(old); FPL.hear = FPL.hear.filter(old); const M = MOOD55.play.cheryl; FPL.q = FACE.ready({ say: FPL.say, hear: FPL.hear, mood: [{ t: -1e4, name: M[0], k: M[1] }], looks: false, look: FPL.look, enter: P.fv ? { t, v: Float64Array.from(P.fv), secs: FPL.film ? 0.6 : 0.35 } : null }, FACE.FEEL); FPL.film = false; }
      faceDo(P, F, FPL.q, t, 'play', tg === 'lens' ? [E[12], E[13], E[14]] : tg, 0.92);
    }
