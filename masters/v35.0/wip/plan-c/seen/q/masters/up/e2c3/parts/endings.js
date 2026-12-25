  /* ---------------------------------------------------------- the scenes
     All four begin where the decision opened: in his scrape, the torch on
     the ground at his feet, the jungle BEHIND him (the sixth spot put him
     facing the ring). `behind` is read off his real yaw, so it is right
     whichever way he stood. Hands hidden in all four. */
  const P = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });
  const behindOf = (s) => ({ x: Math.sin(s.yawRot), z: Math.cos(s.yawRot) });   // yaw θ faces (−sin θ, −cos θ)

  /* A · SHINE THE TORCH ON THE SOURCE OF THE PRESSURE (12.4 s) — Chad's scene.
     The view turns 180 degrees backwards with the beam sweeping the litter,
     and in the half-second before the turn is square a transparent soldier
     is already running into the trees on leaf-litter footsteps — gone before
     there is a full view of him. The beam lands where he was: a pressed
     patch that lifts back by itself. */
  function scShine(c, s, api) {
    const { tr, step, sfx, fade, yawTo, pitchTo, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), B = behindOf(s);
    const Y1 = s.yawRot + Math.PI;
    const AT = { x: P0.x + B.x * 1.35, z: P0.z + B.z * 1.35 };
    const TO = { x: P0.x + B.x * 7.2, z: P0.z + B.z * 7.2 };
    const RUN_T0 = 0.55, RUN_T1 = 2.35;              // 5.85 m in 1.8 s = 3.25 m/s: a sprint
    step(0, () => { handsRoot.visible = false; if (kit && kit.torchOn) kit.torchOn(true); if (kit && kit.hurt) { kit.hurt(null); kit.root(false); } });
    /* the turn: slow off the mark, then the whip */
    yawTo(0.25, 1.35, s.yawRot, Y1, k => k * k * (3 - 2 * k));
    pitchTo(0.25, 1.35, s.pitchX, -0.50, smoothK);      // (v35.0: from -0.58, as far as his head needs: the man at the red lamp stood headless under the bar for seven seconds)
    step(RUN_T0, () => {
      const g = stage.runner;
      g.group.position.set(AT.x, 0, AT.z);
      g.group.rotation.y = Math.atan2(B.x, B.z);       // facing the way he runs
      stage.ghostAlpha(g, 0);
      g.play('Running', 1, 0.1);
      stage.patch.position.set(P0.x + B.x * 1.0, 0.015, P0.z + B.z * 1.0);
      stage.patch.scale.setScalar(1); stage.patch.visible = true;
    });
    tr(RUN_T0, RUN_T0 + 0.18, k => { stage.ghostAlpha(stage.runner, k); }, rawK);
    tr(RUN_T0, RUN_T1, k => {
      stage.runner.group.position.x = AT.x + (TO.x - AT.x) * k;
      stage.runner.group.position.z = AT.z + (TO.z - AT.z) * k;
    }, rawK);
    tr(1.55, RUN_T1, k => { stage.ghostAlpha(stage.runner, 1 - k); }, rawK);
    step(RUN_T1 + 0.05, () => {
      const g = stage.runner;
      stage.ghostAlpha(g, 0);
      if (g.idle) g.play(g.idle, 1, 0);
      g.group.position.set(stage.RUN_HOME.x, 0, stage.RUN_HOME.z);
    });
    sfx(0.55, 'ghostrunleaf', 0.9);
    sfx(1.6, 'ghostlaugh', 0.22);
    /* the litter lifting back where the weight was; the pressure lifts with it */
    sfx(2.5, 'leaflift', 0.7);
    tr(2.5, 3.2, k => { stage.patch.scale.setScalar(1 - 0.85 * k); }, smoothK);
    step(2.6, () => { if (kit) kit.presence(0); });
    step(3.3, () => { stage.patch.visible = false; });
    sfx(3.7, 'n3A1');                            // "...gone. Whatever it was. As soon as the light touched it."
    sfx(8.3, 'n3A2');                            // "I didn't chase it."
    fade(10.6, 11.8, 0, 1);
    step(12.2, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* B · REACH DOWN INTO THE DARK (12.2 s). The torch stays down; the lens
     tilts after his hand into the leaf litter beside the leg — and the
     leaves are moving, something drawing back from his fingers. */
  function scReach(c, s, api) {
    const { tr, step, sfx, fade, yawTo, pitchTo, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), B = behindOf(s);
    step(0, () => { handsRoot.visible = false; if (kit && kit.hurt) { kit.hurt(null); kit.root(false); } });
    /* v11.1 (Chad): the torch goes OFF before the hand goes down — he reaches
       into the dark, which is the option's whole name */
    sfx(0.3, 'torchclick', 0.8);
    step(0.3, () => { if (kit && kit.torchOn) kit.torchOn(false); });
    yawTo(0.5, 1.7, s.yawRot, s.yawRot + 0.55, smoothK);
    pitchTo(0.5, 1.7, s.pitchX, -1.05, smoothK);
    step(0.9, () => {
      stage.patch.position.set(P0.x + B.x * 0.55 - Math.cos(s.yawRot) * 0.35, 0.015, P0.z + B.z * 0.55 + Math.sin(s.yawRot) * 0.35);
      stage.patch.scale.setScalar(1.1); stage.patch.visible = true;
    });
    sfx(2.0, 'leafdraw', 0.85);
    tr(2.0, 3.6, k => { stage.patch.position.x += B.x * 0.0045; stage.patch.position.z += B.z * 0.0045; stage.patch.scale.setScalar(1.1 - 0.5 * k); }, rawK);
    step(2.0, () => { if (kit) kit.presence(0.45); });
    step(3.7, () => { stage.patch.visible = false; });
    pitchTo(3.4, 4.2, -1.05, -0.35, smoothK);
    sfx(4.1, 'n3B1');                            // "Cold. Something was there. Something moved."
    step(5.6, () => { if (kit) kit.presence(0); });
    sfx(8.2, 'n3B2');                            // "I should have looked first."
    fade(10.4, 11.6, 0, 1);
    step(12.0, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* C · ASK YOUR BUDDY IF HE FELT IT (21.4 s). A whisper to the next
     scrape; "Feel what?"; the pressure lifts while he is talking,
     unremarked; two beams facing out into the same dark. */
  function scAsk(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), BD = stage.BUDDY;
    const Y_B = faceFrom(P0.x, P0.z, BD.x, BD.z);
    step(0, () => { handsRoot.visible = false; if (kit && kit.hurt) { kit.hurt(null); kit.root(false); } });
    yawTo(0, 1.2, s.yawRot, Y_B, smoothK);
    pitchTo(0, 1.2, s.pitchX, -0.06, smoothK);
    /* (v35.0) HE TURNS TO THE ONE WHO WHISPERS, as a man does, and it was his ear that answered: his head first, then the rest of him, most of the way round; when the
       leg is spoken of he looks down at it, so his "Nothing there" has something to say it of; and at "Face the front. I face mine" he does. */
    const BY = BD.ry, IN = Math.atan2(Math.sin(Y_B - BY), Math.cos(Y_B - BY)) * 0.8, look = stage.buddyLook;
    tr(2.4, 3.6, k => { look.w = k; }, smoothK);
    tr(2.7, 4.3, k => { stage.buddy.group.rotation.y = BY + IN * k; }, smoothK);
    tr(7.3, 8.2, k => { look.low = 1.35 * k; }, smoothK);
    tr(10.4, 11.4, k => { look.low = 1.35 * (1 - k); }, smoothK);
    tr(15.4, 16.5, k => { look.w = 1 - k; }, smoothK);
    tr(15.6, 17.4, k => { stage.buddy.group.rotation.y = BY + IN * (1 - k); }, smoothK);
    sfx(1.4, 'n3C1');                            // "Eh. You feel that?"
    sfx(3.8, 'b3C1');                            // "Feel what?" 2.43 s → 6.2
    /* v11.4 (Chad: "that soldier should have a talking animation"): the
       buddy on the file's talking take for each of his three lines, back to
       his idle between them — measured against the takes' own lengths */
    const TK = 'Talk_with_Left_Hand_Raised', bd = () => stage.buddy;
    step(3.8, () => { if (bd().acts) bd().play(TK, 1, 0.25); });
    step(5.0, () => { if (bd().acts) bd().play('Idle_3', 1, 0.3); });
    sfx(6.5, 'n3C2');                            // "...my leg. Something pressed on it." 2.51 s → 9.0
    sfx(9.4, 'b3C2');                            // "Nothing there. Maybe root. Or you fell asleep sitting." 4.36 s → 13.8
    step(9.4, () => { if (bd().acts) bd().play(TK, 1, 0.25); });
    step(13.7, () => { if (bd().acts) bd().play('Idle_3', 1, 0.3); });
    step(10.5, () => { if (kit) kit.presence(0); });
    sfx(14.2, 'b3C3');                           // "Face the front. I face mine. Relief at four." 4.83 s → 19.0
    step(14.2, () => { if (bd().acts) bd().play(TK, 1, 0.25); });
    step(19.2, () => { if (bd().acts) bd().play('Idle_3', 1, 0.3); });
    /* the pull up and back over both scrapes */
    camTo(15.0, 20.6, P0, { x: P0.x + 1.2, y: 3.4, z: P0.z + 2.6 }, smoothK);
    yawTo(15.0, 20.6, Y_B, faceFrom(P0.x + 1.2, P0.z + 2.6, (P0.x + BD.x) / 2, (P0.z + BD.z) / 2 - 2), smoothK);
    pitchTo(15.0, 20.6, -0.06, -0.55, smoothK);
    fade(19.8, 21.0, 0, 1);
    step(21.4, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* D · "WHO'S THERE?" (12.5 s). Out loud, across the harbour. Silence, the
     commander's hiss, the buddy's — and the pressure lifts on the frame his
     voice ends, exactly as if answered. Something moves away through the
     undergrowth behind him, unseen. */
  function scWho(c, s, api) {
    const { tr, step, sfx, fade, yawTo, pitchTo, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), B = behindOf(s);
    step(0, () => { handsRoot.visible = false; if (kit && kit.hurt) { kit.hurt(null); kit.root(false); } });
    pitchTo(0, 0.8, s.pitchX, -0.1, smoothK);
    sfx(0.6, 'n3D1');                            // "Who's there?"
    step(2.3, () => { if (kit) kit.presence(0); });
    sfx(3.2, 's3hiss');                          // "TWO. Shut up." 1.88 s → 5.1
    sfx(5.3, 'b3D');                             // "Siao ah?" 1.49 s → 6.8
    /* v11.1 (Chad): the ghost soldier runs away behind him with the laugh,
       as scene A's does — he turns on his own shout and catches the back of
       a man already going */
    const AT = { x: P0.x + B.x * 1.35, z: P0.z + B.z * 1.35 }, TO = { x: P0.x + B.x * 7.2, z: P0.z + B.z * 7.2 };
    const R0 = 5.9, R1 = 7.7;
    yawTo(5.6, 7.0, s.yawRot, s.yawRot + Math.PI, smoothK);
    pitchTo(5.6, 7.0, -0.1, -0.22, smoothK);
    step(R0, () => { const g = stage.runner; g.group.position.set(AT.x, 0, AT.z); g.group.rotation.y = Math.atan2(B.x, B.z); stage.ghostAlpha(g, 0); g.play('Running', 1, 0.1); });
    tr(R0, R0 + 0.18, k => { stage.ghostAlpha(stage.runner, k); }, rawK);
    tr(R0, R1, k => { stage.runner.group.position.x = AT.x + (TO.x - AT.x) * k; stage.runner.group.position.z = AT.z + (TO.z - AT.z) * k; }, rawK);
    tr(6.9, R1, k => { stage.ghostAlpha(stage.runner, 1 - k); }, rawK);
    step(R1 + 0.05, () => { const g = stage.runner; stage.ghostAlpha(g, 0); if (g.idle) g.play(g.idle, 1, 0); g.group.position.set(stage.RUN_HOME.x, 0, stage.RUN_HOME.z); });
    sfx(5.9, 'ghostrunleaf', 0.9);
    sfx(6.4, 'ghostlaugh', 0.3);
    sfx(7.6, 'n3D2');                            // "It stopped. Right when I asked." 3.16 s → 10.8
    fade(10.9, 12.1, 0, 1);
    step(12.5, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

