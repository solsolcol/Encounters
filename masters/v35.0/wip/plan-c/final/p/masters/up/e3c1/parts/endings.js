  /* ============================================================ THE ENDINGS
     He asks; the Ajarn answers; he wais, stands, crosses the room and goes
     out through its door (v16.1: the black takes him from the private room to
     the sala's front steps), goes down the steps, puts
     his shoes back on, walks out into the courtyard, turns back for one last
     look — and the lens rises over the wat into the sunrise while his closing
     line finishes INSIDE the scene (the v15.3 shape), and the last line is
     said over the black. Each answer is the Ajarn's own, and different. */
  const P0 = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });

  /* the walk out, shared by all four — from T, over ~31 s. Footfalls are
     written out with their literal names (the engine finds a scene's cues by
     READING ITS SOURCE, v10.2). */
  function walkOut(api, s, T) {
    const { step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, tr } = api;
    /* v16.4: the sala stands on a base now — `top` is the head of the staircase
       at the floor's height, `foot` the paving below it between the nagas'
       heads, and the rack is reached from out in front of them */
    const EYE = stage.SALA.floor + 1.46, ST = stage.STAIR;
    /* v16.9: `top` is the temple's landing, the flight is 14 risers now, the
       rack stands west of the stair's foot, and the yard is further out —
       the temple is twice the sala's height, so the last look needs room */
    const R = stage.RACK;
    const p0 = P0(s), top = { x: 0.35, y: EYE, z: ST.top - 0.4 }, foot = { x: 0.35, y: 1.62, z: ST.foot + 1.0 },
          rack = { x: R.x + 0.15, y: 1.62, z: R.z + 1.4 }, yard = { x: 0.6, y: 1.62, z: 8.6 };
    const RD = stage.RDOOR, door = { x: RD.x + 0.05, y: EYE, z: RD.z - 0.6 };      // just inside the room's door
    // the wai: the head goes down and comes up
    pitchTo(T, T + 0.95, s.pitchX, -0.70, smoothK);
    pitchTo(T + 0.95, T + 1.9, -0.70, 0.20, smoothK);
    pitchTo(T + 1.9, T + 3.1, 0.20, 0.0, smoothK); api.lens(T + 1.9, T + 3.1, NEAR, FAR, smoothK);
    sfx(T + 0.3, 'e3bell', 0.4);
    /* v19.1 (Chad: "the player should also have a 'Thank you, Ajahn Krukai.'
       voiceline play while the camera bows, before leaving the sakyant room
       ... for every option chosen"): said into the bow, 1.70 s → T + 1.85,
       as the head comes back up. Every ending's reply has finished by T
       (A by 0.4 s, B 1.2, C 1.6, D 0.7), and it is warmed in build(), since
       it is fired from this helper and not the scene itself (v14.16). */
    sfx(T + 0.15, 'z1thank');
    /* he stands — ON the dais, so the eye is the dais's height over a
       standing man's — turns to the steps, and steps down off the front edge
       to the sala floor before he walks */
    const up = { x: p0.x - 0.15, y: stage.DAIS_TOP + 1.58, z: p0.z + 0.25 };
    const down = { x: p0.x - 0.35, y: EYE, z: stage.DAIS.z + stage.DAIS.d / 2 + 0.55 };
    camTo(T + 1.9, T + 3.1, aside(api, s), up, smoothK);
    yawTo(T + 1.9, T + 3.4, s.yawRot, faceFrom(p0.x, p0.z, door.x, door.z), smoothK);
    sfx(T + 2.0, 'barestep', 0.5);
    camTo(T + 3.1, T + 3.9, up, down, smoothK);
    // across the room to its door (v16.1), which opens; the black takes him out
    camTo(T + 3.9, T + 6.9, down, door, rawK);
    yawTo(T + 3.9, T + 5.2, faceFrom(p0.x, p0.z, door.x, door.z), faceFrom(down.x, down.z, RD.x, RD.z + 1), smoothK);
    sfx(T + 4.3, 'barestep', 0.45); sfx(T + 5.1, 'barestep', 0.45); sfx(T + 5.9, 'barestep', 0.45);
    sfx(T + 6.3, 'roomdoor', 0.8);
    tr(T + 6.3, T + 7.2, k => { stage.roomDoor(k); }, smoothK);
    fade(T + 6.8, T + 7.5, 0, 1);
    step(T + 7.6, () => { stage.leaveRoom(); });
    // out on the sala's front steps, in the dawn
    const outYaw = faceFrom(top.x, top.z, foot.x, foot.z);
    camTo(T + 7.6, T + 8.4, top, top, rawK);
    yawTo(T + 7.6, T + 8.2, outYaw, outYaw, rawK);
    pitchTo(T + 7.6, T + 8.2, 0.0, 0.0, rawK);
    fade(T + 7.7, T + 8.6, 1, 0);
    // down the staircase between the nagas, then across to the rack, and his shoes
    camTo(T + 8.4, T + 11.6, top, foot, rawK);
    sfx(T + 8.7, 'barestep', 0.45); sfx(T + 9.3, 'barestep', 0.45); sfx(T + 9.9, 'barestep', 0.45); sfx(T + 10.5, 'barestep', 0.45); sfx(T + 11.1, 'barestep', 0.45);
    camTo(T + 11.6, T + 12.5, foot, rack, smoothK);
    yawTo(T + 11.4, T + 12.3, outYaw, faceFrom(rack.x, rack.z, R.x, R.z), smoothK);
    pitchTo(T + 12.0, T + 12.6, 0.0, -0.72, smoothK);
    sfx(T + 12.8, 'shoesoff', 0.8);
    step(T + 13.1, () => { stage.myShoes.visible = false; });
    pitchTo(T + 13.4, T + 14.0, -0.72, 0.0, smoothK);
    // out across the courtyard, toward the gate and the sun
    yawTo(T + 13.6, T + 14.6, faceFrom(rack.x, rack.z, R.x, R.z), Math.PI + 0.05, smoothK);
    camTo(T + 14.2, T + 20.6, rack, yard, rawK);
    sfx(T + 14.6, 'step', 0.5); sfx(T + 15.4, 'step', 0.5); sfx(T + 16.2, 'step', 0.5);
    sfx(T + 17.0, 'step', 0.5); sfx(T + 17.8, 'step', 0.5); sfx(T + 18.6, 'step', 0.5); sfx(T + 19.4, 'step', 0.5);
    // one last look back at the temple
    const look = { x: 0.15, z: -8.0 };
    yawTo(T + 20.4, T + 22.4, Math.PI + 0.05, faceFrom(yard.x, yard.z, look.x, look.z), smoothK);
    pitchTo(T + 20.4, T + 22.4, 0.0, 0.16, smoothK);
    // and the lens leaves him, rising and drawing back over the courtyard
    const hi = { x: 0.3, y: 7.4, z: 13.4 };
    tr(T + 22.4, T + 30.9, k => {
      const e = smooth(k);
      api.yaw.position.set(yard.x + (hi.x - yard.x) * e, yard.y + (hi.y - yard.y) * e, yard.z + (hi.z - yard.z) * e);
      api.yaw.rotation.y = faceFrom(api.yaw.position.x, api.yaw.position.z, look.x, look.z);
      api.pitch.rotation.x = 0.16 + 0.10 * e;
    }, rawK);
    return T + 30.9;
  }

  /* (v35.0) How far a page is from a wide one: nothing at all where it is wider than it is tall (every shot there is what it was, to the bit), all of it on a phone held
     upright, which sees the middle third of a shot: what a shot needs and a phone loses at its sides is brought in by this much. */
  const narrowOf = api => { const k = Math.min(1, Math.max(0, (1 - api.camera.aspect) / 0.35)); return k * k * (3 - 2 * k); };
  /* (v35.0) CLOSER ON HIM, HIS LAP UNDER THE PICTURE'S EDGE. The take he waits in was made on a slimmer body: in his wide trousers both hands hang 5 to 20 cm inside the thighs, and the fingertips came
     out through the cloth at the bottom of every one of these pictures. His takes are played as they come (no arm of his is bent for it): the lens comes in as he speaks, its upper edge where it was, and
     goes back as you stand. NEAR: the lens in degrees; UPTO: how far the eye looks up, so that the upper edge stays. */
  const FAR = 72, NEAR = 56, UPTO = 0.2625;
  /* where he sits through an ending: his own place, and on a phone a hand's breadth (14 cm) to the left of it */
  function aside(api, s) { const p = P0(s); p.x -= 0.137 * narrowOf(api); return p; }
  function opening(api, s) {
    const { step, camTo, yawTo, pitchTo, faceFrom, smoothK, stage, handsRoot } = api;
    const p0 = P0(s), A = stage.AJ;
    step(0, () => { handsRoot.visible = false; stage.ajarnFace(true); stage.myShoes.visible = true; });
    /* (v35.0) on a phone he sits a hand's breadth to the side the master leans to as he speaks, square to the wall as before: straight before him, the edge went through his eye each time he did */
    if (narrowOf(api)) camTo(0, 1.0, p0, aside(api, s), smoothK);
    yawTo(0, 1.0, s.yawRot, faceFrom(p0.x, p0.z, A.x, A.z), smoothK);
    pitchTo(0, 1.2, s.pitchX, UPTO, smoothK); api.lens(0, 1.2, FAR, NEAR, smoothK);
    s.yawRot = faceFrom(p0.x, p0.z, A.x, A.z); s.pitchX = UPTO;
  }
  function ending(c, api, T) {
    const { step, sfx, sfxFade, fade, handsRoot } = api;
    fade(T, T + 2.6, 0, 1);
    sfxFade(T + 0.4, T + 6.8, 'e3close');
    sfx(T + 2.9, 'z1next');
    step(T + 8.2, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }
  const nod = (api, at, secs) => api.step(at, () => { api.stage.ajarn.nod = secs; });

  /* A · LUCK (good) — he laughs, not unkindly */
  function scLuck(c, s, api) {
    const { sfx } = api;
    opening(api, s);
    sfx(0.6, 'z1askA');
    sfx(3.6, 'aj1A'); nod(api, 3.6, 8.0);
    sfx(11.8, 'e3close', 0.9);
    const T = walkOut(api, s, 12.2);
    sfx(20.2, 'z1close');                             // 14.11 s → 34.31, as the lens leaves him
    ending(c, api, T);
  }
  /* B · PROTECTION (bad) — what you are afraid of, you bring with you */
  function scProtect(c, s, api) {
    const { sfx, tr, smoothK, stage } = api;
    opening(api, s);
    sfx(0.6, 'z1askB');
    sfx(4.6, 'aj1B'); nod(api, 4.6, 5.0);
    // he looks down at the man's chest as he says where protection starts
    tr(7.2, 8.0, k => { stage.ajarn.lookPitch = 0.28 * k; }, smoothK);
    tr(9.4, 10.2, k => { stage.ajarn.lookPitch = 0.28 * (1 - k); }, smoothK);
    sfx(9.8, 'e3close', 0.9);
    const T = walkOut(api, s, 10.8);
    sfx(18.8, 'z1close');
    ending(c, api, T);
  }
  /* C · THE STRONGEST (worst) — he takes his hand off the yant, and looks away */
  function scStrong(c, s, api) {
    const { sfx, tr, smoothK, stage } = api;
    opening(api, s);
    sfx(0.6, 'z1askC');
    sfx(5.4, 'aj1C'); nod(api, 5.4, 6.4);
    tr(11.8, 12.8, k => { stage.ajarn.lookYaw = 0.75 * k; }, smoothK);
    sfx(12.6, 'e3close', 0.8);
    const T = walkOut(api, s, 13.4);
    sfx(21.4, 'z1close');
    ending(c, api, T);
  }
  /* D · WHAT DOES IT ASK OF ME (best) — he looks at him a long time, and nods */
  function scAsk(c, s, api) {
    const { sfx, tr, smoothK, stage } = api;
    opening(api, s);
    sfx(0.6, 'z1askD');
    // the long look: nothing for two seconds, then one slow nod
    tr(4.0, 6.0, k => { stage.ajarn.lookPitch = 0.22 * Math.sin(k * Math.PI); }, smoothK);
    sfx(6.2, 'aj1D1'); nod(api, 6.2, 3.0);
    sfx(10.2, 'aj1D2'); nod(api, 10.2, 9.3);
    sfx(17.6, 'e3close', 0.95);
    const T = walkOut(api, s, 20.2);
    sfx(28.2, 'z1close');
    ending(c, api, T);
  }

