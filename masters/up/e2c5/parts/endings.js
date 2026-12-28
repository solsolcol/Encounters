  /* ------------------------------------------------------------ the scenes
     Each is the encik's full answer, and each answer is a DIFFERENT thing —
     a story, a confirmation, a correction, a reason. No scare in any of them,
     and no ghost anywhere: the figure that ran through chapters 1–4 is simply
     not in this chapter, and nothing says so.

     `n5close` — the closing teaching of the whole episode — was cued under the
     fade in all four, so it carried on UNDER THE OUTCOME CARD (e2c4's `n4dawn`
     shape) instead of adding eleven seconds to every scene. v15.3 gave the
     eleven seconds back at Chad's word: it now ends inside the scene, over
     the sky (craneOut), and the card's own line follows with nothing under it. */

  const P = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });

  /* v14.1: A FIXED STANDOFF, not a fraction of wherever the player stopped.
     All four scenes framed the encik as `P0 + (E - P0) * k`, so the shot's
     distance was k times whatever the player happened to leave between
     himself and the man — anywhere from 0.75 m (pressed against his blocker)
     to 2.6 m (the edge of the interact radius). The same scene played as a
     medium two-shot or as a face filling the frame depending on where you
     stopped walking, and no framing decision in any of them could be trusted.
     This puts the lens a stated number of metres from him along the line the
     player is already on, so the ANGLE is still his approach and only the
     distance is the director's. e2c2's precedent. */
  function shot(P0, E, d, y = 1.62) {
    const dx = P0.x - E.x, dz = P0.z - E.z;
    const L = Math.hypot(dx, dz) || 1;
    return { x: E.x + dx / L * d, y, z: E.z + dz / L * d };
  }
  const IN = 1.55, WIDE = 2.40;

  /* his talk take rides his line. THE CUE ITSELF is always written as a
     literal quoted name in the scene — the engine finds a scene's cues by
     READING ITS SOURCE (`CUE_RE`), and a name passed through a helper is
     invisible to that scan, which at v10.0 left six encik lines undecoded on
     the first decision of a fresh load (v10.2). */
  function encTalk(stage, step, at, secs, take) {
    step(at, () => stage.encik.play(take, 1, 0.30));
    step(at + secs + 0.15, () => { if (stage.encik.cur === take) stage.encik.play('Idle_9', 1, 0.40); });
  }
  /* AND HE GOES. v14.1: this used to be one `step` that snapped him 66
     degrees in a single frame and left him standing there for the last three
     seconds of every scene — the comment promised "out of frame down the
     walkway" and he never took a pace. `encik2.glb` ships `Walking`, so he
     turns over 0.7 s and walks three metres in place while the group glides
     under him (the v5.07/v8.2 shape: play the take, glide the group), at
     1.15 m/s against the take's own ~1.38 m stride, which is why the rate is
     0.85. He leaves AWAY from the camera, so he never walks into the lens,
     and along the apron rather than into the block or the walkway pillars at
     z 5.70. `restore()`/`reset()` put him back — `putEncik` already did. */
  /* v14.5: HE FACES THE LENS. Play turns his body to the player (encFaceTick),
     so a scene opens with him already most of the way round; this finishes
     the turn onto the camera over the scene's first 0.6 s — the camera IS the
     player — and hands the heading to encGo, which used to start its walk-off
     turn from his OLD fixed heading and so snapped him back to it first. It
     is read when the scene is built, which is the frame the scene starts. */
  function encFace(stage, api, P0) {
    const { tr, smoothK } = api;
    const g = stage.encik.group, E = stage.ENC;
    const ry0 = g.rotation.y, ry1 = Math.atan2(P0.x - E.x, P0.z - E.z);
    let d = ry1 - ry0;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    tr(0, 0.6, k => { g.rotation.y = ry0 + d * k; }, smoothK);
    return ry1;
  }
  function encGo(stage, api, at, camX, ryFrom, metres = 3.0, secs = 2.6) {
    const { step, tr, rawK, smoothK } = api;
    const E = stage.ENC;
    const dir = camX <= E.x ? 1 : -1;
    const ry0 = ryFrom, ry1 = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    let d = ry1 - ry0;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    step(at, () => { stage.encik.play('Walking', 0.85, 0.30); });
    tr(at, at + 0.70, k => { stage.encik.group.rotation.y = ry0 + d * k; }, smoothK);
    tr(at + 0.70, at + 0.70 + secs, k => { stage.encik.group.position.x = E.x + dir * metres * k; }, rawK);
    /* v15.3: a long walk ends on his idle — by then the lens is on the sky
       (craneOut), so this is never seen; it only stops a walk take treading
       on the spot */
    if (metres > 3.0) step(at + 0.70 + secs + 0.1, () => stage.encik.play('Idle_9', 1, 0.40));
  }
  /* v15.3 · THE ENDINGS BREATHE (Chad: "the ending of encik walking away cuts
     to black too suddenly while the closing voiceline is still talking. This
     causes it to bleed into the outcomes card ... extending the encik walking
     away duration, while camera slowly zooms out, looks up to the environment
     and sky in a cinematic way, with the nice closing music ... more
     prominent, and the voiceline having more time to complete within the
     scene, before slowly fading into black"). He walks 8.6 m instead of 3 —
     the same 1.15 m/s on the same take, so his stride is unchanged — along a
     line measured clear from x -6 to 16.9 at his z (the nearest thing is a
     post at x 16.9; the walk ends at 15.6 or -1.6). The lens pulls back 1.8 m
     and rises to 3.2 m, never past z 3.6 (the walkway roof) nor out of the
     apron, turns to follow him, and tilts up 0.62 rad onto the blocks and the
     sky: at that pitch the frame's lower edge is the horizon, so from 3.2 m up he
     has left the bottom of the picture before his walk ends — on a phone too,
     since the 72-degree lens is vertical and a portrait phone crops only its
     sides. `n5close` is said INSIDE the scene now, the theme is up at full
     once his voice lets the duck go, and the black comes last, slowly. */
  function craneOut(api, E, from, t0, T, camX, yawFrom) {
    const { camTo, pitchTo, yawTo, faceFrom, smoothK } = api;
    const dx = from.x - E.x, dz = from.z - E.z, L = Math.hypot(dx, dz) || 1;
    /* never nearer the stores block than z 3.6: its walkway roof (y 4.2-4.4,
       z 5.5-8.3) runs the whole length of the apron beside the lens, and a
       rising camera close under it filled the right of the frame with its
       edge (photographed, first version) */
    const to = { x: Math.max(-12.4, Math.min(12.4, from.x + dx / L * 1.8)), y: 3.2,
                 z: Math.max(-6.6, Math.min(3.6, from.z + dz / L * 1.8)) };
    camTo(t0, T + 7.5, from, to, smoothK);      // away from the roof first ...
    /* and it turns to follow him down the apron, 30 degrees off his line
       toward the open side, so the block and its roof go out past the frame's
       edge as it looks up */
    const dir = camX <= E.x ? 1 : -1;
    const yawEnd = faceFrom(to.x, to.z, to.x + dir * 8.66, to.z - 5.0);
    yawTo(T + 0.8, T + 8.4, yawFrom, yawEnd, smoothK);
    pitchTo(T + 2.8, T + 8.8, 0.03, 0.62, smoothK);   // ... then up
  }

  /* A · THE STORY (good) — the recruit in bed one, and the line that is the
     episode's teaching: the departed stay where their attachments are. */
  function scStory(c, s, api) {
    const { step, sfx, sfxFade, fade, camTo, yawTo, pitchTo, faceFrom, smoothK, stage, handsRoot } = api;
    const P0 = P(s), E = stage.ENC;
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z);
    const RY = encFace(stage, api, P0);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.03, smoothK);

    sfx(0.55, 'n5askA');                                        // 2.04 → 2.59
    sfx(3.10, 'e5A1'); encTalk(stage, step, 3.10, 8.75, stage.ENC_TALK[0]);   // → 11.85
    // in on him for the story
    camTo(3.10, 12.4, P0, shot(P0, E, IN), smoothK);
    sfx(12.50, 'e5A2'); encTalk(stage, step, 12.50, 5.41, stage.ENC_TALK[1]); // → 17.91
    sfx(18.50, 'e5A3'); encTalk(stage, step, 18.50, 8.75, stage.ENC_TALK[0]); // → 27.25
    // and wider again for the attachment line, so the camp is around it
    camTo(27.0, 37.6, shot(P0, E, IN), shot(P0, E, WIDE, 1.66), smoothK);
    api.lens(12.4, 27.0, api.CAM_FOV, 61, smoothK); api.lens(27.0, 37.0, 61, api.CAM_FOV, smoothK);   // (v35.0, R244) slowly nearer by the lens alone while he tells it: the boy looks at the man and not at the rank; and back as the shot itself widens
    sfx(27.90, 'e5A4'); encTalk(stage, step, 27.90, 9.40, stage.ENC_TALK[1]); // → 37.30  · the teaching
    /* v14.1: THE CLOSING THEME IS 44 SECONDS LONG AND IT WAS CUED 0.2 s
       BEFORE THE FADE. Every cue a scene fires joins `cineVoices`, and
       `cineEnd`'s `stopCineVoices` keeps only the sources in `liveVoices` —
       the voice takes — so the theme that closes the whole episode was
       ramped out 3.4 s after it started, in three of the four endings, and
       was never cued at all in the fourth. It comes in under his last
       answer now, where the bed is what a closing theme is for, and hands
       over to `n5close` and the card. Measured flat at about -24 dBFS RMS
       for its first 36 s, so there is no swell to miss and nothing to
       re-cut; at 0.75 under the v5.27 duck it sits ~17 dB below the cast. */
    sfx(34.20, 'e5theme', 1.0);
    sfx(38.10, 'e5A5'); encTalk(stage, step, 38.10, 5.56, stage.ENC_TALK[0]); // → 43.66
    encGo(stage, api, 44.2, P0.x, RY, 8.6, 7.5);
    craneOut(api, E, shot(P0, E, WIDE, 1.66), 44.5, 44.2, P0.x, Y_E);
    sfx(45.00, 'n5close');                                      // v15.3: → 56.47, inside the scene
    fade(59.0, 61.8, 0, 1);                                     // the theme alone for 2.5 s, then slowly black
    sfxFade(59.0, 61.8, 'e5theme');                             // and the music goes down with the picture
    step(62.2, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* B · THE CONFIRMATION (best) — he says it first, and the encik tells him
     the whole of it because he has earned it. */
  function scLetGo(c, s, api) {
    const { step, sfx, sfxFade, fade, camTo, yawTo, pitchTo, faceFrom, smoothK, stage, handsRoot } = api;
    const P0 = P(s), E = stage.ENC;
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z);
    const RY = encFace(stage, api, P0);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.03, smoothK);

    sfx(0.55, 'n5askB');                                        // 1.72 → 2.27
    sfx(2.90, 'e5B1'); encTalk(stage, step, 2.90, 1.65, stage.ENC_TALK[0]);   // → 4.55
    camTo(2.90, 18.0, P0, shot(P0, E, IN), smoothK);
    sfx(5.20, 'e5B2'); encTalk(stage, step, 5.20, 12.36, stage.ENC_TALK[1]);  // → 17.56
    sfx(18.20, 'e5B3'); encTalk(stage, step, 18.20, 7.71, stage.ENC_TALK[0]); // → 25.91
    camTo(25.8, 32.6, shot(P0, E, IN), shot(P0, E, WIDE, 1.66), smoothK);
    api.lens(5.2, 25.6, api.CAM_FOV, 61, smoothK); api.lens(25.8, 32.2, 61, api.CAM_FOV, smoothK);   // (v35.0, R244) slowly nearer by the lens alone while he tells it: the boy looks at the man and not at the rank; and back as the shot itself widens
    sfx(24.00, 'e5theme', 1.0);                                 // the close, under his last answer
    sfx(26.60, 'e5B4'); encTalk(stage, step, 26.60, 4.52, stage.ENC_TALK[1]); // → 31.12  · quiet, first time in years
    encGo(stage, api, 31.9, P0.x, RY, 8.6, 7.5);
    craneOut(api, E, shot(P0, E, WIDE, 1.66), 32.6, 31.9, P0.x, Y_E);    // from where the widening above ends
    sfx(32.70, 'n5close');                                      // v15.3: → 44.17, inside the scene
    fade(46.7, 49.5, 0, 1);
    sfxFade(46.7, 49.5, 'e5theme');
    step(49.9, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* C · THE ONE LINE (worst) — he brushes it off, and the encik does not
     answer that. One sentence, and he goes. The shortest scene in the
     episode, by design. */
  function scStress(c, s, api) {
    const { step, sfx, sfxFade, fade, camTo, yawTo, pitchTo, faceFrom, smoothK, stage, handsRoot } = api;
    const P0 = P(s), E = stage.ENC;
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z);
    const RY = encFace(stage, api, P0);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.03, smoothK);

    sfx(0.55, 'n5askC');                                        // 1.96 → 2.51
    // a beat of nothing: he does not answer that straight away
    camTo(2.6, 12.4, P0, shot(P0, E, 1.75), smoothK);
    api.lens(3.6, 11.4, api.CAM_FOV, 66, smoothK); api.lens(11.5, 12.7, 66, api.CAM_FOV, smoothK);   // (v35.0, R244) slowly nearer by the lens alone while he tells it: the boy looks at the man and not at the rank; and back as the shot itself widens
    sfx(3.60, 'e5C'); encTalk(stage, step, 3.60, 8.12, stage.ENC_TALK[0]);    // → 11.72
    /* v14.1: and THIS scene had no `e5theme` at all — a player who picks the
       worst option was the one player who reached the end of the episode
       with no music under it. */
    sfx(7.40, 'e5theme', 1.0);
    encGo(stage, api, 12.5, P0.x, RY, 8.6, 7.5);
    craneOut(api, E, shot(P0, E, 1.75), 12.8, 12.5, P0.x, Y_E);
    sfx(13.30, 'n5close');                                      // v15.3: → 24.77, inside the scene
    fade(27.3, 30.1, 0, 1);
    sfxFade(27.3, 30.1, 'e5theme');
    step(30.5, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* D · THE REASON (bad) — he asks to be owed an answer, and gets one: the
     boy the encik told once, and what it cost him. */
  function scWhy(c, s, api) {
    const { step, sfx, sfxFade, fade, camTo, yawTo, pitchTo, faceFrom, smoothK, stage, handsRoot } = api;
    const P0 = P(s), E = stage.ENC;
    const Y_E = faceFrom(P0.x, P0.z, E.x, E.z);
    const RY = encFace(stage, api, P0);
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 1.0, s.yawRot, Y_E, smoothK);
    pitchTo(0, 1.0, s.pitchX, 0.03, smoothK);

    sfx(0.55, 'n5askD');                                        // 2.04 → 2.59
    sfx(3.10, 'e5D1'); encTalk(stage, step, 3.10, 10.42, stage.ENC_TALK[1]);  // → 13.52
    camTo(3.10, 14.2, P0, shot(P0, E, IN), smoothK);
    sfx(14.30, 'e5D2'); encTalk(stage, step, 14.30, 4.52, stage.ENC_TALK[0]); // → 18.82
    camTo(19.0, 27.4, shot(P0, E, IN), shot(P0, E, WIDE, 1.66), smoothK);
    api.lens(4.0, 18.8, api.CAM_FOV, 61, smoothK); api.lens(19.0, 27.0, 61, api.CAM_FOV, smoothK);   // (v35.0, R244) slowly nearer by the lens alone while he tells it: the boy looks at the man and not at the rank; and back as the shot itself widens
    sfx(18.00, 'e5theme', 1.0);                                 // the close, under his last answer
    sfx(19.50, 'e5D3'); encTalk(stage, step, 19.50, 7.00, stage.ENC_TALK[1]); // → 26.50
    encGo(stage, api, 27.2, P0.x, RY, 8.6, 7.5);
    craneOut(api, E, shot(P0, E, WIDE, 1.66), 27.4, 27.2, P0.x, Y_E);    // from where the widening above ends
    sfx(28.00, 'n5close');                                      // v15.3: → 39.47, inside the scene
    fade(42.0, 44.8, 0, 1);
    sfxFade(42.0, 44.8, 'e5theme');
    step(45.2, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

