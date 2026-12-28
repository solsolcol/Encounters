  /* ====================================================================== */
  /* THE PROLOGUE (v6.4) — the opening film                                  */
  /* ====================================================================== */
  /* He looks down at the world, and the world has never once looked back.
     Until it does. Three things picked up, in three pockets of light forty
     metres off the deck — a leaf on a verge in the afternoon, a bear on a
     stairwell landing under a green tube, a folded note by a drain in
     sodium light — with the lens at the level of the things and his face
     kept out of frame; then the deck at night, the close-up the film has
     withheld, one hell note passing his eyes in slow motion, his head
     turning to follow it, and the lens climbing after it to the moon.
     docs/V6.4-PROLOGUE.md is the beat sheet and the shot list.

     The boy is POSED BY TIME (stage.boyPose) from every track, so a seek
     lands on the right frame and a skip leaves no take running. Camera
     moves are `shot`s: the lens glides A -> B while it looks at P -> Q. */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, faceFrom, rawK, smoothK, duck, music, stage,
            camera, yaw, pitch, ghostOpacity, handsRoot, armR, THREE, lens, CAM_FOV } = api;
    const MEMX = stage.MEM.x, MEMZ = stage.MEM.z, PZ = stage.POCKET_Z;
    const at = (p, x, y, z) => ({ x: MEMX + x, y, z: MEMZ + PZ[p] + z });   // pocket-local -> world
    const lerp3 = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k });
    const aimAt = (cx, cy, cz, tx, ty, tz) => {
      yaw.position.set(cx, cy, cz);
      yaw.rotation.y = faceFrom(cx, cz, tx, tz);
      pitch.rotation.x = Math.atan2(ty - cy, Math.hypot(tx - cx, tz - cz));
    };
    const shot = (t0, t1, A, B, P, Q, ease) => tr(t0, t1, k => {
      const C = lerp3(A, B, k), T = lerp3(P, Q, k);
      aimAt(C.x, C.y, C.z, T.x, T.y, T.z);
    }, ease);
    const roll = (t0, t1, a, b) => tr(t0, t1, k => { camera.rotation.z = a + (b - a) * k; });
    /* a TAKE parked at the frame cine time asks for; it holds its last
       frame after t1 (the track holds), and a later take wins */
    const take = (t0, t1, name, rate = 1, off = 0, loopDur = 0) => tr(t0, t1, (k, t) => {
      let tt = off + (Math.min(t, t1) - t0) * rate;
      if (loopDur) tt = ((tt % loopDur) + loopDur) % loopDur;
      stage.boyPose(name, tt);
    }, rawK);
    const blend = (t0, t1, a, ta, b, tb) => tr(t0, t1, k => stage.boyPose(a, ta, b, tb, k));
    /* a GLIDE goes inert once it has delivered k = 1 (chapter 5's yawTr):
       a track holds after its end, and a held glide would win over every
       later step that moves him — he would stand in the verge for the
       whole film (v5.07's law, met again here) */
    const glide = (t0, t1, A, B, ease) => { let done = false; tr(t0, t1, k => {
      if (done) return;
      stage.boy.position.set(A.x + (B.x - A.x) * k, (A.y || 0) + ((B.y || 0) - (A.y || 0)) * k, A.z + (B.z - A.z) * k);
      if (k >= 1) done = true;
    }, ease); };
    // a shot that keeps its aim on his right HAND (plus an offset), wherever the take puts it
    const _hw = new THREE.Vector3();
    const shotHand = (t0, t1, A, B, off, ease) => tr(t0, t1, k => {
      const C = lerp3(A, B, k), h = stage.boyHand();
      if (h) { h.getWorldPosition(_hw); aimAt(C.x, C.y, C.z, _hw.x + off.x, _hw.y + off.y, _hw.z + off.z); }
    }, ease);
    const setLights = (p, k) => { for (const [L, on] of stage.memLights[p]) L.intensity = on * k; };
    /* v6.6: his HEAD on the thing (Chad: "his head should look at the leaf") —
       a look at a point, or at his own right hand once the thing is in it,
       ramped in; cleared at every cut */
    const _lk = new THREE.Vector3();
    /* v6.9: `o` is a ramp in seconds (the old form) or { ramp, w0, w1, cone,
       ease }: the weight goes from w0 (the clip's own head) to w1 over ramp
       seconds on a smoothstep — a look that starts with the head already
       on the thing, and holds it there while the body bends, is the locked
       neck Chad saw — and `cone` is the neck's range for this look (rad) */
    const lookAt = (t0, t1, get, o = 0.6) => {
      const op = typeof o === 'number' ? { ramp: o } : o;
      const ramp = op.ramp === undefined ? 0.6 : op.ramp, w0 = op.w0 || 0, w1 = op.w1 === undefined ? 1 : op.w1;
      /* the cone may RAMP too (cone0 -> cone1 over the same seconds): a hand
         look that follows a cone-limited approach would otherwise let the
         neck go from 46° to 100° in one frame at the grab (measured) —
         widened over the lift instead, the head is never seen to snap */
      const cone1 = op.cone1 !== undefined ? op.cone1 : (op.cone === undefined ? Infinity : op.cone);
      const cone0 = op.cone0 !== undefined ? op.cone0 : cone1, ease = op.ease || smoothK;
      const c1 = isFinite(cone1) ? cone1 : Math.PI;
      return tr(t0, t1, (k, t) => {
        /* a track HOLDS after its end (the engine's rule), and two held looks
           would fight every frame in registration order — measured: at the pass
           he looked at his own hand, at the bear he looked at the floor. A look
           therefore writes only while it runs; the last one written stands
           until the next, or until a cut's lookOff() */
        if (t > t1) return;
        const T = get(); if (!T) return;
        _lk.set(T.x, T.y, T.z); stage.boyLook.target = _lk;
        const u = ramp > 0 ? Math.min(1, Math.max(0, (t - t0) / ramp)) : 1;
        const e = ease(u);
        stage.boyLook.w = w0 + (w1 - w0) * e;
        stage.boyLook.cone = u >= 1 ? cone1 : cone0 + (c1 - cone0) * e;
      }, rawK);
    };
    const handPt = () => { const h = stage.boyHand(); if (!h) return null; h.getWorldPosition(_hw); return { x: _hw.x, y: _hw.y + 0.03, z: _hw.z }; };
    const lookOff = () => { stage.boyLook.target = null; stage.boyLook.w = 0; stage.boyLook.x = stage.boyLook.y = 0; stage.boyLook.cone = Infinity; };
    /* v6.11: the wrist turns over — k from k0 to k1 on a smoothstep.
       v6.12: it STOPS WRITING at t1 (Chad: "why does the palm and arm angle
       subsequently affected the next few scenes ... it stays fixed that way
       for subsequent scenes"). cineSeek applies EVERY track whose t0 has
       passed on EVERY frame, clamped to k = 1 — so this track was re-setting
       k = 1 for the rest of the film, one frame after `palmOff()` zeroed it
       at pocket two, and the turned wrist rode through the bear, the five and
       the present. The same law as v5.07's held glide. So the track takes an
       explicit HOLD time: it ramps to t1, holds k1 to `hold`, and writes
       nothing after — a plain `if (t > t1) return` was tried first and was
       worse, because a SEEK past the window then never runs the ramp at all
       and the wrist stays untouched (measured: k = 0 at 11.4). */
    const palmUp = (t0, t1, hold, k0 = 0, k1 = 1) => tr(t0, hold, (k, t) => {
      if (t > hold) return;                       // past the hold, the value is nobody's business — palmOff() owns it
      const u = t <= t0 ? 0 : Math.min(1, (t - t0) / Math.max(1e-6, t1 - t0));
      stage.boyPalm.k = k0 + (k1 - k0) * smoothK(u);
    }, rawK);
    const palmOff = () => { stage.boyPalm.k = 0; };
    /* v6.6: a shot that looks INTO HIS PALM — the lens sits along the palm's
       normal (the bone's +z: a render along -z showed the knuckles), a little
       above it, aimed a few centimetres down the fingers, wherever the take
       has put the hand. What lies on the palm is face-on by construction. */
    const _hp = new THREE.Vector3(), _hn = new THREE.Vector3(), _hf = new THREE.Vector3();
    /* and a shot from BEYOND THE FINGERTIPS, a little below them, for a thing
       that hangs from a pinch: the lens out along the fingers, looking back
       at the hand, so what hangs is between the lens and his face */
    const shotFingers = (t0, t1, e0, e1, drop0, drop1, aimDrop, ease) => tr(t0, t1, k => {
      const h = stage.boyHand(); if (!h) return;
      h.getWorldPosition(_hp);
      _hf.set(0, 1, 0).transformDirection(h.matrixWorld);
      const e = e0 + (e1 - e0) * k, drop = drop0 + (drop1 - drop0) * k;
      aimAt(_hp.x + _hf.x * e, _hp.y + _hf.y * e - drop, _hp.z + _hf.z * e, _hp.x, _hp.y - aimDrop, _hp.z);
    }, ease);
    /* v6.10: `aim` is how far down the fingers the shot is centred — 0.05 is
       the five's (its centre), the leaf's centre lies at 0.085, and on a
       phone's centre crop three centimetres is the difference between the
       blade in frame and the blade cut by the right edge */
    const shotPalm = (t0, t1, d0, d1, e0, e1, lift0, lift1, ease, aim = 0.05) => tr(t0, t1, k => {
      const h = stage.boyHand(); if (!h) return;
      h.getWorldPosition(_hp);
      _hn.set(0, 0, 1).transformDirection(h.matrixWorld);
      _hf.set(0, 1, 0).transformDirection(h.matrixWorld);
      const d = d0 + (d1 - d0) * k, e = e0 + (e1 - e0) * k, lift = lift0 + (lift1 - lift0) * k;   // out from the palm, past the fingertips, up
      const tx = _hp.x + _hf.x * aim, ty = _hp.y + _hf.y * aim, tz = _hp.z + _hf.z * aim;
      aimAt(tx + _hn.x * d + _hf.x * e, ty + _hn.y * d + _hf.y * e + lift, tz + _hn.z * d + _hf.z * e, tx, ty, tz);
    }, ease);
    /* where he must STAND for a take's hand to land on a thing: the hand's
       offset in his own frame (measured on the takes, scaled to him), turned
       by his facing and taken away from the thing's position */
    const standFor = (T, ry, ox, oz) => ({
      x: T.x - (ox * Math.cos(ry) + oz * Math.sin(ry)), y: T.y > 0.1 ? 0.12 : 0,
      z: T.z - (-ox * Math.sin(ry) + oz * Math.cos(ry)) });
    const LEAF = at(0, 0, 0.014, 0), BEAR = at(1, 0.3, 0.02, -1.0), NOTE5 = at(2, 0.62, 0.135, 0.02);
    // pocket one: he faces -z with the leaf ahead; three metres of walk-in
    const RY1 = Math.PI, S1 = standFor(LEAF, RY1, -0.15, 0.33); S1.y = 0.02;   // v6.6: on the lawn's top
    const W1 = { x: S1.x, y: 0.02, z: S1.z + 3.2 };
    // pocket two: from the top step, then from the step's foot to the bear
    const TOP2 = at(1, 2.75, 0.51, -2.2), FOOT2 = at(1, 1.75, 0.02, -1.55);   // v6.6: the third step of the rebuilt flight; the floor's top
    const RY2a = Math.atan2(BEAR.x - TOP2.x, BEAR.z - TOP2.z);
    const RY2 = Math.atan2(BEAR.x - FOOT2.x, BEAR.z - FOOT2.z), S2 = standFor(BEAR, RY2, -0.15, 0.33); S2.y = 0.02;
    // pocket three: along the pavement toward +x; the walkpick take walks itself
    const RY3 = Math.PI / 2, S3 = standFor(NOTE5, RY3, 0.58, 1.16);
    const G3 = { x: S3.x + 0.15, y: 0.12, z: S3.z - 0.22 }, W3 = { x: G3.x - 1.9, y: 0.12, z: G3.z };
    const SP = { x: 0, y: 0, z: 17 };

    // ---- 0–4.4 BLACK. The day is heard before it is seen.
    step(0, () => {
      ghostOpacity(0); armR.visible = false; handsRoot.visible = false;
      stage.memRoot.visible = true; stage.proRoot.visible = true;
      stage.flyNote.visible = false;
      stage.boy.position.set(W1.x, W1.y, W1.z); stage.boy.rotation.y = RY1;
      duck('amb', 0.10); duck('fire', 0.10);
      music(0, 0.4);                 // v6.6: the title's music is not this film's (Chad)
    });
    // v6.6: the sea, the cicadas under it, and the memory's own theme
    sfx(0.4, 'ecpamb', 0.8); sfx(0.4, 'memday', 0.3);
    /* v6.14: at its full row level. A cue's number MULTIPLIES the sound's own
       row in STING_SAMPLE, so v6.13's 0.85 was 0.55 x 0.85 = 0.47 — under half
       what the theme is nominally worth, which is why raising the cue alone
       barely moved it (Chad: "Opening theme is still too soft"). The row is
       0.95 now and the cue is 1: +6.2 dB on v6.13, +10 dB on v6.12. Measured
       against the other two beds, the peaks sum to 0.88 of full scale, so
       nothing clips, and the theme sits ~15 dB over the sea. */
    sfx(0.7, 'memtheme', 1.0);
    sfx(0.6, 'vpro1');

    // ---- 4.4–14.0 POCKET ONE · THE LEAF
    fade(4.4, 6.2, 1, 0);
    tr(4.4, 6.2, k => setLights(0, k), rawK);
    // 1a: a macro at the leaf, at ground level; his shoes arrive from behind it
    shot(4.4, 8.2, at(0, -0.06, 0.30, -0.40), at(0, -0.03, 0.27, -0.34),
                   LEAF, { x: LEAF.x - 0.06, y: 0.02, z: LEAF.z + 0.16 }, smoothK);
    take(4.4, 8.0, 'walk', 1.0, 0.2, 1.08);
    glide(4.6, 8.0, W1, S1, rawK);
    for (const st of [4.9, 5.5, 6.1, 6.7, 7.3]) sfx(st, 'step', 0.5);
    sfx(6.6, 'vpro2');
    // he stops, and bends
    blend(8.0, 8.4, 'walk', 0.2, 'pick', 0.0);
    take(8.4, 15.0, 'pick', 1.0, 0.0);                 // the grab at 8.4 + 1.45; the hand up from ~11.3
    /* v6.13: THE CUT IS THE TOUCH (Chad: "cut the scene shot right there.
       Do not show him bending back up with the leaf. It should cut the
       moment his hands touches the leaf").
       v6.14: and it DIPS THROUGH BLACK rather than slamming (Chad: "the
       immediate cut to the palm is rather abrupt, why not do a fade").
       The wide holds his hand on the leaf while the light goes out over
       0.17 s; the change happens in the dark at 10.02 — the leaf leaves the
       lawn and lies flat in his palm, the take parks on its held frame, the
       wrist is already turned, the lens is the macro's — and the palm comes
       up out of the black over 0.44 s onto the macro's own eased push-in.
       `leafpick` fires on the touch, under the dip, so the ear hears the
       pick-up while the eye is between shots. */
    fade(9.85, 10.02, 0, 1);
    step(10.02, () => { stage.leafGround.visible = false; stage.leafShow('palm'); });
    fade(10.02, 10.46, 1, 0);
    /* v6.13: v6.11's hanging-leaf track is GONE with the shot it was written
       for — it kept the pinched leaf's blade on world-down and its face to
       the lens through the lift, and the film no longer shows the lift. The
       pinch prop itself stays in the stage (`leafShow('pinch')`), unshown. */
    sfx(9.85, 'leafpick', 0.7);
    sfx(10.8, 'vpick1');                                // v6.6: "Ooh! Nice." — after vpro2 ends at 10.65
    /* v6.9: from the walk's own level head, his eyes go down to the leaf
       over 1.8 s (w = 1 at 9.2) inside a 46° neck; the bend brings the
       rest. Measured before: the head pinned at -71.6° from 8.2 while the
       body bent under it from -10° to -72° (Chad: "neck bent and fixed in
       a static awkward position as his body moves"). The hand look starts
       at full weight on the same point the leaf look ended on — the hand IS
       at the leaf at the grab — so nothing jumps. */
    lookAt(7.4, 9.85, () => LEAF, { ramp: 1.8, cone: 0.8 });
    lookAt(9.85, 13.2, handPt, { ramp: 1.4, w0: 1, cone0: 0.8, cone1: 1.4 });   // the neck widens 46° -> 80° as the hand comes up; the held-up pose (62-66° off rest) is v6.8's
    // 1b: low three-quarter from behind the leaf, looking up, through the bend — and OUT on the touch (v6.13), the last of it under v6.14's dip
    shotHand(8.2, 9.85, at(0, 0.78, 0.40, -1.0), at(0, 0.56, 0.34, -0.72), { x: 0, y: 0.04, z: 0 }, smoothK);
    /* 1c: THE LEAF IN HIS PALM — the five's own shot (Chad: "the leaf
       resting on his palm ... the camera shows the leaf directly resting
       flat facing up in his palm ... just close up of the palm"). The pick
       take carries its object palm-DOWN from the lift to the pocket
       (measured, dbg-palm: the palm's +z 0.47 up as the hand closes on the
       leaf, 0 by 10.3, -0.5 to -0.6 through the whole held pose), and v6.10
       answered that by borrowing the walk-pick take's parked frame under
       the cut — a hand low by his slipper. v6.11 (Chad: "why cant you make
       the palm facing up naturally"): his WRIST TURNS OVER as the hand
       comes up — `palmUp`, the supination above, on a smoothstep across the
       lift — so the held pose is the pick take's own, at chest height, with
       the palm up. The pinch carries the leaf through the lift; at the cut
       the flat copy takes over, and the lens comes in along the palm's
       normal from 0.30 to 0.22 m, centred on the leaf (8.5 cm down the
       fingers; the five's 5 cm and 0.20 m put the blade's edge on the phone
       crop's right edge). The take is parked on its held frame from 12.8
       so the hand never drops toward the pocket under the macro. */
    palmUp(10.01, 10.02, 14.0);            // already turned when the black lifts (10 ms, in the dark), held through the macro, released before pocket two
    /* THE POSE DOES NOT MOVE UNDER THE MACRO (Chad: "why is the camera
       shaking at the palm shot. Steady it for that shot"). The shake was
       the take still RUNNING: the camera is computed from the hand bone
       every frame, and until v6.12 the pick take ran to 12.8 under the
       shot, so the hand's own motion — and the per-frame grounding that
       follows the feet — went straight into the lens. Parked from the cut,
       the hand is still and the only movement left is the push-in. */
    take(10.02, 14.0, 'pick', 0, 4.4);
    /* v6.12: THE PALM ONLY (Chad: "stop showing his whole arm and body, and
       instead its just a really close close up of his palm only. I said that
       before"). 0.30 -> 0.22 m held the forearm, the shirt and the lawn in
       frame. v6.12 takes it as a MACRO instead of a shove: the lens
       narrows to 50° -> 44° and the camera sits 0.26 -> 0.22 m out, which
       fills a phone's centre crop with the palm edge to edge and leaves the
       forearm out of a desktop frame. Pushing the world's own 72° lens in
       far enough to do that put the leaf through the 8 cm near plane and
       SLICED IT AWAY over the shot (measured: the nearest leaf vertex 0.089
       at 11.6 s, 0.067 by 13.6 — the blade shrank to a sliver and vanished).
       The lens is along the palm's normal, which since v6.12 points at his
       face, so the macro is very nearly his own view of his hand. */
    lens(10.02, 14.0, 50, 44, smoothK);
    /* and GIVEN BACK at the cut to black — a track holds its end value for
       the rest of the film, so without this the whole of pockets two, three
       and four played on a 44° lens (caught by rendering 15.5, 19.0 and 31.0
       against the frames from before this work: the same sets, tighter).
       The same trap as the wrist's own hold, one shot later. */
    lens(14.0, 14.0, CAM_FOV, CAM_FOV);
    shotPalm(10.02, 14.0, 0.26, 0.22, 0.0, 0.0, 0.01, 0.01, smoothK, 0.085);

    // ---- 14.0–25.2 POCKET TWO · THE TOY
    sfx(13.4, 'stairamb', 0.8);                        // v6.6: the tube's hum, the well's echo
    sfx(13.6, 'memwash', 0.6);
    /* v6.8 had black by 13.7 — the pick take dropped the hand toward the
       pocket from ~13.5 and the fingertip shot, which tracked it, slid up
       under his shirt. v6.10: the hand is PARKED under the palm macro and
       never drops, so the fade goes back to 14.0 and the leaf gets the
       extra half-second. */
    fade(13.4, 14.0, 0, 1);
    tr(13.4, 14.0, k => setLights(0, 1 - k), rawK);
    step(14.2, () => {
      lookOff(); palmOff();
      stage.leafHand.visible = false;
      stage.boy.position.set(TOP2.x, TOP2.y, TOP2.z); stage.boy.rotation.y = RY2a;
    });
    tr(14.2, 15.0, k => setLights(1, k), rawK);
    fade(14.4, 15.2, 1, 0);
    take(14.2, 19.0, 'alert', 1.0, 0.4);                // is anyone watching
    sfx(15.4, 'vpro3');
    /* v6.9: the alert take's own look-around plays out (its head is back
       to centre by 17.7); the look at the bear ramps over 1.3 s from 17.3
       (w = 1 at 18.6), inside a 46° neck — the bear sits 33° below him */
    lookAt(17.3, 19.0, () => BEAR, { ramp: 1.3, cone: 0.8 });
    // 2a: low, the bear large in the foreground, him small on the steps behind it
    shot(14.2, 19.0, at(1, -1.05, 0.22, -0.10), at(1, -0.85, 0.26, -0.22),
                     at(1, 0.9, 0.42, -1.45), at(1, 1.0, 0.48, -1.5), smoothK);
    roll(14.2, 19.0, 0.035, 0.035);
    // 2b: from ABOVE — he crosses to it, crouches, lifts it; the lens cranes down to his shoulder
    step(19.0, () => { stage.boy.position.set(FOOT2.x, FOOT2.y, FOOT2.z); stage.boy.rotation.y = RY2; });
    roll(19.0, 19.05, 0.035, 0);
    take(19.0, 20.2, 'walk', 1.0, 0.3, 1.08);
    glide(19.0, 20.2, FOOT2, S2, rawK);
    sfx(19.3, 'step', 0.4); sfx(19.85, 'step', 0.4);
    blend(20.2, 20.5, 'walk', 0.5, 'pick', 0.0);
    take(20.5, 25.2, 'pick', 1.0, 0.0);                 // the grab at 21.95; held up from ~23.4
    step(21.95, () => { stage.bearGround.visible = false; stage.bearHand.visible = true; });
    sfx(21.9, 'toypick', 0.7);
    sfx(22.1, 'vpick2');                                // v6.6: "Oh! Hello there."
    /* v6.9: after the cut he walks to it looking down at it — three
       quarters of a look, growing to a whole one by 20.6 as he bends — and
       the 46° neck keeps the head on the body during the walk; the head is
       never pinned at -72° while he still stands (measured: it was, from
       20.1, with the neck 76° off its rest). The hand look, full weight
       from the grab, is v6.8's exactly. */
    lookAt(19.0, 21.95, () => BEAR, { ramp: 1.6, w0: 0.75, cone: 0.8 });
    lookAt(21.95, 24.8, handPt, { ramp: 1.5, w0: 1, cone0: 0.8, cone1: 1.4 });   // as the leaf's: widened over the lift, v6.8's pose once the bear is up
    shot(19.0, 25.2, at(1, 0.9, 3.4, -0.5), at(1, -0.55, 1.35, 0.25),
                     at(1, 0.7, 0.0, -1.0), at(1, 0.55, 0.85, -0.85), smoothK);

    // ---- 25.2–36.2 POCKET THREE · THE MONEY
    sfx(24.4, 'playamb', 0.8); sfx(24.4, 'memday', 0.3);   // v6.6: children far off, cicadas
    sfx(24.8, 'memwash', 0.6);
    fade(24.8, 25.4, 0, 1);
    tr(24.8, 25.4, k => setLights(1, 1 - k), rawK);
    step(25.4, () => {
      lookOff();
      stage.bearHand.visible = false;
      stage.boy.position.set(W3.x, 0.12, W3.z); stage.boy.rotation.y = RY3;
    });
    tr(25.4, 26.2, k => setLights(2, k), rawK);
    fade(25.6, 26.4, 1, 0);
    take(25.4, 27.4, 'walk', 1.0, 0.5, 1.08);
    glide(25.4, 27.4, W3, G3, rawK);
    for (const st of [25.6, 26.15, 26.7, 27.25]) sfx(st, 'step', 0.45);
    sfx(26.8, 'vpro4');
    /* the walk-pick-pocket take carries its own travel and starts with the
       hips off its origin, so the glide lands where its first frame stands
       and the group jumps back to the stand spot under it */
    step(27.4, () => { stage.boy.position.set(S3.x, 0.12, S3.z); });
    blend(27.4, 27.7, 'walk', 0.5, 'walkpick', 0.0);
    take(27.7, 33.55, 'walkpick', 1.0, 0.0);            // the stoop at 27.7 + 5.75
    take(33.55, 38.4, 'walkpick', 0, 5.85);              // v6.6: PARKED a beat after the grab, the palm still up (measured: +z = (0.65, 0.71, -0.29)) — the note stays in his palm, not his pocket
    /* v6.9: the walk-pick take already carries its head down (-60°) on
       the approach; the look brings its yaw round to the note over 2.0 s
       from 30.6 (w = 1 at 32.6) inside the 46° neck, and the stoop from
       ~32.5 lands the eyes on it. Measured before: the head pinned at
       -71.6° from 32.5 with the neck 61° to 105° off its rest through the
       stoop. The hand look is v6.8's exactly. */
    lookAt(30.6, 33.45, () => NOTE5, { ramp: 2.0, cone: 0.8 });
    lookAt(33.45, 38.4, handPt, { ramp: 1.0, w0: 1, cone0: 0.8, cone1: 2.0 });   // the palm macro from 33.7 never shows the head; the cone is out of the way by 34.45
    // 3a: a TRACKING shot along the kerb that finds the note; his feet arrive
    shot(25.6, 31.5, at(2, -3.0, 0.34, -1.55), at(2, 0.25, 0.30, -1.25),
                     at(2, -1.6, 0.16, -0.10), NOTE5, smoothK);
    // 3b: from behind at hip height — the stoop, the pocket
    shot(31.5, 33.7, at(2, -1.7, 0.78, 0.95), at(2, -1.3, 0.72, 0.85),
                     at(2, 0.2, 0.45, 0.15), at(2, 0.5, 0.55, 0.20), smoothK);
    step(33.45, () => { stage.noteGround.visible = false; stage.noteHand.visible = true; });
    sfx(33.5, 'take', 0.55);
    sfx(33.8, 'vpick3');                                // v6.6: "Wah! Five dollars!"
    // 3c (v6.6): THE NOTE IN HIS PALM — a macro into the open hand, the five flat and face-up, a slow push-in
    shotPalm(33.7, 38.4, 0.30, 0.20, 0.0, 0.0, 0.02, 0.02, smoothK);

    // ---- 39.2–42.6 BLACK, held. The night comes up under the last line.
    sfx(38.4, 'memwash', 0.6);
    fade(38.4, 39.2, 0, 1);
    tr(38.4, 39.2, k => setLights(2, 1 - k), rawK);
    tr(38.6, 42.6, k => { duck('amb', 0.10 + 0.90 * k); duck('fire', 0.10 + 0.90 * k); }, rawK);
    step(39.2, () => {
      lookOff();
      stage.memRoot.visible = false; stage.noteHand.visible = false;
      stage.boy.position.set(SP.x, 0, SP.z); stage.boy.rotation.y = Math.PI;
    });
    sfx(39.4, 'dread', 0.35);
    sfx(39.6, 'vpro5');
    step(38.6, () => music(1, 4.0));                    // v6.6: the title's music returns under "this time was different"

    // ---- 42.6–48.0 THE PRESENT · the wide: the block at night, him from behind
    fade(42.6, 44.2, 1, 0);
    shot(42.6, 48.0, { x: 1.9, y: 1.55, z: 21.6 }, { x: 0.75, y: 1.42, z: 18.7 },
                     { x: 0, y: 1.2, z: 12 }, { x: 0, y: 1.25, z: 15.5 }, smoothK);
    take(42.6, 48.0, 'look', 0.35, 2.4);

    // ---- 48.0–56.0 THE FACE · the world slows; the note comes to him
    tr(48.0, 49.2, k => { stage.slowMo = 1 - 0.88 * k; stage.noteStorm = 1 - 0.90 * k; }, smoothK);
    tr(48.0, 49.5, k => { duck('amb', 1 - 0.65 * k); duck('fire', 1 - 0.65 * k); }, rawK);
    tr(48.0, 50.0, k => { stage.faceFill.intensity = 2.4 * k; }, rawK);
    take(48.0, 62.0, 'look', 0.12, 4.3);
    sfx(48.0, 'noteslow', 0.8);
    step(48.0, () => { stage.flyNote.visible = true; });
    /* the note's path: keyframes in world space, a Catmull-Rom through them
       by TIME, and a flutter riding on top — in from frame left and low,
       nearest his eyes at 51.3, past his right shoulder, then up */
    /* v6.6: the keys hold the paper at EYE LEVEL through the pass (1.22-1.36
       against a face at 1.29) — it rose to 1.70 before, and his chin with it */
    const KEYS = [[48.0, -1.6, 1.00, 15.0], [50.0, -0.75, 1.22, 15.95], [51.3, -0.22, 1.30, 16.36],
                  [52.6, 0.30, 1.31, 16.58], [54.0, 0.75, 1.36, 16.55], [55.5, 1.00, 1.90, 16.2],
                  [57.0, 0.70, 4.4, 14.6], [58.5, -2.4, 7.9, 10.4], [60.0, -8.4, 12.0, 5.4], [62.0, -12.5, 16.5, 0.5]];
    const flyAt = (t) => {
      const K = KEYS, n = K.length;
      if (t <= K[0][0]) return { x: K[0][1], y: K[0][2], z: K[0][3] };
      if (t >= K[n - 1][0]) return { x: K[n - 1][1], y: K[n - 1][2], z: K[n - 1][3] };
      let i = 0; while (K[i + 1][0] < t) i++;
      const P0 = K[Math.max(0, i - 1)], P1 = K[i], P2 = K[i + 1], P3 = K[Math.min(n - 1, i + 2)];
      const h = P2[0] - P1[0], u = (t - P1[0]) / h, u2 = u * u, u3 = u2 * u;
      const out = { x: 0, y: 0, z: 0 };
      for (const [ax, j] of [['x', 1], ['y', 2], ['z', 3]]) {
        const m1 = (P2[j] - P0[j]) / (P2[0] - P0[0]) * h, m2 = (P3[j] - P1[j]) / (P3[0] - P1[0]) * h;
        out[ax] = (2 * u3 - 3 * u2 + 1) * P1[j] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * P2[j] + (u3 - u2) * m2;
      }
      const s2 = t - K[0][0], e = Math.min(1, s2 / 8);
      out.x += Math.sin(s2 * 6.1) * 0.03 * (1 - 0.6 * e);
      out.y += Math.sin(s2 * 9.7) * 0.02;
      return out;
    };
    const noteTarget = new THREE.Vector3();
    tr(48.0, 62.0, (k, t) => {
      const f = flyAt(t), s2 = t - 48.0;
      stage.flyNote.position.set(f.x, f.y, f.z);
      stage.flyNote.rotation.set(-Math.PI / 2 + Math.sin(s2 * 1.6) * 0.55, s2 * 0.55, 0.3 + Math.sin(s2 * 1.3) * 0.5);
      noteTarget.set(f.x, f.y, f.z);
      stage.boyLook.target = noteTarget;
      /* v6.8: the paper crosses his eyes at 51.3 while he is still looking
         ahead; only THEN does his head go after it (Chad: "the hellnote
         should fly past his face before he starts looking at it"); the
         look lets go once the paper has climbed past him */
      stage.boyLook.w = Math.min(1, Math.max(0, (t - 51.5) / 1.1)) * (1 - Math.min(1, Math.max(0, (t - 57.2) / 1.8)));
    }, rawK);
    sfx(51.2, 'strings', 0.6);
    /* the ARC: the lens on a circle about his head, front-left to front-right
       through the pass, aimed at his face until the paper has crossed it,
       then handed to the paper and lifted after it */
    /* measured, not assumed: with the group at z 17 his head joint sits at
       (-0.08, 1.21, 16.71) and the face a hand's breadth forward of it */
    const HC = { x: -0.06, y: 1.28, z: 16.66 }, FACE = { x: -0.06, y: 1.29, z: 16.58 };
    tr(48.0, 60.5, (k, t) => {
      const u = Math.max(0, Math.min(1, (t - 48.0) / 8.0)), e = u * u * (3 - 2 * u);
      const a = -0.62 + 1.02 * e, r = 0.74;
      let cx = HC.x + Math.sin(a) * r, cy = 1.36 + 0.05 * e, cz = HC.z - Math.cos(a) * r;
      const v = Math.max(0, Math.min(1, (t - 56.0) / 4.5)), ev = v * v * (3 - 2 * v);
      cx += (0.35 - cx) * ev; cy += (3.2 - cy) * ev; cz += (16.9 - cz) * ev;
      const f = flyAt(t);
      const b = Math.max(0, Math.min(1, (t - 51.5) / 2.2)), eb = b * b * (3 - 2 * b);
      aimAt(cx, cy, cz, FACE.x + (f.x - FACE.x) * eb, FACE.y + (f.y - FACE.y) * eb, FACE.z + (f.z - FACE.z) * eb);
    }, rawK);
    roll(48.0, 56.0, 0.05, 0.0);
    /* v6.6: THE MACRO (Chad: "no proper zoom on the hellnote details in
       slow-mo as it flies by") — for two seconds the lens rides with the
       paper, a hand's breadth off it, his eye behind; registered after the
       arc so it wins the frame; then the arc has the camera back, and the
       world comes back up to speed under the climb */
    tr(52.0, 54.2, (k, t) => {
      const f = flyAt(t);
      aimAt(f.x + 0.10 + 0.04 * k, f.y + 0.05, f.z - 0.25 + 0.03 * k, f.x, f.y, f.z);
    }, rawK);
    tr(54.2, 55.6, k => { stage.slowMo = 0.12 + 0.88 * k; stage.noteStorm = 0.10 + 0.90 * k; }, smoothK);

    // ---- 60.0–62.0 a fleck against the moon; black; the card
    fade(60.0, 62.0, 0, 1);
    sfx(61.2, 'boom', 0.4);
    step(62.0, () => { stage.proRoot.visible = false; armR.visible = true; handsRoot.visible = true; });

    c.keep.ghostGone = true;      // she is not standing there when play starts
    c.endFade = 1;
    c.keepFade = true;            // the chapter card comes up over this black
  }

