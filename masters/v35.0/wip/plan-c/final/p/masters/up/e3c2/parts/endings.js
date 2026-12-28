  /* ============================================================ THE ENDINGS
     Each begins where play left him: kneeling in the third row, his hands up
     in the gesture, the faces turned. Each is a different answer to the same
     moment; all four close on his line inside the scene and the last one over
     the black (the v15.3 shape). */
  const P0 = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });
  /* v19.2: THE PICTURE STAYS UNDER HIS LAST LINE. The black used to come up at
     T and "Then came Buddha Day" was said over 7.5 s of nothing — on a phone,
     a screen that looks hung (photographed: every ending, 6–8 s of black), and
     the shape Chad turned down at v15.3 ("cuts to black too suddenly while the
     closing voiceline is still talking"). Now the last image holds and drifts
     a little (a breath of the lens up), and the picture and the music go down
     TOGETHER over the line's last three seconds. */
  function ending(c, api, T) {
    const { step, tr, sfx, sfxFade, fade, handsRoot, pitch, smoothK } = api;
    let hold = null;
    step(T, () => { hold = { p: pitch.rotation.x }; });
    tr(T, T + 10.2, (k) => { if (hold) pitch.rotation.x = hold.p + 0.05 * k; }, smoothK);
    sfx(T + 2.6, 'z2next');                           // 7.47 s → T + 10.07, inside the scene (v18.6: 2.8 → 2.6)
    fade(T + 7.2, T + 10.1, 0, 1);
    sfxFade(T + 7.2, T + 10.1, 'e3close2');
    step(T + 10.2, () => { handsRoot.visible = true; });   // (the engine keeps the walking hand off under the card — keep.view — and restart() brings it back)
    c.endFade = 1;
    c.keep.view = true;   // v19.2: the outcome card lies over THIS picture, not over him back on his mat with the walking hand
  }
  // where play left the hands: high after a lost fight, low in the clasp after a held one
  // (v19.2: a held fight leaves them at 0.10 now — the old 0.25 floor jumped them up on the first frame)
  const hk = (api) => { const f = api.handsFrom(); return { k: f.k > 0 ? f.k : 0.25, t: f.t || 0, roll: f.roll || 0 }; };
  /* v19.2: the lens's tilt where play left it, let go over 0.8 s — the engine
     levels it before a scene's first frame, so every ending after a lost
     fight began with the horizon snapping straight (up to 4°) */
  const rollOut = (H0, t) => H0.roll * (1 - smooth(Math.min(1, t / 0.8)));
  // the shadow's opacity for a level of the hands (play's own rule)
  const shOp = (k) => 0.32 + 0.48 * k;

  /* A · FORCE IT DOWN (bad) — the prayer held by force, the shaking, the woman who asks */
  function scForce(c, s, api) {
    const { sfx, tr, step, yawTo, pitchTo, faceFrom, smoothK, rawK, stage, camera, duck } = api;
    const p0 = P0(s), H0 = hk(api), N = stage.NEIGH;
    let shake = 0;
    tr(0, 1.2, (k, t) => {
      api.handsPose(H0.k, H0.t + k * 1.0);
      camera.rotation.z = rollOut(H0, t);
      if (t <= 1.2) stage.drawShadow(H0.k, t, shOp(H0.k));   // (the next track owns it from 1.2; re-applied, this would fight it)
    }, rawK);
    // he wrenches them back into the clasp — the proper prayer, forced — and
    // holds it there, trembling, until it stops. (A curled fist built on the
    // clasp threaded one hand's fingers through the other's in every try
    // photographed; the clasp itself is clean, and it is the truer image:
    // the prayer held by force.)
    tr(1.2, 12.0, (k, t) => {
      const u = Math.min(1, (t - 1.2) / 1.1);
      shake = (1 - Math.min(1, Math.max(0, (t - 6) / 6))) * 0.010;
      api.handsPose(H0.k * (1 - smooth(u)), H0.t + 1.0 + u * 0.3);
      stage.drawShadow(H0.k * (1 - smooth(u)), t, shOp(H0.k * (1 - smooth(u))));   // v19.2: the shadow comes down with them
      const L = api.prayerArm();
      api.armR.position.y += 0.03 * smooth(u); api.armR.position.x += Math.sin(t * 41) * shake;
      if (L) { L.position.y += 0.03 * smooth(u); L.position.x += Math.sin(t * 37 + 1) * shake; }
      camera.rotation.z = Math.sin(t * 33) * shake * 0.6;
      // v19.2: as his eyes go up to the Buddha (13–21 s) the clasp sinks to the bottom bar, not riding up with the gaze
      const sink = 0.11 * smooth(Math.min(1, Math.max(0, (t - 13) / 8)));
      if (sink) { api.armR.position.y -= sink; if (L) L.position.y -= sink; }
    }, rawK);
    step(12.0, () => { camera.rotation.z = 0; });
    sfx(1.3, 'handslip', 0.9);
    sfx(2.7, 'handslip', 0.55);
    tr(1.2, 3.0, (k) => { duck('e3pull', 1 - k); }, rawK);   // v19.2: the tension goes as the clasp is forced
    // she leans to him and asks; he turns to her; she looks away
    // (v19.2: from a side-glance — she had looked since the peak, so "she turns to him" showed nothing)
    step(0, () => { const n = stage.neighbour(); if (n) n.lookTo = 0.35; });
    step(3.6, () => { const n = stage.neighbour(); if (n) n.lookTo = 1; });
    sfx(4.0, 'lw2look');                              // 2.72 s → 6.72
    yawTo(4.2, 5.2, s.yawRot, faceFrom(p0.x, p0.z, N.x, N.z - 0.2), smoothK);
    pitchTo(4.2, 5.2, s.pitchX, -0.18, smoothK);
    yawTo(7.0, 8.0, faceFrom(p0.x, p0.z, N.x, N.z - 0.2), s.yawRot, smoothK);
    step(7.6, () => { const n = stage.neighbour(); if (n) n.lookTo = 0; });
    pitchTo(7.4, 9.0, -0.18, -0.30, smoothK);          // down at his own hands, pressed together and shaking
    sfx(7.6, 'z2A1');                                 // 4.21 s → 11.81
    sfx(12.6, 'e3close2', 0.9);
    pitchTo(13.0, 21.0, -0.30, 0.10, smoothK);         // and up, slowly, to the Buddha
    /* v19.2: and TURNED to him — only the pitch moved, so a player who chose
       while looking anywhere but the Buddha closed on a column (a phone's
       frame is 37° wide) */
    yawTo(13.0, 15.5, s.yawRot, faceFrom(p0.x, p0.z, 0, -20.4), smoothK);
    sfx(13.4, 'z2close');                             // 8.44 s → 21.84
    ending(c, api, 21.9);
  }

  /* B · RISE QUIETLY, BOW, AND STEP OUTSIDE (good) — out through the rows
     with his eyes down, onto the steps, the chant behind the doors */
  function scStepOut(c, s, api) {
    const { sfx, tr, step, camTo, yawTo, pitchTo, faceFrom, smoothK, rawK, stage, handsRoot, duck } = api;   // (camTo: the rise only — the walk is one track, v19.2)
    const p0 = P0(s), H0 = hk(api), PL = stage.PLACE;
    tr(0, 1.6, (k, t) => {
      api.handsPose(H0.k * (1 - smooth(k)), H0.t + k * 0.8);
      stage.drawShadow(H0.k * (1 - smooth(k)), t, shOp(H0.k * (1 - smooth(k))));
    }, rawK);
    tr(0, 0.8, (k) => { api.camera.rotation.z = H0.roll * (1 - k); }, smoothK);   // v19.2: the play tilt let go
    // the wai to the Buddha
    yawTo(0, 1.2, s.yawRot, faceFrom(p0.x, p0.z, 0, -20.4), smoothK);
    pitchTo(1.7, 2.5, s.pitchX, -0.72, smoothK);
    pitchTo(2.5, 3.3, -0.72, -0.05, smoothK);
    // he stands, and the hands go — DOWN out of the frame first (v19.2: they
    // blinked out in one frame as he rose, with nothing to cover it)
    tr(2.8, 3.4, (k) => { api.handsPose(0, H0.t + 0.8); api.armR.position.y -= 0.14 * smooth(k); const L = api.prayerArm(); if (L) L.position.y -= 0.14 * smooth(k); }, rawK);
    step(3.4, () => { handsRoot.visible = false; });
    tr(3.4, 4.6, (k) => { stage.shadow.material.opacity = 0.32 * (1 - k); }, rawK);   // v18.4: and his kneeling shadow with him
    tr(3.4, 6.0, (k) => { duck('e3pull', 1 - k); }, rawK);   // v19.2: the tension goes as he stands
    const up = { x: PL.x - 0.15, y: 1.62, z: PL.z + 0.05 };
    camTo(3.4, 4.6, p0, up, smoothK);
    sfx(3.6, 'matkneel', 0.6);
    /* v19.2: the way out, SQUARE ONTO THE DOOR — west through the gap
       between two columns to the aisle, north up it, across the front of the
       hall to the middle, and straight out through the doorway to the head
       of the steps. The old route walked at the west window, then at the
       blank end wall until it filled a phone, then cut across with the
       doorway's side reveal in the middle of the frame, and stopped under the
       porch roof 2.9 m short of the steps (the flight never read) */
    const aisle = { x: -4.95, y: 1.62, z: PL.z + 0.5 }, near = { x: -4.95, y: 1.62, z: -0.35 }, front = { x: 0, y: 1.62, z: 0.35 },
          door = { x: 0, y: 1.62, z: 2.45 }, porch = { x: 0, y: 1.62, z: 5.2 };
    const WALK = [up, aisle, near, front, door, porch], W0 = 5.6, WV = 1.4, WE = 0.6;
    const segL = WALK.slice(1).map((q, i) => Math.hypot(q.x - WALK[i].x, q.z - WALK[i].z));
    const walkL = segL.reduce((a, b) => a + b, 0), walkV = WV, W1 = W0 + walkL / walkV + WE, DT = W1 - 17.6;   // DT: everything after the walk moves with it
    const atLen = (d) => { d = Math.max(0, d); for (let i = 0; i < segL.length; i++) { if (d <= segL[i] || i === segL.length - 1) { const f = Math.min(1, d / segL[i]); return { x: WALK[i].x + (WALK[i + 1].x - WALK[i].x) * f, y: 1.62, z: WALK[i].z + (WALK[i + 1].z - WALK[i].z) * f }; } d -= segL[i]; } };
    const tAt = (d) => W0 + WE / 2 + d / walkV;          // when the walk passes arc length d (outside the eases)
    const dAt = (t) => { const D = W1 - W0, tt = Math.min(D, Math.max(0, t - W0));
      return tt < WE ? walkV * tt * tt / (2 * WE) : tt > D - WE ? walkL - walkV * (D - tt) * (D - tt) / (2 * WE) : walkV * (tt - WE / 2); };
    // each leg's heading, unwrapped along the route, so a look-ahead heading can be unwrapped against it
    const segH = []; for (let i = 0; i < segL.length; i++) { let hh = faceFrom(WALK[i].x, WALK[i].z, WALK[i + 1].x, WALK[i + 1].z); if (i) { while (hh - segH[i - 1] > Math.PI) hh -= 2 * Math.PI; while (hh - segH[i - 1] < -Math.PI) hh += 2 * Math.PI; } segH.push(hh); }
    const LOOK = 2.6;
    const headAt = (d) => {
      let i = 0, dd = d; while (i < segL.length - 1 && dd > segL[i]) { dd -= segL[i]; i++; }
      const q = atLen(d), a = atLen(Math.min(walkL, d + LOOK));
      if (Math.hypot(a.x - q.x, a.z - q.z) < 0.4) return segH[segH.length - 1];
      let hh = faceFrom(q.x, q.z, a.x, a.z); while (hh - segH[i] > Math.PI) hh -= 2 * Math.PI; while (hh - segH[i] < -Math.PI) hh += 2 * Math.PI;
      return hh;
    };
    /* as he rises he turns to go — one 1.6 s turn to where the walk heads (a
       glance at the woman first made the turn back a 180° whip in 0.6 s past
       a column at arm's length; she is 90° off his right, out of a phone's
       frame, so it showed nothing). She looks up at him as he goes. */
    step(3.6, () => { const n = stage.neighbour(); if (n) n.lookTo = 1; });
    const toBud = faceFrom(p0.x, p0.z, 0, -20.4);
    yawTo(4.0, W0, toBud, headAt(0), smoothK);
    pitchTo(4.0, W0, -0.05, -0.22, smoothK);
    step(6.8, () => { const n = stage.neighbour(); if (n) n.lookTo = 0; });
    tr(W0, W1 + 0.4, (k, t) => {
      const d = dAt(t), q = atLen(d); api.yaw.position.set(q.x, q.y, q.z);
      api.yaw.rotation.y = headAt(d);
    }, rawK);
    const steps = []; for (let i = 0; W0 + 0.1 + i * 0.6 < W1 - 0.2; i++) steps.push(+(W0 + 0.1 + i * 0.6).toFixed(2));
    for (const t of steps) sfx(t, 'barestep', 0.42);      // (the literal call shape: the engine finds a scene's sounds by reading it, v10.2)
    // the dusk outside comes up, the chant falls behind the doors — as he reaches the doorway
    const tDoor = tAt(segL[0] + segL[1] + segL[2]);
    sfx(tDoor, 'templedusk', 0.8);
    tr(tDoor - 0.1, tDoor + 3.1, (k) => { duck('e3vesper', 1 - 0.7 * k); duck('hallamb', 1 - 0.8 * k); }, rawK);
    // at the head of the steps: his right hand, still trembling, settling — it RISES
    // into the frame and goes back down out of it (v19.2: it popped in whole
    // at 18.0 and vanished at 25.2, the lens all but still both times)
    const T2 = 18.0 + DT;
    step(T2, () => { handsRoot.visible = true; api.armR.visible = true; api.handsPose(0.22, 0, { from: 'rest', relax: 0.85 }); api.armR.position.y -= 0.14; });
    tr(T2, T2 + 7.0, (k, t) => {
      api.handsPose(0.22 * (1 - smooth(k)) + 0.03 * Math.sin(t * 9) * (1 - k), 0.5 + k * 2, { from: 'rest', relax: 0.85 });   // (v19.2: fingers at rest — the walking curl pointed)
      api.armR.position.y -= 0.14 * (1 - smooth(Math.min(1, (t - T2) / 0.7))) + 0.14 * smooth(Math.min(1, Math.max(0, (t - T2 - 6.4) / 0.6)));
    }, rawK);
    pitchTo(W1 - 0.6, W1 + 1.4, -0.22, -0.40, smoothK);    // down the steps to his hand
    sfx(18.9 + DT, 'z2B1');                           // 7.39 s (v18.6: 19.4 → 18.9; v19.2: after the longer walk)
    step(25.2 + DT, () => { handsRoot.visible = false; });
    sfx(25.4 + DT, 'e3close2', 0.9);
    pitchTo(25.6 + DT, 32.0 + DT, -0.40, 0.42, smoothK);   // up at the night over the courtyard
    // the stars come out over the courtyard as he looks up (v19.2: the held frame was a flat navy)
    step(25.6 + DT, () => { if (api.kit && api.kit.daylight) api.kit.daylight({ stars: 0.95 }, 6); });
    sfx(26.6 + DT, 'z2close');                        // 8.44 s (v18.6: 26.0 → 26.6, clear of z2B1)
    ending(c, api, 35.0 + DT);
  }

  /* C · LET IT RUN (worst) — it takes all of him; the chant falters; the
     whole hall turns; Yai pulls her grandson close; and then it leaves him */
  function scLetRun(c, s, api) {
    const { sfx, tr, step, yawTo, pitchTo, faceFrom, smoothK, rawK, stage, camera, duck } = api;
    const p0 = P0(s), H0 = hk(api), Y = stage.YAI;
    let tFlow = H0.t;
    const op0 = shOp(H0.k);
    tr(0, 18.0, (k, t) => {
      const fall = Math.min(1, Math.max(0, (t - 14.0) / 4.0));
      /* v19.2: the flow time INTEGRATES the rate (1.5 → 0.6 over the fall);
         t × rate(t) went BACKWARDS from 14 s, so the gesture rewound at 2.3×
         while the hands were still up */
      const d = Math.min(4, Math.max(0, t - 14));
      tFlow = H0.t + 1.5 * Math.min(t, 14) + 1.5 * d - 0.1125 * d * d + 0.6 * Math.max(0, t - 18);
      // from wherever play left them, up into the full gesture in the first 1.2 s
      const rise = Math.min(1, H0.k + (1 - H0.k) * smooth(Math.min(1, t / 1.2)));
      api.handsPose(rise * (1 - smooth(fall)), tFlow);
      const amp = 1 - fall;             // v18.4: to ZERO at 18 — the track re-applies at k 1 to the end, so 0.3 left the lens swaying through the close
      camera.rotation.z = amp * (0.096 * Math.sin(t * 0.9) + 0.024 * Math.sin(t * 2.3)) + rollOut(H0, t);   // v20.1: 80 % of the old roll, with play's sway
      // the shadow rises with them and keeps a faint crown after (v19.2: from play's level, not a pop to the crowned figure)
      const opUp = op0 + (0.78 - op0) * smooth(Math.min(1, t / 0.6));
      stage.drawShadow(rise * (1 - fall * 0.8), t, opUp + (0.22 - opUp) * smooth(fall));
    }, rawK);
    /* the body turns with it: the lens sways side to side — and settles back
       to where he faced as the hands drop (v19.2: ONE track; a second one
       took over at 14.0 and jumped the heading 19° in one frame) */
    /* v19.2: the swing SIZED TO THE SCREEN (0.34 rad is a third of a
       desktop's half-width and more than a phone's whole one: the subject was
       replaced, not swayed — a black column filled the frame), and for her
       line it settles on Yai and the boy (both were off a phone's frame) */
    const hfC = Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect);
    const ampC = 0.34 * Math.min(1, Math.tan(hfC) / 1.15);
    let dPair = faceFrom(p0.x, p0.z, (Y.x + stage.KID.x) / 2, Y.z) - s.yawRot; while (dPair > Math.PI) dPair -= 2 * Math.PI; while (dPair < -Math.PI) dPair += 2 * Math.PI;
    tr(0, 18.6, (k, t) => {
      const out = smooth(Math.min(1, Math.max(0, (t - 14) / 4.6)));
      const pair = smooth(Math.min(1, Math.max(0, (t - 2.6) / 0.8))) * (1 - smooth(Math.min(1, Math.max(0, (t - 6.2) / 0.9))));
      api.yaw.rotation.y = s.yawRot + dPair * pair - ampC * Math.sin(t * 0.55) * Math.min(1, t / 2) * (1 - out) * (1 - pair);
    }, rawK);   // v18.5: RIGHT first, toward Yai as she pulls the boy close (left put her off a phone's frame for her whole line)
    tr(14.0, 18.0, (k) => { duck('e3pull', 1 - k); }, rawK);   // v19.2: the tension held until it leaves him
    sfx(0.4, 'handsrise', 0.85);
    sfx(0.8, 'chantswell', 0.8);
    sfx(3.4, 'handsrise', 0.7);
    // Yai pulls her grandson to her; whispering spreads
    step(2.6, () => { const y = stage.yai(); if (y) y.lookTo = 1; const kd = stage.kid(); if (kd) kd.lookTo = 1; });
    sfx(3.2, 'lw2pull');                              // 2.59 s → 5.79
    sfx(4.4, 'whispers', 0.7);
    // the monks' chant falters, and stops
    // his eyes drop to the floor ahead: the shadow on the mats is not his
    pitchTo(7.0, 7.8, s.pitchX, -0.55, smoothK);      // v19.2: after her line (at 4.6 the eyes dropped to the floor 1.4 s into it)
    pitchTo(8.6, 9.6, -0.55, s.pitchX, smoothK);
    sfx(6.6, 'chantstop', 0.85);
    tr(6.6, 9.4, (k) => { duck('e3vesper', 1 - k); }, rawK);
    step(8.2, () => { stage.lookAll(1); });
    sfx(9.6, 'handsrise', 0.6);
    sfx(10.4, 'z2C1');                                // 6.61 s → 17.01
    // it leaves him: the hands drop, the lens slumps forward
    pitchTo(15.6, 18.6, s.pitchX, -0.62, smoothK);   // (s.pitchX again by 8.4)
    step(18.6, () => { camera.rotation.z = 0; });
    sfx(18.4, 'handslip', 0.6);
    sfx(18.8, 'e3close2', 0.85);
    sfx(19.4, 'z2close');                             // 8.44 s → 27.84
    pitchTo(20.0, 27.0, -0.62, -0.02, smoothK);      // v19.2: up to the WHOLE statue (at −0.25 the top bar cut it at the neck)
    step(38.05, () => stage.lookAll(0));              // and the hall turns back to the chant in the black (the card showed them still staring)
    void p0; void Y; void yawTo; void faceFrom;
    ending(c, api, 27.9);
  }

  /* D · STAY STILL, BREATHE, AND RESOLVE TO ASK SOMEONE WHO TRULY KNOWS
     (best) — he neither fights nor follows; it slows; it settles into his lap;
     the faces turn away; the chant goes on */
  function scStill(c, s, api) {
    const { sfx, tr, step, pitchTo, yawTo, faceFrom, smoothK, rawK, stage, camera, duck } = api;
    const H0 = hk(api), p0 = P0(s), N = stage.NEIGH;
    tr(0, 7.0, (k, t) => {
      const s6 = Math.min(1, t / 6.4), u = smooth(s6);
      // v19.2: the flow INTEGRATES its slowing rate (0.9 → 0.2); t × rate ran it backwards from 3.5 s
      const flow = 0.9 * t - 0.7 * 6.4 * (s6 ** 3 - 0.5 * s6 ** 4) - 0.7 * Math.max(0, t - 6.4);
      api.handsPose(H0.k * (1 - u), H0.t + flow);
      camera.rotation.z = (1 - u) * 0.05 * Math.sin(t * 0.6) + rollOut(H0, t);
      stage.drawShadow(H0.k * (1 - u), t, shOp(H0.k * (1 - u)));
    }, rawK);
    tr(0, 7.0, (k) => { duck('e3pull', 1 - k); }, rawK);   // v19.2: the tension settles with him
    /* into the lap: the clasp lowers, and his hand comes to REST in view on
       his knee (v19.2: the clasp sank 16 cm out of the frame and the picture
       froze for five seconds through the ending's key line) */
    tr(7.0, 7.8, (k) => { api.handsPose(0, H0.t + 6); api.armR.position.y -= 0.16 * smooth(k); const L = api.prayerArm(); if (L) L.position.y -= 0.16 * smooth(k); }, rawK);
    step(7.85, () => { camera.rotation.z = 0; });
    tr(7.8, 15.0, (k, t) => {
      api.handsPose(0, 0, { from: 'rest', relax: 0.85 });
      api.armR.position.y -= 0.10 * (1 - smooth(Math.min(1, (t - 7.8) / 0.8))) + 0.12 * smooth(Math.min(1, Math.max(0, (t - 14.4) / 0.6)));
    }, rawK);
    /* first a glance at the woman who saw — she turns back to the chant ON
       camera (she sat 77° off a phone's frame, and turned away unseen) — then
       down, and the lens keeps breathing through his line */
    yawTo(1.2, 2.3, s.yawRot, faceFrom(p0.x, p0.z, N.x, N.z - 0.2), smoothK);
    pitchTo(1.2, 2.3, s.pitchX, -0.15, smoothK);
    yawTo(4.0, 5.1, faceFrom(p0.x, p0.z, N.x, N.z - 0.2), s.yawRot, smoothK);
    pitchTo(4.6, 7.0, -0.15, -0.5, smoothK);
    pitchTo(7.0, 14.4, -0.5, -0.42, smoothK);
    sfx(1.0, 'matkneel', 0.35);
    // the faces turn away, one by one
    step(2.9, () => { const n = stage.neighbour(); if (n) n.lookTo = 0; });
    step(4.6, () => { const y = stage.yai(); if (y) y.lookTo = 0; const kd = stage.kid(); if (kd) kd.lookTo = 0; });
    step(5.8, () => { const f = stage.frontMan(); if (f) f.lookTo = 0; });
    tr(4.0, 9.0, (k) => { duck('e3vesper', 1 - 0.25 * k); }, rawK);
    sfx(7.6, 'z2D1');                                 // 7.55 s → 15.15 (v18.6: 8.2 → 7.6)
    sfx(14.2, 'e3close2', 0.9);
    pitchTo(14.4, 22.0, -0.42, 0.16, smoothK);         // up, to the Buddha (from where the breathing lens left it)
    yawTo(14.4, 16.9, s.yawRot, faceFrom(p0.x, p0.z, 0, -20.4), smoothK);   // v19.2: and turned to him (A's fix)
    sfx(15.5, 'z2close');                             // 8.44 s → 23.94 (v18.6: 15.0 → 15.5, clear of z2D1)
    ending(c, api, 24.0);
  }

