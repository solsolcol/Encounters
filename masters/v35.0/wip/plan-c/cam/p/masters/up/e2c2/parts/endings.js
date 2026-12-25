  /* ---------------------------------------------------------- the scenes
     All four from where the player stands in front of the encik, whose line
     rides one of his two talk takes. The hands go away (the v4.91 rule) and
     come back on the last step. His ask is the first cue of every scene. */
  const P = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });
  /* v10.2: the encik's talk take rides his line. The CUE ITSELF is written
     as a literal cue with its name quoted in every scene, never passed through this
     helper — the engine finds a scene's cues by reading its source
     (`CUE_RE`), and v10.0's helper hid the six encik lines from that scan,
     so on the FIRST decision of a fresh load none of them had decoded and he
     mouthed his answer in silence (Chad: "the encik voiceline does not play
     when i choose the option for the first time, it only plays when i
     replay the chapter"). */
  const encTalk = (stage, step, at, secs, take) => {
    step(at, () => { stage.encik.play(take, 1, 0.3); });
    step(at + secs + 0.2, () => { if (stage.encik.cur === take) stage.encik.play('Idle_9', 1, 0.4); });
  };

  /* A · "ENCIK, SOMETHING HAPPENED. I DON'T KNOW WHAT." (19.5 s) He doesn't
     laugh. His answer, and then he walks off along the wall; the table is
     still noisy behind you. Nothing changed, which is the point. */
  function scTell(c, s, api) {
    const { tr, step, sfx, fade, yawTo, pitchTo, faceFrom, rawK, smoothK, duck, stage, handsRoot, yaw } = api;
    const P0 = P(s);
    const E = stage.ENC;
    /* v10.8 (Chad: "his legs collides into the chair"): the walk ran at z −5.4,
       which is INSIDE the −z bench of the −4.6 row (its slab spans −5.44…−5.12
       for x −2.9…4.1). He keeps to the wall now — z −6.35, 0.9 m clear of the
       bench's edge and 0.4 m off the parapet's face. */
    const AWAY = { x: E.x - 5.6, z: E.z - 0.75 };
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.04, smoothK);
    sfx(0.5, 'n2askA');                          // 3.52 s → 4.0
    sfx(4.6, 'e2A'); encTalk(stage, step, 4.6, 9.92, stage.ENC_TALK[0]);   // → 14.5
    api.lens(4.2, 13.6, api.CAM_FOV, 62, smoothK); api.lens(14.9, 17.4, 62, api.CAM_FOV, smoothK);   // (v35.0, R244) nearer to him while he says it, the hall let back in as he goes
    /* 14.9 he goes: a turn, then the walk take along the wall, out of the corner */
    step(14.9, () => { stage.encik.play('Walking', 1, 0.3); });
    tr(14.9, 18.6, k => {
      const g = stage.encik.group;
      g.position.x = E.x + (AWAY.x - E.x) * k; g.position.z = E.z + (AWAY.z - E.z) * k;
      g.rotation.y = Math.atan2(AWAY.x - E.x, AWAY.z - E.z);
    }, rawK);
    /* the lens FOLLOWS him — his bearing from the player is not linear in
       the walk, so the yaw is read off his real position every frame */
    tr(14.9, 18.6, () => { const g = stage.encik.group.position; yaw.rotation.y = faceFrom(P0.x, P0.z, g.x, g.z); }, rawK);
    tr(12.0, 18.0, k => { duck('cookchat', 1 + 0.25 * k); }, rawK);     // the table has not noticed anything
    fade(17.6, 19.0, 0, 1);
    step(19.3, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* B · "ENCIK, THE BUNK IS HAUNTED. I'M SURE." (17.5 s, critical) "You saw?"
     "No, but—" "Don't talk cock! Go back and eat your breakfast!" The whole
     table has gone quiet — every head up, turned. His line to himself. */
  function scSure(c, s, api) {
    const { tr, step, sfx, fade, yawTo, pitchTo, faceFrom, rawK, smoothK, duck, stage, handsRoot } = api;
    const P0 = P(s);
    const E = stage.ENC;
    const T = { x: 0.6, z: stage.ROW_Z[stage.OURS] };
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z), Y_T = faceFrom(P0.x, P0.z, T.x, T.z);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.04, smoothK);
    sfx(0.5, 'n2askB');                          // 2.32 s → 2.8
    sfx(3.4, 'e2saw'); encTalk(stage, step, 3.4, 0.88, stage.ENC_TALK[1]);     // → 4.3
    api.lens(1.4, 6.4, api.CAM_FOV, 64, smoothK); api.lens(9.8, 12.8, 64, api.CAM_FOV, smoothK);   // (v35.0, R244) "You saw?", very quiet: nearer; and the whole hall again as he turns to it
    sfx(4.8, 'n2nobut');                         // 1.68 s → 6.5
    sfx(6.6, 'e2cock'); encTalk(stage, step, 6.6, 3.04, stage.ENC_TALK[0]);    // → 9.6
    /* the room hears it: the talk dies, the kitchen goes on, six heads come up */
    tr(7.4, 9.2, k => { duck('cookchat', 1 - 0.95 * k); duck('cookamb', 1 - 0.7 * k); }, rawK);
    step(8.2, () => { for (let i = 0; i < stage.SEATS.length; i++) stage.sitUp(i, 0, 0.35 + (i % 3) * 0.1); });
    yawTo(9.8, 12.8, Y_E, Y_T, smoothK);          // a half turn: the table is behind him
    pitchTo(9.8, 12.8, 0.04, -0.06, smoothK);
    sfx(11.8, 'n2B1');                           // 2.72 s → 14.5
    fade(15.4, 16.9, 0, 1);
    step(17.3, () => { handsRoot.visible = true; stage.allSitDown(); });
    c.endFade = 1;
  }

  /* C · "NEVER MIND ENCIK, I THINK I WAS JUST TIRED." (20.8 s) He looks at
     you a beat too long. "Ok." Cut to three in the morning: it starts again,
     and you are awake, and you know you were not tired. */
  function scNever(c, s, api) {
    const { step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s);
    const E = stage.ENC;
    const dx = E.x - P0.x, dz = E.z - P0.z, d = Math.hypot(dx, dz);
    const NEAR = { x: E.x - dx / d * 1.05, y: 1.60, z: E.z - dz / d * 1.05 };
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z);
    const T = shots(stage, faceFrom);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.04, smoothK);
    sfx(0.5, 'n2askC');                          // 2.96 s → 3.5
    /* the look: a push in on him, and then not a verdict but a "hmmmm...". v10.8
       (Chad): "the delay before encik says 'ok' is way too long, shorten it, and
       make the encik go 'hmmmm.... okay...' in a more contemplative tone" — the
       push-in is 2.6 s where it was 4.4, and the take is 1.92 s of thinking. */
    camTo(3.6, 6.2, P0, NEAR, smoothK);
    pitchTo(3.6, 6.2, 0.04, 0.10, smoothK);
    sfx(6.0, 'e2hmm'); encTalk(stage, step, 6.0, 1.92, stage.ENC_TALK[1]);     // "Hmmmm.... okay..." → 7.9
    fade(8.6, 9.6, 0, 1);
    /* 9.6 THREE IN THE MORNING, from his pillow: a defeated sigh, the line, and
       what backing down bought him (v10.8: "a 'defeated sigh' sound, before his
       voiceline of 'i should've just told him...' Also have a voiceline after
       that says 'Now, I'm alone with facing this every single night...'") */
    step(9.6, () => {
      if (kit) kit.daylight(NIGHT, 0);
      stage.setNight(true);
      stage.doorPivot.rotation.y = stage.DOOR_AJAR;
      stage.clock.set('03:00');
    });
    camTo(9.6, 26.0, T.PILLOW, T.PILLOW, rawK);
    yawTo(9.6, 26.0, T.Y_ROOM + 0.3, T.Y_PIL + 0.10, smoothK);
    pitchTo(9.6, 26.0, 0.02, 0.04, smoothK);
    fade(9.6, 11.0, 1, 0);
    step(12.0, () => stage.setShower(true, 0.7));
    sfx(12.0, 'dread', 0.6);
    sfx(13.2, 'n2sigh');                         // 2.56 s → 15.8 — the sigh
    sfx(16.2, 'n2C1');                           // 1.76 s → 18.0 — "I should have just told him..."
    sfx(18.8, 'n2alone');                        // 4.64 s → 23.4 — "Now I'm alone with this... every single night."
    sfx(24.0, 'drip', 0.5);
    fade(24.6, 26.0, 0, 1);
    step(26.4, () => { handsRoot.visible = true; stage.setNight(false); if (kit) kit.daylight(null, 0); });
    c.endFade = 1;
  }

  /* D · "ENCIK, WHAT DO YOU THINK IT IS?" (16.0 s) His non-answer in his two
     talking takes, and then the shrug: the episode's whole lesson, said early,
     by a man with twenty years. */
  function scAsk(c, s, api) {
    const { step, sfx, fade, yawTo, pitchTo, faceFrom, smoothK, stage, handsRoot } = api;
    const P0 = P(s);
    const E = stage.ENC;
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.04, smoothK);
    sfx(0.5, 'n2askD');                          // 1.92 s → 2.4
    sfx(3.0, 'e2D1'); encTalk(stage, step, 3.0, 3.92, stage.ENC_TALK[0]);     // → 6.9
    sfx(7.6, 'e2D2'); encTalk(stage, step, 7.6, 6.24, stage.ENC_TALK[1]);     // → 13.8
    api.lens(3.0, 13.4, api.CAM_FOV, 62, smoothK); api.lens(15.82, 15.98, 62, api.CAM_FOV, smoothK);   // (v35.0, R244) the rule, said to the boy's face: nearer while he says it (and back in the black)
    fade(14.4, 15.8, 0, 1);
    step(16.0, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

