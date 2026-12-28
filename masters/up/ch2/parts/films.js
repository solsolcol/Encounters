  /* ====================================================================== */
  /* THE SCENES                                                             */
  /* ====================================================================== */
  /* Written in the engine's cutscene language. Every TRACK is a description
     of where things ARE at time t — never a nudge — because the engine
     re-derives them from absolute values each frame, which is the only
     reason skipping and seeking work at all (see LEARNINGS).

     Where the camera lives in this room, in one place, so five scenes agree:  */
  /* (v35.0) How far a page is from a wide one: nothing at all where it is wider than it is tall (every shot there is what it was, to the bit), all of it on a phone held
     upright, which sees the middle third of a shot: what a shot needs and a phone loses at its sides is brought in by this much. */
  const narrowOf = api => { const k = Math.min(1, Math.max(0, (1 - api.camera.aspect) / 0.35)); return k * k * (3 - 2 * k); };
  const EYE = 1.62;                              // standing
  /* v5.17: 0.60, not the 0.72 the primitive bed wanted. Chad's bed is a low
     one — measured, its pillow tops out at 0.52 where the box bed's was at
     0.64 — and an eye eight centimetres above the pillow is a head resting
     on it. Left at 0.72 the camera floated a hand's width over the bed. */
  const PILLOW = { x: -1.22, y: 0.60, z: -1.20 };  // lying, head on the pillow
  const MIDROOM = { x: 0.45, y: EYE, z: 0.55 };
  const BEDSIDE = { x: -0.42, y: EYE, z: -0.20 };  // stood over the gap
  const DOORWAY = { x: 1.05, y: EYE, z: 1.85 };

  /* --------------------------------------------------------- THE OPENING --
     Runs before the chapter card, on a screen that is already black. It is
     the first thing anyone sees of chapter 2, and it has one job: put you in
     the bed, in this room, on this night, and make the gap the last thing
     you are looking at.

     Roughly: the ceiling, the room, the crying, the door, the silence, the
     thing in the gap. It ends on black and KEEPS it, so the chapter card
     comes up over the dark rather than over the room.                     */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            stage, ghost, ghostOpacity, ghostLight, handsRoot, armR } = api;

    /* WHERE THE HEAD TURNS TO, derived rather than dialled in — and this is
       a fix, not a tidy-up. Until v4.6 the two turns below were hand-written
       angles with the wrong sign: at "the door, ajar" the door was 160°
       BEHIND the camera, and at "something moves in the gap" she faded in
       144° off screen, so the film's own climax played to a wardrobe. Both
       are now `faceFrom`, the same helper every choice scene uses, measured
       from the pillow he is lying on.                                     */
    const TO_DOOR = faceFrom(PILLOW.x, PILLOW.z, stage.DOOR.x, stage.R.z);
    const TO_GAP = faceFrom(PILLOW.x, PILLOW.z, stage.GAP.x, stage.BED.z - 0.20);

    // he is in bed, on his back. The hands have no business in this shot.
    step(0, () => {
      armR.visible = false;
      stage.fanSpeed = 1;
      stage.hallLight.intensity = 0;
      ghostOpacity(0);
      ghost.position.set(stage.GAP.x, 0, stage.BED.z - 0.35);
      ghost.rotation.y = Math.PI / 2;
    });

    // 0–3  black, and a clock somewhere in the flat
    sfx(0.35, 'clock', 0.8);
    sfx(0.9, 'v2wake1');                   // "It followed me home."
    camTo(0, 0.1, PILLOW, PILLOW);
    pitchTo(0, 0.1, 0.95, 0.95);           // flat on his back, looking up
    yawTo(0, 0.1, 0, 0);

    // 3–7  fade up on the ceiling. The fan turns, and that is the whole shot.
    fade(2.6, 5.2, 1, 0);
    sfx(3.0, 'fan', 0.7);
    tr(3.0, 9.0, (k, t2) => {
      handsRoot.position.set(0, Math.sin(t2 * 0.7) * 0.006, 0);
    }, rawK);

    // 7–12  the head rolls right: the room, laid out in bars of streetlight
    pitchTo(6.4, 10.4, 0.95, -0.05, smoothK);
    yawTo(6.4, 10.4, 0, -0.62, smoothK);
    sfx(7.6, 'breath', 0.5);

    // 10–15  and somewhere in the flat, a woman is crying. Not outside.
    sfx(10.2, 'sobbing', 0.75);
    sfx(10.4, 'dread', 0.45);
    yawTo(11.0, 14.2, -0.62, TO_DOOR, smoothK);   // he turns toward the sound
    pitchTo(11.0, 14.2, -0.05, 0.04, smoothK);

    // 14–18  the door, ajar, and nothing beyond it
    camTo(13.6, 17.0, PILLOW, { x: PILLOW.x + 0.10, y: PILLOW.y + 0.05, z: PILLOW.z + 0.06 });
    tr(15.0, 17.4, k => { stage.door.rotation.y = stage.DOOR_AJAR - 0.10 * k; });
    sfx(15.2, 'doorcreak', 0.55);

    // 18–22  the crying stops. The fan slows. The candle gives up.
    step(17.8, () => { stage.fanSpeed = 1; });
    tr(17.8, 21.4, k => {
      stage.fanSpeed = 1 - 0.72 * k;
      stage.fireLight.intensity = 3.4 * (1 - 0.72 * k);
      stage.candleTip.material.color.setHSL(0.045, 1, 0.5 - 0.28 * k);
    }, rawK);
    sfx(18.0, 'strings', 0.55);

    // 22–25  "...Ma?" — and nothing answers
    sfx(21.6, 'v2wake2', 0.95);
    api.lens(14.4, 24.6, api.CAM_FOV, 65, smoothK); api.lens(24.9, 27.4, 65, api.CAM_FOV, smoothK);   // (v35.0, R244) THE ROOM COMES NEARER while he lies still: seven degrees in ten seconds, which nobody sees happen; its own size again as he looks away
    tr(22.0, 25.0, () => {}, rawK);               // a held beat with nothing in it

    // 25–29  something moves in the gap. It is not seen. It is heard.
    sfx(24.9, 'bedcreak', 0.8);
    yawTo(24.9, 27.4, TO_DOOR, TO_GAP, smoothK);  // he looks left, at the gap
    pitchTo(24.9, 27.4, 0.04, -0.36, smoothK);
    camTo(24.9, 27.4, { x: PILLOW.x + 0.10, y: PILLOW.y + 0.05, z: PILLOW.z + 0.06 },
                      { x: PILLOW.x + 0.16, y: PILLOW.y + 0.10, z: PILLOW.z + 0.02 });
    sfx(26.2, 'boom');
    sfx(26.4, 'whisper', 0.4);
    // her, barely: an inch of her in the slot, and the light on her is wrong
    step(26.6, () => {
      ghost.position.set(stage.GAP.x - 0.02, 0, stage.BED.z - 0.20);
      ghost.rotation.y = Math.PI / 2;
    });
    tr(26.6, 28.6, k => {
      ghostOpacity(k * 0.34);
      ghostLight.intensity = 0.5 * k;
    }, rawK);

    // 28–33  "There's someone in the room." Then the dark takes it.
    sfx(28.2, 'v2wake3', 1);
    fade(29.6, 32.6, 0, 1);
    sfx(30.4, 'heart', 0.5);

    step(32.6, () => { armR.visible = true; });
    c.keep.ghostGone = true;      // she is not standing there when play starts
    c.endFade = 1;
    c.keepFade = true;            // the chapter card comes up over this black
  }

