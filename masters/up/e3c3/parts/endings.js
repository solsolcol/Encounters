  /* ============================================================ THE ENDINGS
     v21.30 (Chad: "the taoist medium should not react so aggressively and ask customers to get out even if the
     customer dont agree with the medium, this is absolutely wrong from a spiritual educational perspective ... All
     the outcome cutscenes are too simple, short, some have awkward silence or gaps where nothing is said, there is no
     proper narrative for each"): written again line by line (docs/V21.30-PLAN.md §4) to two standing rules — no
     practice and no practitioner is ever the villain, and an outcome scene is a whole story. Each begins where the
     roar left him: standing before the medium's table, the medium on his feet with the sword and the bell, the rites'
     drum going. Each is a different KIND of answer: A hands the question over (the rite, the cup, seven nights, and
     it does not stop); B answers certainty with certainty (the medium unoffended, a talisman offered and refused, the
     door left open, and nothing to put in its place); C collects a second answer (the shop owner the next morning,
     just as kind and just as sure); D asks, and is answered honestly (one view — the truth is his to seek). The
     medium is calm, sincere and kind in all four: nobody raises a voice at him and nobody shows him the door. No
     stretch passes in silence: a walk is spoken over, a pause is held by a sound with a reason. All four close on
     the bridge to chapter 4 under the held picture (e3c2's v19.2 shape: the image holds while the line and the music
     go down together), and the outcome card lies over the scene's own last picture. */
  const P0 = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });
  const sm = (x) => x * x * (3 - 2 * x), cl01 = (x) => Math.max(0, Math.min(1, x));

  /* the closing, shared: "And some of the pieces I found... answered back."
     over the held picture, the picture and the music going down together */
  function ending(c, api, T) {
    const { step, tr, sfx, sfxFade, fade, handsRoot, pitch, smoothK } = api;
    let hold = null;
    step(T, () => { hold = { p: pitch.rotation.x }; });
    tr(T, T + 4.8, (k) => { if (hold) pitch.rotation.x = hold.p + 0.04 * k; }, smoothK);
    sfx(T + 0.4, 'z3next');                           // 3.87 s → T + 4.27
    fade(T + 1.9, T + 4.7, 0, 1);
    sfxFade(T + 1.9, T + 4.7, 'e3close3');
    step(T + 4.8, () => { handsRoot.visible = true; });   // (the engine keeps the walking hand off under the card — keep.view)
    c.endFade = 1;
    c.keep.view = true;
  }
  /* the wai, with his hands: the resting hand goes down out of the frame, the
     clasp rises into it, holds through the bow, goes down, and the resting
     hand comes back. handsPose writes the arms absolutely, so the last track
     to have started owns them. Returns when the hand is back. */
  function wai(api, T, H) {
    const { tr, rawK } = api;
    const Y = { y: -0.3 };
    tr(T, T + 0.32, (k) => { api.handsPose(0, 0, { from: 'rest' }); api.armR.position.y -= 0.17 * sm(k); }, rawK);
    tr(T + 0.32, T + 0.32 + H, (k, t) => {
      const u = cl01((t - T - 0.32) / 0.45), d = cl01((t - T - H + 0.13) / 0.45);
      api.handsPose(0, 0, Y);
      const off = 0.17 * (1 - sm(u)) + 0.17 * sm(d), L = api.prayerArm();
      api.armR.position.y -= off; if (L) L.position.y -= off;
    }, rawK);
    /* and the resting hand STAYS DOWN, out of the frame: back at rest it is the walking hand, its index finger out,
       and the photographs had it pointing at the medium's sash as he knelt and at the assistant's knees (relaxed, the
       fingers close but that finger still leads). A scene that needs the hand again raises it from below (A's lift,
       D's LP Tim) — the v21.1 review */
    tr(T + 0.32 + H, T + 0.72 + H, (k) => { api.handsPose(0, 0, { from: 'rest', relax: 0.85 }); api.armR.position.y -= 0.17; }, rawK);
    return T + 0.72 + H;
  }
  /* a walk along a route at a steady pace — eased in and out, the heading
     looking ahead along the way (unwrapped, so it never spins), a small bob,
     a footfall every 0.56 s */
  function walkRoute(api, pts, T0, v, look = 1.8) {
    const { tr, sfx, faceFrom, rawK } = api;
    const segL = pts.slice(1).map((q, i) => Math.hypot(q.x - pts[i].x, q.z - pts[i].z));
    const L = segL.reduce((a, b) => a + b, 0), E = 0.55, D = L / v + E;
    const atLen = (d) => { d = Math.max(0, Math.min(L, d));
      for (let i = 0; i < segL.length; i++) { if (d <= segL[i] || i === segL.length - 1) { const f = segL[i] ? Math.min(1, d / segL[i]) : 1; return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, z: pts[i].z + (pts[i + 1].z - pts[i].z) * f }; } d -= segL[i]; } };
    const dAt = (t) => { const tt = Math.min(D, Math.max(0, t - T0)); return tt < E ? v * tt * tt / (2 * E) : tt > D - E ? L - v * (D - tt) * (D - tt) / (2 * E) : v * (tt - E / 2); };
    const segH = [];
    for (let i = 0; i < segL.length; i++) { let h = faceFrom(pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z); if (i) { while (h - segH[i - 1] > Math.PI) h -= 2 * Math.PI; while (h - segH[i - 1] < -Math.PI) h += 2 * Math.PI; } segH.push(h); }
    const headAt = (d) => {
      let i = 0, dd = d; while (i < segL.length - 1 && dd > segL[i]) { dd -= segL[i]; i++; }
      const q = atLen(d), a = atLen(Math.min(L, d + look));
      if (Math.hypot(a.x - q.x, a.z - q.z) < 0.3) return segH[segH.length - 1];
      let h = faceFrom(q.x, q.z, a.x, a.z); while (h - segH[i] > Math.PI) h -= 2 * Math.PI; while (h - segH[i] < -Math.PI) h += 2 * Math.PI;
      return h;
    };
    tr(T0, T0 + D + 0.05, (k, t) => {
      const d = dAt(t), q = atLen(d);
      api.yaw.position.set(q.x, 1.62 + 0.016 * Math.sin(d / 0.72 * Math.PI), q.z);
      api.yaw.rotation.y = headAt(d);
    }, rawK);
    for (let t = T0 + 0.35; t < T0 + D - 0.25; t += 0.56) {
      const at = +t.toFixed(2);
      sfx(at, 'step', 0.85);                           // (a footfall: the engine deals one of step1..step4)
    }
    return { end: T0 + D, head: segH[segH.length - 1], first: segH[0], headAt0: headAt(0) };
  }
  /* v21.1: a turn onto a walk that HANDS OVER. yawTo's track writes its end value on every frame after t1 (cineSeek
     re-applies every passed track, in push order), so the turn from the medium onto the route, pushed after the walk,
     owned the walk's heading for the whole walk out: endings B, C and D crossed the room looking 52–58° off his own
     path and then jumped that far in one frame (the v21.1 review, measured and photographed). This one stops writing
     at t1; on a skip it writes nothing, so the walk's own end heading stands and the next turn starts from it. */
  function turnOnto(api, t0, t1, from, to) {
    api.tr(t0, t1, (k, t) => { if (t <= t1) api.yaw.rotation.y = api.mixAngle(from, to, k); }, api.smoothK);
  }
  // the way out, from the table through the room and the left bay to the five-foot way (local x, through LX)
  const outRoute = (F, p0, last) => [{ x: p0.x, z: p0.z }, { x: F.LX(-1.0), z: -4.4 }, { x: F.LX(-2.3), z: -2.7 }, { x: F.LX(-2.4), z: -0.9 },
    { x: F.LX(-2.35), z: 0.5 }, { x: F.LX(last.x), z: last.z }];

  /* v21.30: a thing IN HIS HAND, held up to look at — the right hand rises from below the frame with the thing
     hanging from its index fingertip (a talisman pinched at its top edge: the one he takes in A, C and D, and the
     medium's again in the shop in C), and goes back down. (The fingertip is the "_end" LEAF of the index finger: glTF
     makes a node a Bone only when a skin lists it as a joint, and a leaf no vertex is weighted to is a plain Object3D.)
     On a narrow screen the arm slides right until the fingertip stands a little left of the middle, never left (the
     v21.0 photographs: a phone laid the hand further in and what it held hung off its left edge). Every time inside the
     track is clamped to its end: a passed track is re-applied with the RAW clock (cineSeek), and the hand must stay
     down after. Returns the end. */
  function holdUp(api, obj, T2, dur, o = {}) {
    const { tr, step, camera, rawK } = api;
    const rise = o.rise || 1.1, fall = o.fall || 1.0, lift = o.lift === undefined ? 0.35 : o.lift, sway = o.sway === undefined ? 0.22 : o.sway;
    let pend = null, bone = null;
    step(T2, () => {
      const hand = api.rightHand && api.rightHand();
      bone = null;
      if (hand) hand.traverse(q => { if (!bone && /f_index03R?_end$|f_index\.?03\.?R_end$/i.test(q.name)) bone = q; });
      pend = new (obj.constructor)();
      if (bone) { bone.add(pend); pend.add(obj); obj.visible = true; }
    });
    const Q = camera.quaternion.constructor, V3 = camera.position.constructor, AX = new V3(1, 0, 0), AY = new V3(0, 1, 0);
    const _pq = new Q(), _hq = new Q(), _sq = new Q(), _ps = new V3(), _tp = new V3(), _dv = new V3(), _aq = new Q();
    tr(T2, T2 + dur, (k, t) => {
      const u = Math.min(t, T2 + dur) - T2, up = sm(cl01(u / rise)) * (1 - sm(cl01((u - (dur - fall)) / fall)));
      api.handsPose(0, 0, { from: 'rest', relax: 0.15 });
      api.armR.position.y += -0.2 + lift * up; api.armR.position.x -= 0.05 * up; api.armR.position.z += 0.11 * up;
      if (bone && api.vmCam && up > 0) {
        api.armR.updateMatrixWorld(true);
        bone.getWorldPosition(_tp);
        const hw = Math.tan(api.vmCam.fov * Math.PI / 360) * api.vmCam.aspect * Math.max(0.05, -_tp.z);
        const need = Math.max(0, -0.1 * hw - _tp.x) * up;
        if (need > 0) { api.armR.parent.getWorldQuaternion(_aq); api.armR.position.add(_dv.set(need, 0, 0).applyQuaternion(_aq.invert())); }
      }
      if (o.light && api.vmFire) api.vmFire.intensity = 1.1 * up * (0.92 + 0.08 * Math.sin(u * 7.3));   // the lantern over the door, warm on it
      if (pend && pend.parent) {
        /* it HANGS: the hands are drawn in the viewmodel's own scene, which is the lens's frame, so the world's up
           there is the camera's up tipped back by the pitch; it faces the lens and turns a little as it hangs */
        pend.parent.updateWorldMatrix(true, false);
        pend.parent.getWorldQuaternion(_pq);
        _hq.setFromAxisAngle(AX, -api.pitch.rotation.x).multiply(_sq.setFromAxisAngle(AY, sway * Math.sin(u * 0.8)));
        pend.quaternion.copy(_pq.invert().multiply(_hq));
        pend.parent.getWorldScale(_ps); pend.scale.setScalar(1 / (_ps.x || 1));
      }
    }, rawK);
    step(T2 + dur, () => { obj.visible = false; if (obj.parent) obj.parent.remove(obj); if (pend && pend.parent) pend.parent.remove(pend); });
    return T2 + dur;
  }
  /* v21.30 · HIS OWN HAND, looked at (D: Chad on the first cut, "the amulet has nothing to do with the trance"). The
     right hand rises from below the frame with its palm turned to his eyes and its fingers open, holds there breathing,
     and goes down again; `o.turn(u)` rolls it over about the line of its fingers (the forearm's turn: its back to him
     and back), `o.close(u)` half closes the fingers, `o.light(u)` is the lantern's light on it. Posed from a basis the
     way PRAYER_R is (the hand's own axes: fingers −Z, palm −Y, index to pinky +X), with its palm (HOLD_PALM in the arm's
     frame) put on the screen in the hands' own camera — a little right of the middle, under the eyes, 0.5 m off — so a
     phone's narrow frame and a desktop's wide one both hold it whole (the first cut, 0.46 m off and a third of the way
     right, filled a phone's frame and ran off its right edge, tipped back so far it read edge-on, the fingers apart
     like a claw); and into the arm's parent's frame, which carries the
     viewmodel's sway. The lantern is over him and a little behind, so its light comes onto the palm from over his
     shoulder: the hands' warm light is moved there for the shot and put back where it was. Every time is clamped to the
     track's end (a passed track is re-applied with the raw clock): after it the hand is down, the light where it was.
     Returns the end. */
  function ownHand(api, T, dur, o = {}) {
    const { tr, step, rawK, THREE } = api;
    const rise = o.rise || 1.2, fall = o.fall || 1.0;
    const HP = new THREE.Vector3(0.012, -0.052, -0.148);
    const palm = new THREE.Vector3(), loc = new THREE.Vector3(), n = new THREE.Vector3(), f = new THREE.Vector3(), x = new THREE.Vector3(), ny = new THREE.Vector3(), fz = new THREE.Vector3();
    const UP = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pq = new THREE.Quaternion();
    /* (the lantern's light: over his shoulder, and warm but not the burner's orange — at 0xff8433 and full strength the
       hand read as orange plastic in the phone's photographs, where the same hand at the kerb in A is plain skin; the
       colour is the track's to give back, which it does as the hand goes down, a skip included) */
    const LAMP = new THREE.Vector3(0.06, 0.32, 0.12), LAMPC = new THREE.Color(0xffb489);
    let fire0 = null, fireC0 = null;
    step(T, () => { api.handsRoot.visible = true; api.armR.visible = true; if (api.vmFire && !fire0) { fire0 = api.vmFire.position.clone(); fireC0 = api.vmFire.color.clone(); } });
    tr(T, T + dur, (k, t) => {
      const u = Math.min(t, T + dur) - T;
      const up = sm(cl01(u / rise)) * (1 - sm(cl01((u - (dur - fall)) / fall)));
      const close = o.close ? o.close(u) : 0;
      api.handsPose(0, 0, { from: 'rest', relax: 1 - 0.55 * close });          // (the fingers: straight and together, an open palm; half closed)
      /* (where it is held: the same share of the frame's HEIGHT on every screen at one depth, which on a desktop's wide
         frame made it a small thing low in the corner — the photographs; so a desktop holds it nearer and higher, in the
         right third, and a phone just right of the middle) */
      const cam = api.vmCam, narrow = cam.aspect < 1, depth = narrow ? 0.5 : 0.38;
      const hh = Math.tan(cam.fov * Math.PI / 360) * depth, hw = hh * cam.aspect;
      palm.set((narrow ? 0.12 : 0.3) * hw + 0.005 * Math.sin(u * 0.9), (narrow ? -0.33 : -0.22) * hh + 0.004 * Math.sin(u * 1.3 + 0.7) - (1 - up) * 1.3 * hh, -depth);
      n.copy(palm).negate().normalize(); n.y += 0.12; n.normalize();            // the palm to his eyes, tipped back a little
      f.copy(UP).addScaledVector(n, -UP.dot(n)).normalize();                    // the fingers up, leaning away
      const th = o.turn ? o.turn(u) : 0;
      if (th) n.applyAxisAngle(f, th);
      x.crossVectors(n, f);                                                     // index → pinky
      m4.makeBasis(x, ny.copy(n).negate(), fz.copy(f).negate());
      q.setFromRotationMatrix(m4);
      const par = api.armR.parent;
      par.updateWorldMatrix(true, false); par.getWorldQuaternion(pq);
      api.armR.quaternion.copy(pq.invert()).multiply(q);
      par.worldToLocal(loc.copy(palm));
      api.armR.position.copy(loc).sub(HP.clone().multiplyScalar(api.armR.scale.x).applyQuaternion(api.armR.quaternion));
      if (api.vmFire && fire0) {
        api.vmFire.position.lerpVectors(fire0, LAMP, up);
        api.vmFire.color.copy(fireC0).lerp(LAMPC, up);
        api.vmFire.intensity = (o.light ? o.light(u) : 1) * up;
      }
    }, rawK);
    step(T + dur, () => { api.handsRoot.visible = false; if (api.vmFire && fire0) { api.vmFire.position.copy(fire0); api.vmFire.color.copy(fireC0); } });
    return T + dur;
  }
  /* v21.30: the talisman laid before him, TAKEN — he steps in to it and looks down at it, his hand comes up from below
     the frame for it, the world's copy is put away as the hand reaches it, and he holds the hand's copy up a moment
     before it goes down out of the frame with it (put away in his pocket). Returns when the hand is down. */
  function takeTal(api, F, T, o) {
    const { step, camTo, pitchTo, yawTo, faceFrom, smoothK } = api;
    const at = o.at, from = o.from, near = o.near;
    const yF = faceFrom(near.x, near.z, at.x, at.z), dn = -Math.atan2(1.62 - at.y, Math.hypot(at.x - near.x, at.z - near.z));
    camTo(T - 0.7, T, { x: from.x, y: 1.62, z: from.z }, { x: near.x, y: 1.62, z: near.z }, smoothK);
    yawTo(T - 0.7, T, o.yaw0, yF, smoothK);
    pitchTo(T - 0.7, T, o.pitch0, dn + 0.22, smoothK);
    step(T + 0.55, o.take);
    pitchTo(T + 0.8, T + 1.4, dn + 0.22, -0.12, smoothK);              // up with it: the paper in his fingers, under his eyes
    const end = holdUp(api, F.talHeld, T, o.dur || 3.2, { rise: 0.9, fall: 0.7, lift: 0.3, sway: 0.06 });
    if (o.back) camTo(end - 0.7, end, { x: near.x, y: 1.62, z: near.z }, { x: from.x, y: 1.62, z: from.z }, smoothK);
    return { end, yaw: yF };
  }
  /* the hand lifting on its own at the kerb (A, B: "it didn't stop") — up into the dance, pulled down, starting again;
     down out of the frame for its last 0.6 s, and the hands put away */
  function handLifts(api, T0, T1) {
    const { tr, step, rawK, handsRoot } = api;
    step(T0, () => { handsRoot.visible = true; api.armR.visible = true; });
    tr(T0, T1, (k, t) => {
      const tt = Math.min(t, T1), u = tt - T0, dn = sm(cl01((tt - (T1 - 0.6)) / 0.6));
      const lift = (0.62 * Math.max(0, Math.sin(u * 1.1)) ** 1.4 + 0.035 * Math.sin(u * 7.3)) * (1 - dn);   // (up 0-2.9 s, down, up again from 5.7 s: twice in 8 s)
      api.handsPose(cl01(lift), u * 0.8, { from: 'rest', relax: 0.8 });
      api.armR.position.y -= 0.17 * (1 - sm(cl01((lift - 0.04) / 0.2))) + 0.3 * dn;   // up from below the frame and back down
    }, rawK);
    step(T1, () => { handsRoot.visible = false; });
  }

  /* A · "THE ANSWER I WAS HANDED" (bad) — he hands the question over. "Sifu... whatever it is, please... drive it
     out." The medium, kind, has him kneel and close his eyes; the rite goes round him a shot at a time — the sword, the
     bell, the whispered tongue, his gods through the smoke — then the paper burnt as light through his closed eyes, and
     his own thought: he didn't want to know. The cup; the assistant's talisman for his bed and
     seven nights; the nights themselves; the seventh: "Should be alright now." On the kerb his hand begins to lift on
     its own: it didn't stop, and he had nothing left to ask with. */
  function scAccept(c, s, api) {
    const { sfx, tr, step, fade, camTo, yawTo, pitchTo, lens, faceFrom, smoothK, rawK, stage, duck, handsRoot } = api;
    const F = stage.film, M = F.shrineCast.medium, A = F.shrineCast.asst, E = F.MED_EYE, p0 = P0(s), FOV = api.CAM_FOV;
    const toMed = faceFrom(p0.x, p0.z, E.x, E.z);
    step(0, () => { M.look = 1; M.lookAt = null; F.medPose(F.MED_RITE, 0.5); F.tal('off'); F.talAsst(true); F.urnLight(true); });
    yawTo(0, 0.8, s.yawRot, toMed, smoothK);
    pitchTo(0, 0.8, s.pitchX, 0.06, smoothK);
    // 1 · the wai, and his plea; the drum softens under it as the medium hears him out — and the lens closes on the medium as he begs
    wai(api, 0.2, 2.2);
    pitchTo(0.9, 1.5, 0.06, -0.36, smoothK); pitchTo(1.8, 2.5, -0.36, 0.06, smoothK);
    sfx(0.6, 'z3A1');                                  // 6.61 → 7.21
    tr(1.0, 3.0, (k) => { duck('ritual3', 1 - 0.5 * k); }, rawK);
    lens(2.6, 7.4, FOV, 62, smoothK);
    // 2 · "Don't be afraid. Kneel down. Close your eyes. I will settle it for you." — he goes down on his knees (the lens wide again: the medium over him)
    sfx(7.6, 'md3A1');                                 // 4.91 → 12.51
    step(7.6, () => { M.nod = 1.6; });
    const stand = { x: p0.x, y: 1.62, z: p0.z }, knee = { x: p0.x, y: 1.0, z: p0.z - 0.1 };
    camTo(8.9, 9.9, stand, knee, smoothK);
    pitchTo(8.9, 9.9, 0.06, 0.34, smoothK);           // up at him over the table's edge
    lens(8.9, 9.9, 62, FOV, smoothK);
    sfx(9.5, 'kneethud', 0.6); sfx(9.55, 'matkneel3', 0.5);
    /* 3 · his eyes close; the rite goes round him — and what he was thinking. (v21.30, Chad on the first cut: "I dont
       think you're trying hard enough on these cutscenes" — it was thirteen seconds of black.) With his eyes shut the
       film steps out of him and shows what is being done to him, a shot at a time, never the place where he kneels: from
       low beside the table, the medium over him with the sword and the bell as the strokes go through the air; the
       medium close from the other side, the bell up, as the whispered tongue is said over him; his gods through the
       urn's smoke on "I didn't ask what it was". Then his own dark again: the paper going up is light through his closed
       eyes (behind the black a warm sheet covers the lens, the black thins over it and closes again, and the glow
       flickers like the flame; the sheet is up before the black thins and down after it closes), and "I only wanted
       someone to take it away" is said in the dark. Everyone looks at where he kneels, never into the lens: the medium's
       and the assistant's heads are aimed at his kneeling head through the shots. */
    fade(10.9, 11.7, 0, 0.985);
    tr(10.9, 11.7, (k) => { duck('ritual3', 0.5 - 0.3 * k); }, rawK);
    const kneelHead = { x: knee.x, y: 1.0, z: knee.z }, medHead = (y) => ({ x: E.x, y, z: E.z + 0.42 });
    step(11.7, () => { M.lookAt = kneelHead; F.lookToward(A, kneelHead); handsRoot.visible = false; });
    sfx(12.2, 'taobell', 0.85);
    const shot = (t0, t1, a, b, at, f0, f1) => {       // a camera from a to b, held on `at`, the lens f0 → f1
      const ya = faceFrom(a.x, a.z, at.x, at.z), yb = faceFrom(b.x, b.z, at.x, at.z);
      const pa = Math.atan2(at.y - a.y, Math.hypot(at.x - a.x, at.z - a.z)), pb = Math.atan2(at.y - b.y, Math.hypot(at.x - b.x, at.z - b.z));
      camTo(t0, t1, a, b, rawK); yawTo(t0, t1, ya, yb, rawK); pitchTo(t0, t1, pa, pb, rawK); lens(t0, t1, f0, f1, rawK);
    };
    // i · low beside the table on his left: the medium over the place where he kneels, the strokes through the air
    const R0 = 12.55;
    fade(R0, R0 + 0.3, 0.985, 0);
    step(R0, () => { F.medPose('Talk_Passionately', 0.3, 0.85); });
    shot(R0, 15.45, { x: F.LX(-1.08), y: 0.9, z: -5.92 }, { x: F.LX(-0.9), y: 1.0, z: -6.05 }, medHead(1.48), 66, 56);
    sfx(12.9, 'swordswish', 0.8);
    sfx(13.5, 'swordswish', 0.7);
    sfx(14.0, 'md3chant');                             // 4.27 → 18.27
    sfx(14.3, 'taobell', 0.7);
    // ii · close, from his other side: the bell held up, the tongue whispered over the young man
    step(15.45, () => { F.medPose(F.MED_RITE, 0.4); });
    shot(15.45, 18.4, { x: F.LX(1.32), y: 1.5, z: -6.12 }, { x: F.LX(1.08), y: 1.5, z: -6.4 }, medHead(1.72), 48, 44);
    sfx(16.9, 'taobell', 0.55);
    // iii · his gods through the urn's smoke: "I didn't ask what it was."
    shot(18.4, 20.75, { x: F.LX(1.42), y: 1.34, z: -7.86 }, { x: F.LX(0.98), y: 1.42, z: -7.98 }, { x: F.LX(0.1), y: 2.02, z: -9.655 }, 58, 50);
    sfx(18.3, 'z3A3');                                 // 7.47 → 25.77 (as the incantation's last breath dies away)
    fade(20.5, 20.8, 0, 0.985);
    sfx(21.0, 'ashwater', 0.8);                        // the paper burnt and the ash stirred into the water (2.03 s)
    fade(20.9, 21.4, 0.985, 0.72); fade(21.4, 23.3, 0.72, 0.985);
    tr(20.8, 23.5, (k, t) => { const u = Math.min(t, 23.5) - 20.8; F.lid(u < 2.65, 0.82 + 0.18 * Math.sin(u * 15.0) * Math.sin(u * 5.3)); }, rawK);
    // (and back on his knees, behind his own eyes, before they open: the lens, the place, the look; the medium's eyes on him)
    camTo(24.9, 24.95, knee, knee, rawK); yawTo(24.9, 24.95, toMed, toMed, rawK); pitchTo(24.9, 24.95, 0.34, 0.34, rawK); lens(24.9, 24.95, FOV, FOV, rawK);
    step(24.95, () => { M.lookAt = null; handsRoot.visible = true; });
    // 4 · his eyes open on the cup brought to his lips: "Drink. Slowly." (held in the hands' pass, the hands below the frame)
    step(25.0, () => { api.armR.visible = false; F.cup.visible = true; F.cup.scale.setScalar(0.72); handsRoot.add(F.cup); });
    fade(25.1, 25.8, 0.985, 0);
    tr(25.0, 30.6, (k, t) => {
      const tt = Math.min(t, 30.6);
      const up = sm(cl01((tt - 25.2) / 0.9)), tip = sm(cl01((tt - 27.7) / 0.7)) * (1 - sm(cl01((tt - 29.2) / 0.6))), down = sm(cl01((tt - 29.8) / 0.8));
      /* (it rests at 20° under the middle and the tip brings it up and in toward the lips — v21.1's numbers) */
      F.cup.position.set(0.015, -0.36 + 0.24 * up - 0.34 * down + 0.04 * tip, -0.33 + 0.1 * tip);
      F.cup.rotation.set(0.12 + 0.9 * tip, 0, 0);
    }, rawK);
    pitchTo(25.0, 26.2, 0.34, 0.1, smoothK);
    sfx(26.0, 'md3A2');                                // 2.04 → 28.04
    step(26.0, () => { M.nod = 1.0; });
    sfx(28.2, 'drinkgulp', 0.8);                       // 1.58 → 29.78 (the cup at his lips)
    step(30.6, () => { F.cup.visible = false; if (F.cup.parent) F.cup.parent.remove(F.cup); api.armR.visible = true; });
    // 5 · he gets up, and the assistant calls him over to his desk: seven nights, and a talisman for over his bed
    camTo(30.0, 31.0, knee, stand, smoothK);
    pitchTo(30.0, 31.0, 0.1, 0.0, smoothK);
    step(29.9, () => { A.look = 1; A.lookAt = null; A.nod = 7.6; });
    sfx(30.0, 'as3A');                                 // 7.81 → 37.81
    const desk = { x: F.LX(2.1), z: -6.05 }, toDesk = faceFrom(desk.x, desk.z, F.ASST_AT.x, F.ASST_AT.z);
    const W = walkRoute(api, [{ x: p0.x, z: p0.z }, { x: F.LX(1.2), z: -5.55 }, desk], 31.0, 1.0, 1.0);
    turnOnto(api, 30.6, 31.3, toMed, W.headAt0);
    yawTo(W.end - 0.3, W.end + 0.4, W.head, toDesk, smoothK);
    const TK = W.end + 0.9;
    const tk = takeTal(api, F, TK, { at: F.TAL_ASST, from: desk, near: { x: desk.x + 0.12, z: desk.z - 0.03 }, yaw0: toDesk, pitch0: 0.0,
      dur: 3.4, take: () => F.talAsst(false), back: true });
    yawTo(tk.end - 0.7, tk.end, tk.yaw, toDesk, smoothK);
    pitchTo(tk.end - 0.7, tk.end, -0.12, 0.0, smoothK);
    // 6 · the nights that follow, on the black between them: the sticks in the urn, the bell, the lantern over the door
    const N0 = Math.max(tk.end + 0.25, 38.1);
    fade(N0, N0 + 0.45, 0, 1);
    sfx(N0 + 0.55, 'z3A2');                            // 15.31 → N0 + 15.86
    const LXf = F.LX, urnEye = { x: LXf(-0.85), y: 1.38, z: -0.75 }, urnAt = { x: F.URN.x, y: 0.8, z: F.URN.z };
    camTo(N0 + 0.5, N0 + 0.55, urnEye, urnEye, rawK);
    yawTo(N0 + 0.5, N0 + 0.55, faceFrom(urnEye.x, urnEye.z, urnAt.x, urnAt.z), faceFrom(urnEye.x, urnEye.z, urnAt.x, urnAt.z), rawK);
    pitchTo(N0 + 0.5, N0 + 0.55, -0.5, -0.5, rawK);
    step(N0 + 0.5, () => { handsRoot.visible = false; });
    fade(N0 + 0.6, N0 + 1.1, 1, 0);
    pitchTo(N0 + 0.6, N0 + 4.6, -0.5, -0.32, smoothK);   // up with the smoke
    sfx(N0 + 0.8, 'incenselit3', 0.7);
    // the bell in the medium's hand (another night: he stands for the rite again)
    const N1 = N0 + 4.9;
    fade(N1, N1 + 0.3, 0, 1);
    step(N1 + 0.3, () => { F.medStand(true, 0); M.look = 0; M.lookAt = null; });
    const bellEye = { x: LXf(0.95), y: 1.5, z: -5.55 }, medAt = { x: E.x, z: E.z + 0.42 };
    camTo(N1 + 0.32, N1 + 0.36, bellEye, bellEye, rawK);
    yawTo(N1 + 0.32, N1 + 0.36, faceFrom(bellEye.x, bellEye.z, medAt.x, medAt.z), faceFrom(bellEye.x, bellEye.z, medAt.x, medAt.z), rawK);
    pitchTo(N1 + 0.32, N1 + 0.36, 0.02, 0.02, rawK);
    fade(N1 + 0.4, N1 + 0.8, 1, 0);
    camTo(N1 + 0.4, N1 + 4.6, bellEye, { x: bellEye.x - 0.2, y: 1.5, z: bellEye.z - 0.25 }, smoothK);
    sfx(N1 + 1.0, 'taobell', 0.8); sfx(N1 + 2.6, 'swordswish', 0.6); sfx(N1 + 3.4, 'taobell', 0.7);
    // and arriving again under the lanterns, the door lit
    const N2 = N1 + 4.9;
    fade(N2, N2 + 0.3, 0, 1);
    const st0 = { x: LXf(-3.7), y: 1.62, z: 2.05 }, st1 = { x: LXf(-2.45), y: 1.62, z: 1.0 }, doorAt = { x: LXf(-2.3), z: -1.2 };
    camTo(N2 + 0.32, N2 + 0.36, st0, st0, rawK);
    yawTo(N2 + 0.32, N2 + 0.36, faceFrom(st0.x, st0.z, doorAt.x, doorAt.z), faceFrom(st0.x, st0.z, doorAt.x, doorAt.z), rawK);
    pitchTo(N2 + 0.32, N2 + 0.36, 0.04, 0.04, rawK);
    fade(N2 + 0.4, N2 + 0.8, 1, 0);
    camTo(N2 + 0.4, N2 + 5.6, st0, st1, smoothK);
    for (let t = N2 + 0.7; t < N2 + 5.4; t += 0.56) sfx(+t.toFixed(2), 'step', 0.7);
    // 7 · the seventh night, at his table: the medium, seated, kind — "Should be alright now. Go home. Rest well."
    const N3 = N2 + 5.8;            // (md3A3 0.44 s after z3A2's last word: N3 = N0 + 15.6)
    fade(N3, N3 + 0.35, 0, 1);
    step(N3 + 0.35, () => { F.medStand(false, 0); M.look = 1; M.lookAt = null; duck('ritual3', 0); handsRoot.visible = true; api.armR.visible = true; });
    camTo(N3 + 0.37, N3 + 0.4, stand, stand, rawK);
    yawTo(N3 + 0.37, N3 + 0.4, toMed, toMed, rawK);
    pitchTo(N3 + 0.37, N3 + 0.4, -0.12, -0.12, rawK);
    fade(N3 + 0.45, N3 + 0.95, 1, 0);
    sfx(N3 + 0.7, 'md3A3');                            // 2.59 → N3 + 3.29
    step(N3 + 0.7, () => { F.medTalk(true); M.nod = 2.4; });
    step(N3 + 3.4, () => { F.medTalk(false); });
    const W2 = wai(api, N3 + 2.0, 1.6);                // (his thanks, as the medium sends him home)
    sfx(N3 + 3.4, 'taobell', 0.45);                    // a last soft ring of the bell as he goes
    pitchTo(N3 + 2.6, N3 + 3.2, -0.12, -0.4, smoothK);
    fade(N3 + 3.6, N3 + 4.1, 0, 1);
    // 8 · out under the lanterns: his right hand starts to lift into the dance on its own, is pulled down, and starts again
    const K0 = Math.max(W2, N3 + 4.15);
    const out = { x: LXf(-3.15), y: 1.62, z: 1.45 }, east = faceFrom(out.x, out.z, LXf(7), 1.6);
    camTo(K0, K0 + 0.05, out, out, rawK);
    yawTo(K0, K0 + 0.05, east, east, rawK);
    pitchTo(K0, K0 + 0.05, -0.2, -0.2, rawK);
    step(K0, () => { duck('ritual3', 0); duck('shrineamb', 0.6); });
    fade(K0 + 0.1, K0 + 0.9, 1, 0);
    handLifts(api, K0 + 0.3, K0 + 8.6);
    sfx(K0 + 0.5, 'presencein', 0.3);
    sfx(K0 + 0.9, 'z3A4');                             // 9.09 → K0 + 9.99
    lens(K0 + 1.0, K0 + 9.4, FOV, 62, smoothK);        // (the way closing in on him while it happens again)
    // 9 · and up, to the lanterns and the night over the lorong (along the five-foot way, a little toward the road: the far
    //     lantern in the left of a phone's frame and the night opening on the right — the v21.1 photographs)
    sfx(K0 + 9.6, 'e3close3', 0.9);
    sfx(K0 + 10.4, 'z3A5');                            // 7.00 → K0 + 17.40
    yawTo(K0 + 10.0, K0 + 16.8, east, east - 0.16, smoothK);
    pitchTo(K0 + 10.0, K0 + 16.8, -0.2, 0.2, smoothK);
    lens(K0 + 10.0, K0 + 13.0, 62, FOV, smoothK);
    ending(c, api, K0 + 17.7);
  }

  /* B · "CERTAINTY AGAINST CERTAINTY" (worst) — "No. You're wrong. It's not a ghost. I would know." The medium takes
     no offence: he sets down the sword and the bell, sits, and answers him quietly — "Maybe. I can only tell you what
     I see." — and still offers him a talisman for his protection. "I don't need it." "Okay. If you change your mind,
     my door is always open." The assistant sees him out kindly. Sure of himself on the way out; on the kerb his hand
     lifts on its own, and across the road two people look over; through the door the medium has already turned to
     the next one waiting. He had thrown away the one answer he had, with nothing to put in its place. */
  function scWrong(c, s, api) {
    const { sfx, tr, step, yawTo, pitchTo, lens, faceFrom, smoothK, rawK, stage, duck, handsRoot } = api;
    const F = stage.film, M = F.shrineCast.medium, A = F.shrineCast.asst, E = F.MED_EYE, p0 = P0(s), FOV = api.CAM_FOV;
    const narrow = api.camera.aspect < 1;               // (a phone's frame is a third of a desktop's across: it needs less push)
    const toMed = faceFrom(p0.x, p0.z, E.x, E.z);
    /* (the next one is already waiting by the door — behind him while he stands at the table; he sees her as he turns
       to go, and she is who the medium and his assistant turn to when he looks back from the kerb) */
    step(0, () => { M.look = 1; M.lookAt = null; F.tal('off'); F.talAsst(false); F.nextOne(true); });
    yawTo(0, 0.8, s.yawRot, toMed, smoothK);
    pitchTo(0, 0.8, s.pitchX, 0.08, smoothK);
    sfx(0.4, 'z3B1');                                  // 4.75 → 5.15
    lens(0.6, 4.8, FOV, 63, smoothK);                  // (his certainty: the lens closing on the medium as he says it)
    // the drum stops; the medium sets down the sword and the bell and sits — considering him, not angry
    tr(4.8, 5.5, (k) => { duck('ritual3', 1 - k); }, rawK);
    step(5.1, () => { F.medSit(0.8); });
    sfx(5.25, 'stoolscrape', 0.4);
    pitchTo(5.1, 6.0, 0.08, -0.04, smoothK);           // (down with him as he sits)
    sfx(6.3, 'md3B1');                                 // 2.69 → 8.99
    step(6.3, () => { F.medTalk(true); });
    // "Whatever it is, it is strong. Take this... for your protection." — a talisman off his stack, held up, laid before him
    step(9.1, () => { F.tal('hand'); });
    sfx(9.4, 'md3B2');                                 // 3.74 → 13.14
    step(12.2, () => { F.tal('edge'); });
    step(13.2, () => { F.medTalk(false); M.nod = 0; });
    pitchTo(12.3, 12.9, -0.04, -0.32, smoothK);        // his eyes go to it on the table
    lens(12.1, 12.9, 63, FOV, smoothK);
    pitchTo(13.3, 13.8, -0.32, 0.0, smoothK);
    sfx(13.5, 'z3B3');                                 // 1.07 → 14.57
    // he turns away — "Okay. If you change your mind, my door is always open." to his back
    const BST = { x: -1.3, z: 2.15 };
    const W = walkRoute(api, outRoute(F, p0, BST), 15.0, 1.05);
    turnOnto(api, 14.3, 15.05, toMed, W.headAt0);
    pitchTo(14.3, 15.0, 0.0, -0.08, smoothK);
    sfx(14.8, 'md3B3');                                // 3.97 → 18.77
    step(14.8, () => { F.medTalk(true); M.look = 1; });
    step(18.9, () => { F.medTalk(false); });
    step(14.9, () => { handsRoot.visible = false; });
    // the assistant, from his desk, as he goes by: "Walk safe, ah."
    step(19.0, () => { A.look = 1; A.lookAt = null; A.nod = 1.6; });
    sfx(19.2, 'as3B');                                 // 1.57 → 20.77
    tr(15.0, W.end, (k) => { duck('ritual3', 0); duck('shrineamb', 1 - 0.4 * k); }, rawK);
    sfx(21.0, 'z3B2');                                 // 5.41 → 26.41
    // the kerb: across the road the kopitiam, and his hand begins to lift on its own
    const Bs = { x: F.LX(BST.x), z: BST.z }, toKopi = faceFrom(Bs.x, Bs.z, F.KOPI.x, F.KOPI.z + 0.4);
    yawTo(W.end - 0.3, W.end + 1.0, W.head, toKopi, smoothK);
    pitchTo(W.end - 0.3, W.end + 1.0, -0.08, 0.05, smoothK);
    const H0 = W.end + 0.4;
    handLifts(api, H0, H0 + 8.2);
    sfx(H0 + 0.2, 'presencein', 0.35);
    step(H0 + 1.4, () => { F.kopiLook({ x: Bs.x, y: 1.62, z: Bs.z }); });   // two at the kopitiam look over
    const TB4 = Math.max(26.7, H0 + 1.0);              // (the time named apart: the engine reads a cue's name off the call's own text, and a comma inside the time hid it)
    sfx(TB4, 'z3B4');                                  // 6.27
    lens(H0 + 1.2, H0 + 7.6, FOV, 60, smoothK);        // (the street closing in: the two across the road, looking)
    // he looks back at the lit doorway: the medium has already turned to the next one waiting, and the assistant calls them in
    const TB = Math.max(33.0, H0 + 8.0);
    const nxt = { x: F.NEXT_AT.x, y: 1.05, z: F.NEXT_AT.z };
    step(TB, () => { F.kopiLook(null); M.look = 1; M.lookAt = nxt; });
    /* (between him and her: on a phone the medium alone filled the frame and she was off its left edge — and between
       their BEARINGS, not their middle, so the push through the door below holds them both on a phone's frame) */
    const back = (faceFrom(Bs.x, Bs.z, E.x, E.z) + faceFrom(Bs.x, Bs.z, F.NEXT_AT.x, F.NEXT_AT.z)) / 2;
    yawTo(TB, TB + 1.4, toKopi, back, smoothK);
    pitchTo(TB, TB + 1.4, 0.05, -0.02, smoothK);
    lens(TB, TB + 1.4, 60, FOV, smoothK);
    step(TB + 1.4, () => { F.lookToward(A, nxt); A.nod = 2.0; });   // (to her, on the stool by the door)
    sfx(TB + 1.4, 'as3next');                          // 1.88 → TB + 3.28
    step(TB + 1.7, () => { M.nod = 1.6; });
    step(TB + 2.3, () => { F.medTalk(true); });         // (already talking with her: his reading take, seen through the door)
    step(TB + 9.5, () => { F.medTalk(false); });
    sfx(TB + 3.6, 'z3B5');                             // 8.75 → TB + 12.35
    /* (and the lens goes in through the door onto them while he says it — the help he turned down, being given to
       someone else — and comes back out as he turns away. From the kerb the two stand ~20° apart, so a phone's frame,
       a third of a desktop's across, holds them both no tighter than 57°: at 50° the medium was cut at its edge) */
    const fDoor = narrow ? 57 : 38;
    lens(TB + 3.4, TB + 11.4, FOV, fDoor, smoothK);
    // and away down the lorong under the sodium lamp
    sfx(TB + 11.9, 'e3close3', 0.9);
    const street = faceFrom(Bs.x, Bs.z, F.LX(6.4), 6.0);
    yawTo(TB + 12.0, TB + 18.2, back, street, smoothK);
    pitchTo(TB + 12.0, TB + 18.2, -0.02, 0.14, smoothK);
    lens(TB + 11.9, TB + 13.8, fDoor, FOV, smoothK);
    sfx(TB + 12.7, 'z3B6');                            // 6.11 → TB + 18.81
    ending(c, api, TB + 19.1);
  }

  /* C · "A SECOND OPINION" (good) — he thanks the medium, who gives him a talisman and an open door. Out to the kerb on
     "I needed someone else to tell me what it was"; the bus goes by; and the next morning, the amulet shop, the owner
     glad to see him — and just as kind, and just as sure: not a ghost, a Thevada. Two kind men, two certainties (the
     medium's talisman in his hand, the owner behind it); they could not both be right, and they could both be wrong.
     Asking around gave him more answers, and none of them his. */
  function scLeave(c, s, api) {
    const { sfx, tr, step, fade, camTo, yawTo, pitchTo, lens, faceFrom, smoothK, rawK, stage, duck, handsRoot } = api;
    const F = stage.film, M = F.shrineCast.medium, E = F.MED_EYE, p0 = P0(s), FOV = api.CAM_FOV;
    const toMed = faceFrom(p0.x, p0.z, E.x, E.z);
    step(0, () => { M.look = 1; M.lookAt = null; F.tal('off'); F.talAsst(false); });
    yawTo(0, 0.8, s.yawRot, toMed, smoothK);
    pitchTo(0, 0.8, s.pitchX, 0.06, smoothK);
    wai(api, 0.2, 2.4);
    pitchTo(0.9, 1.5, 0.06, -0.36, smoothK); pitchTo(1.9, 2.6, -0.36, 0.06, smoothK);
    sfx(0.6, 'z3C1');                                  // 3.87 → 4.47
    tr(1.0, 2.0, (k) => { duck('ritual3', 1 - 0.7 * k); }, rawK);
    step(1.2, () => { F.medSit(0.8); });                 // (while he bows: the sword and the bell down, and he sits)
    sfx(1.35, 'stoolscrape', 0.35);
    // "Hmm. Keep this talisman with you. If it comes again, come back and see me."
    step(4.5, () => { F.tal('hand'); M.nod = 1.2; });
    sfx(4.8, 'md3C');                                  // 5.07 → 9.87
    step(4.8, () => { F.medTalk(true); });
    lens(4.6, 8.2, FOV, 63, smoothK);                  // (in on him, kind, the talisman up in his hand)
    lens(8.3, 8.9, 63, FOV, smoothK);                  // (and wide again before he steps in to take it)
    step(8.3, () => { F.tal('edge'); });
    step(9.9, () => { F.medTalk(false); });
    const near = { x: p0.x, z: p0.z - 0.32 };
    const tk = takeTal(api, F, 9.6, { at: F.TAL_EDGE, from: p0, near, yaw0: toMed, pitch0: 0.06, dur: 3.0, take: () => F.tal('taken'), back: true });
    sfx(10.4, 'z3C2');                                 // 9.33 → 19.73 (as he looks at it: "A ghost...")
    step(10.6, () => { M.nod = 1.4; });
    // out: through the room, through the door, to the kerb
    const kerb = { x: -2.1, z: 1.95 };
    const W = walkRoute(api, outRoute(F, p0, kerb), tk.end + 0.1, 1.05);
    turnOnto(api, tk.end - 0.4, tk.end + 0.3, tk.yaw, W.headAt0);
    pitchTo(tk.end - 0.4, tk.end + 0.3, -0.12, -0.05, smoothK);
    step(tk.end + 0.2, () => { handsRoot.visible = false; });
    tr(tk.end, W.end, (k) => { duck('ritual3', 0.3 * (1 - k)); duck('shrineamb', 1 - 0.5 * k); }, rawK);
    // the bus goes by between him and the kopitiam's light — and the night with it
    const kopi = { x: F.KOPI.x, z: 17.8 };
    const toKopi = faceFrom(F.LX(kerb.x), kerb.z, kopi.x, kopi.z);
    yawTo(W.end - 0.3, W.end + 1.2, W.head, toKopi, smoothK);
    pitchTo(W.end - 0.3, W.end + 1.2, -0.05, 0.08, smoothK);
    const Tb = W.end - 0.2;
    sfx(Tb, 'buspass', 0.9);                           // 4.54 s
    tr(Tb - 0.85, Tb + 8.5, (k) => F.bus(k), rawK);      // (13.9 m/s; past the kerb's line at Tb + 2.9)
    /* the black comes UNDER the bus, as its body fills the frame: on a phone's narrow frame the bus is in it from about
       Tb + 2.8 to Tb + 3.8, and a fade that finished at Tb + 3.1 (v21.30's first cut) showed it for a split second
       through the dark */
    const TM = Tb + 3.45;
    fade(TM - 0.3, TM + 0.3, 0, 1);
    sfx(TM + 0.4, 'z3C3');                             // 2.27 → TM + 2.67
    // the next morning, the amulet shop: put back under the black, its own light and sounds, the door's bell behind him
    step(TM + 0.3, () => { F.shopMorning(); F.bus(0); handsRoot.visible = false; });
    const din = { x: 0.32, y: 1.62, z: -0.45 }, cf = { x: 2.2, y: 1.62, z: -2.28 }, O = F.cast.owner;
    const ownHead = { x: F.OWN.x, y: 1.52, z: F.OWN.z };
    const toOwn0 = faceFrom(din.x, din.z, ownHead.x, ownHead.z), toOwn = faceFrom(cf.x, cf.z, ownHead.x, ownHead.z);
    camTo(TM + 0.32, TM + 0.36, din, din, rawK);
    yawTo(TM + 0.32, TM + 0.36, toOwn0, toOwn0, rawK);
    pitchTo(TM + 0.32, TM + 0.36, -0.02, -0.02, rawK);
    sfx(TM + 2.2, 'shopbell', 0.7);
    fade(TM + 2.4, TM + 3.3, 1, 0);
    step(TM + 2.4, () => { O.look = 1; O.lookAt = null; });
    const W2 = walkRoute(api, [din, { x: 1.35, z: -1.35 }, cf], TM + 2.8, 0.95, 1.0);
    yawTo(W2.end - 0.4, W2.end + 0.5, W2.head, toOwn, smoothK);
    pitchTo(W2.end - 0.4, W2.end + 0.5, -0.02, -0.03, smoothK);
    sfx(TM + 3.1, 'ow3C1');                            // 6.35 → TM + 9.45
    step(TM + 3.1, () => { F.talk(O, 6.35); });
    sfx(TM + 9.8, 'z3C4');                             // 4.36 → TM + 14.16
    /* (v21.30, the second pass: "He said... it could be a ghost." — his eyes go down to the amulets under the counter's
       glass on "it", and come up again as the owner says "Ghost?") */
    pitchTo(TM + 11.0, TM + 11.8, -0.03, -0.42, smoothK);
    pitchTo(TM + 14.0, TM + 14.7, -0.42, -0.03, smoothK);
    sfx(TM + 14.5, 'ow3C2');                           // 14.21 → TM + 28.71
    step(TM + 14.5, () => { F.talk(O, 14.21); });
    /* the owner's reading, spoken onto the place it is about: in on him; on "Yesterday you danced for the Buddha" (4.92 s
       into the line) to the altar where it happened, held through "The whole shop saw."; back to him on "A ghost won't
       pay respect like that" (8.14); and in again on "I think something good is looking after you. Maybe a Thevada." */
    const toAltar = faceFrom(cf.x, cf.z, F.ALTAR.x, F.ALTAR.z);
    lens(TM + 14.6, TM + 19.2, FOV, 60, smoothK);
    yawTo(TM + 19.2, TM + 20.6, toOwn, toAltar, smoothK);
    pitchTo(TM + 19.2, TM + 20.6, -0.03, -0.05, smoothK);
    yawTo(TM + 22.3, TM + 23.7, toAltar, toOwn, smoothK);
    pitchTo(TM + 22.3, TM + 23.7, -0.05, -0.03, smoothK);
    lens(TM + 22.3, TM + 23.7, 60, 56, smoothK);
    lens(TM + 24.8, TM + 28.6, 56, 46, smoothK);
    /* "One said a ghost. One said a Thevada." — the medium's talisman comes out of his pocket into his hand, the owner
       behind it; "both kind... both so sure" up to the old masters on the wall behind the owner; and "They couldn't both
       be right... and they could both be wrong" turned to the altar and its Buddha, closing on it */
    const mst = { x: F.SHOP.x1 - 0.05, y: F.MSTR.y0 + F.MSTR.h / 2, z: F.MSTR.z };
    const pM = Math.atan2(mst.y - 1.62, Math.hypot(mst.x - cf.x, mst.z - cf.z));
    const T5 = TM + 29.0;
    sfx(T5, 'z3C5');                                   // 12.59 → T5 + 12.59
    step(T5 - 0.35, () => { handsRoot.visible = true; api.armR.visible = true; });
    holdUp(api, F.talHeld, T5 - 0.3, 4.5, { rise: 0.8, fall: 0.8, lift: 0.3, sway: 0.08 });
    step(T5 + 4.25, () => { handsRoot.visible = false; });
    pitchTo(T5 - 0.3, T5 + 0.6, -0.03, -0.1, smoothK);   // (the paper low in the frame, the owner over it)
    lens(T5 - 0.3, T5 + 0.6, 46, 52, smoothK);
    pitchTo(T5 + 4.2, T5 + 5.8, -0.1, pM, smoothK);
    lens(T5 + 4.2, T5 + 5.8, 52, 56, smoothK);
    yawTo(T5 + 7.4, T5 + 9.4, toOwn, toAltar, smoothK);
    pitchTo(T5 + 7.4, T5 + 9.4, pM, -0.04, smoothK);
    lens(T5 + 7.4, T5 + 9.4, 56, 60, smoothK);
    lens(T5 + 9.4, T5 + 12.4, 60, 46, smoothK);
    sfx(T5 + 12.2, 'e3close3', 0.9);
    camTo(T5 + 12.4, T5 + 18.6, cf, { x: cf.x - 0.35, y: 1.62, z: cf.z - 0.5 }, smoothK);   // a step toward the altar
    sfx(T5 + 13.0, 'z3C6');                            // 5.04 → T5 + 18.04
    ending(c, api, T5 + 18.4);
  }

  /* D · "THE HONEST ANSWER" (best) — he asks the case file's own question: why would it grow angry only when he called
     it a ghost? The medium sets the sword down, sits, and thinks: "Hmm. I saw that also." He reads it, he says, the way
     his teachers taught him, through his god, in his tradition — another master may read it another way. A talisman
     anyway ("Cannot hurt"), and his thanks. Out under the lantern he looks at his own hand — the hand that danced — a
     ghost, a Thevada, Hanuman: he could prove none of them. Up at the stars, and down the long road: if he wanted the
     truth he would have to go and seek it, learn it, and find it for himself — and he starts walking. */
  function scSeek(c, s, api) {
    const { sfx, tr, step, camTo, yawTo, pitchTo, lens, faceFrom, smoothK, rawK, stage, duck, handsRoot } = api;
    const F = stage.film, M = F.shrineCast.medium, E = F.MED_EYE, p0 = P0(s), FOV = api.CAM_FOV;
    const narrow = api.camera.aspect < 1;
    const toMed = faceFrom(p0.x, p0.z, E.x, E.z);
    step(0, () => { M.look = 1; M.lookAt = null; F.tal('off'); F.talAsst(false); });
    yawTo(0, 0.8, s.yawRot, toMed, smoothK);
    pitchTo(0, 0.8, s.pitchX, 0.06, smoothK);
    wai(api, 0.2, 2.2);
    pitchTo(0.9, 1.5, 0.06, -0.36, smoothK); pitchTo(1.8, 2.5, -0.36, 0.06, smoothK);
    sfx(0.6, 'z3D1');                                  // 10.11 → 10.71
    tr(1.0, 3.0, (k) => { duck('ritual3', 1 - 0.6 * k); }, rawK);
    lens(3.0, 10.4, FOV, 62, smoothK);                 // (in on the medium while he asks it)
    step(5.4, () => { M.nod = 1.0; });
    // the medium sets the sword down on the table, sits, and looks at him a long moment
    tr(9.8, 10.6, (k) => { duck('ritual3', 0.4 * (1 - k)); }, rawK);
    step(10.0, () => { F.medSit(0.9); });
    sfx(10.2, 'stoolscrape', 0.35);
    pitchTo(10.0, 10.9, 0.06, -0.03, smoothK);
    sfx(11.1, 'md3D');                                 // 2.17 → 13.27
    step(11.1, () => { M.nod = 2.0; });
    sfx(13.6, 'md3D2');                                // 9.64 → 23.24
    step(13.6, () => { F.medTalk(true); });
    /* "I read it the way my teachers taught me... through my god, in my tradition." — on "through my god" (2.84 s into
       the line) his eyes go up past the medium to the row on the altar behind him (five since v22.5), the lens closing
       on them, and hold there through "in my tradition"; on "Another master, the Thai side, may read it another way"
       (6.02) they come back down to the man saying it */
    const ROW = { x: F.LX(0), y: 2.05, z: -9.655 };
    const pRow = Math.atan2(ROW.y - 1.62, Math.hypot(ROW.x - p0.x, ROW.z - p0.z)), fRow = narrow ? 44 : 38;
    pitchTo(16.2, 17.6, -0.03, pRow, smoothK);
    lens(16.2, 17.6, 62, fRow, smoothK);
    pitchTo(19.4, 20.8, pRow, -0.03, smoothK);
    lens(19.4, 20.8, fRow, 58, smoothK);
    step(23.3, () => { F.tal('hand'); });
    sfx(23.6, 'md3D3');                                // 2.12 → 25.72
    lens(23.4, 24.8, 58, FOV, smoothK);                // (wide again before he steps in to the table)
    step(24.9, () => { F.tal('edge'); });
    step(25.8, () => { F.medTalk(false); M.nod = 1.2; });
    const near = { x: p0.x, z: p0.z - 0.32 };
    const tk = takeTal(api, F, 26.0, { at: F.TAL_EDGE, from: p0, near, yaw0: toMed, pitch0: -0.03, dur: 2.0, take: () => F.tal('taken'), back: true });
    sfx(26.6, 'z3thank');                              // 1.96 → 28.56
    yawTo(tk.end - 0.6, tk.end, tk.yaw, toMed, smoothK);
    pitchTo(tk.end - 0.6, tk.end, -0.12, 0.06, smoothK);
    const Wd = wai(api, tk.end + 0.1, 1.4);           // his thanks, with his hands
    sfx(tk.end + 0.6, 'windchime', 0.3);               // (the night air at the door moves the chime as he bows)
    pitchTo(tk.end + 0.6, tk.end + 1.2, 0.06, -0.3, smoothK); pitchTo(tk.end + 1.4, tk.end + 2.0, -0.3, 0.06, smoothK);
    // out, to stand under the lantern over the door: "He had given me his answer honestly..."
    const lan = { x: -2.3, z: 1.3 };
    const W = walkRoute(api, outRoute(F, p0, lan), Wd - 0.1, 1.05);
    turnOnto(api, Wd - 0.6, Wd, toMed, W.headAt0);
    pitchTo(Wd - 0.6, Wd, 0.06, -0.05, smoothK);
    tr(Wd - 0.1, W.end, (k) => { duck('ritual3', 0); duck('shrineamb', 1 - 0.5 * k); }, rawK);
    sfx(Wd + 0.3, 'z3D2');                             // 6.35
    /* (toward the kopitiam's lit bay across the road, x −15: what he holds up is seen against its warm light — straight
       across, it hung against two grey shutters and the black road; the v21.1 photographs) */
    /* (and on a desktop a little further left: straight at the kopitiam, its wide frame took the five-foot way's pillar
       beside him as a slab down its right quarter — the photographs; 0.38 rad puts the pillar past the edge and the
       kopitiam's light in the right third, where the hand is held) */
    const Ls = { x: F.LX(lan.x), z: lan.z }, outward = faceFrom(Ls.x, Ls.z, F.LX(-15), 18.0) + (narrow ? 0 : 0.38);
    yawTo(W.end - 0.3, W.end + 0.9, W.head, outward, smoothK);
    /* his own hand (v21.30, Chad on the first cut: "i don't understand why the lp tim amulet is in one of the ending
       cutscenes, the amulet has nothing to do with the trance" — it was the Luang Phu Tim held up here): the hand that
       danced, up into the lantern's light and looked at — "A ghost? A Thevada? Hanuman?" — the lanterns stirring on
       "Hanuman?" and the light flaring on it; over to its back on "I couldn't prove it was a ghost" (4.54 s into the
       line), back to its palm on "I couldn't prove it wasn't" (6.92); the fingers half closing on "...something else
       entirely" (9.08), and down */
    const T2 = Math.max(W.end + 0.3, Wd + 7.0);
    pitchTo(T2, T2 + 1.2, -0.05, 0.03, smoothK);       // level, onto the street: the kopitiam's light behind it
    sfx(T2 + 0.1, 'z3D3');                             // 11.81 → T2 + 11.91 (as the hand comes up)
    ownHand(api, T2, 11.7, {
      turn: (u) => -2.6 * (sm(cl01((u - 4.5) / 1.7)) - sm(cl01((u - 6.9) / 1.5))),
      close: (u) => sm(cl01((u - 9.2) / 1.6)),
      light: (u) => (0.42 + 0.5 * sm(cl01((u - 2.9) / 0.35)) * (1 - sm(cl01((u - 3.5) / 1.2)))) * (0.92 + 0.08 * Math.sin(u * 7.3)),
    });
    tr(T2 + 2.9, T2 + 5.0, (k, t) => { const u = Math.min(t, T2 + 5.0) - T2; F.gust(0.45 * sm(cl01((u - 2.9) / 0.4)) * (1 - sm(cl01((u - 3.6) / 1.4)))); }, rawK);
    sfx(T2 + 3.0, 'windchime', 0.22);
    // to the kerb, and up at the stars: "What I realised that night was simple..."
    const kerb = { x: F.LX(-2.0), y: 1.62, z: 2.12 };
    camTo(T2 + 11.2, T2 + 12.6, { x: Ls.x, y: 1.62, z: Ls.z }, kerb, smoothK);
    sfx(T2 + 11.4, 'step', 0.8); sfx(T2 + 12.0, 'step', 0.8);
    /* (the shrine's OWN stars, brightened over the line; the engine's dome is past the far plane from here — v21.1) */
    pitchTo(T2 + 11.4, T2 + 14.0, 0.03, 0.82, smoothK);
    tr(T2 + 12.0, T2 + 17.0, (k) => F.stars(k), smoothK);
    sfx(T2 + 13.4, 'z3D4');                            // 13.64 → T2 + 27.04
    /* and on "I couldn't just accept the first explanation I was handed" (2.96 s into the line) his eyes come down from
       the stars and along the lorong, the lamps going away down it — the road he would have to walk — and on "I had to
       go and seek it" (8.90) he steps off the kerb and walks it, on along the road's edge past the parked motorbike,
       under the closing words, into the black (held on the stars, the phone's photographs were one still picture for
       twenty-six seconds). The walk is timed to end as the black closes; its first heading is the one the look comes
       down onto, so the walk takes over without a turn. */
    const T3 = T2 + 22.0, TE = T2 + 41.2;
    /* (out round the motorbike parked at the kerb, 1.35 m off its bars — at 0.75 m a desktop's frame walked straight at
       its handlebars and mirrors, the photographs — and the eyes 9 m ahead along the way: down the lorong as he steps
       off, not across it) */
    const route = [{ x: kerb.x, z: kerb.z }, { x: F.LX(-3.4), z: 4.3 }, { x: F.LX(-5.6), z: 5.1 }, { x: F.LX(-16.6), z: 5.1 }];
    const segs = route.slice(1).map((q, i) => Math.hypot(q.x - route[i].x, q.z - route[i].z)), Lr = segs.reduce((a, b) => a + b, 0);
    const along = (d) => { for (let i = 0; i < segs.length; i++) { if (d <= segs[i] || i === segs.length - 1) { const f = Math.min(1, d / segs[i]); return { x: route[i].x + (route[i + 1].x - route[i].x) * f, z: route[i].z + (route[i + 1].z - route[i].z) * f }; } d -= segs[i]; } };
    const LOOK = 9, a0 = along(LOOK), road = faceFrom(kerb.x, kerb.z, a0.x, a0.z);
    yawTo(T2 + 16.8, T2 + 19.6, outward, road, smoothK);
    pitchTo(T2 + 16.8, T2 + 19.6, 0.82, 0.03, smoothK);
    walkRoute(api, route, T3, Lr / (TE - T3 - 0.55), LOOK);
    sfx(T2 + 26.4, 'e3close3', 0.9);
    sfx(T2 + 27.6, 'z3close');                         // 8.44 → T2 + 36.04
    ending(c, api, T2 + 36.4);
  }

