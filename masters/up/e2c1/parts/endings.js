  /* ---------------------------------------------------------- the scenes
     Four, docs/V7.1-E2C1-PLAN.md §10, every one from the pillow at three in
     the morning with the shower running in the block. The hands go away
     (the v4.91 rule) and come back on the last step; the engine restores
     the bed, the door, the water and the sleepers from stage.snap(). */
  const P = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });

  /* A · GET UP AND OPEN THE TOILET DOOR (24.4 s). Up off the pillow, to
     the door, in; the tiles under one tube; the shower running in the far
     cubicle; the water stops by itself as he reaches it; nobody; a drop;
     and turning back, for a tenth of a second at the corridor's end, the
     figure — then black and his line. */
  function scOpen(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, handsRoot } = api;
    const P0 = P(s);
    const STAND = { x: stage.hisBed.x + 1.0, y: 1.62, z: stage.hisBed.z + 0.3 };
    const ATDOOR = { x: stage.DOOR_WC.x, y: 1.62, z: stage.R.z - 0.7 };
    const INSIDE = { x: stage.DOOR_WC.x, y: 1.62, z: 5.1 };
    const NEAR = { x: stage.WATER_AT.x, y: 1.58, z: 5.65 };      // in the far cubicle's own lane: from beside it the partition hides the water
    const END = { x: stage.BLOCK.x0 + 0.45, z: 5.3 };
    const Y_DOOR = faceFrom(STAND.x, STAND.z, stage.DOOR_WC.x, stage.R.z);
    const Y_IN = faceFrom(INSIDE.x, INSIDE.z, stage.WATER_AT.x, stage.WATER_AT.z);
    const Y_NEAR = faceFrom(NEAR.x, NEAR.z, stage.WATER_AT.x, stage.WATER_AT.z);
    const Y_END = faceFrom(NEAR.x, NEAR.z, END.x, END.z);
    step(0, () => { handsRoot.visible = false; stage.ghostAlpha(stage.ghostFig, 0); });
    // 0–2.6 up off the bed
    sfx(0.6, 'bunkcreak', 0.6);
    camTo(0.3, 2.6, P0, STAND, smoothK);
    yawTo(0.3, 2.6, s.yawRot, Y_DOOR, smoothK);
    pitchTo(0.3, 2.6, s.pitchX, 0.0, smoothK);
    // 2.8–6.0 to the door, soft
    sfx(2.8, 'bootsrun', 0.32);
    camTo(2.8, 6.0, STAND, ATDOOR, smoothK);
    // 6.2 the door, into the block
    sfx(6.2, 'dooropen2', 0.8);
    tr(6.2, 7.4, k => { stage.doorPivot.rotation.y = stage.DOOR_AJAR + (stage.DOOR_OPEN - stage.DOOR_AJAR) * k; }, smoothK);
    camTo(7.2, 10.5, ATDOOR, INSIDE, smoothK);
    yawTo(7.2, 10.5, Y_DOOR, Y_IN, smoothK);
    tr(7.0, 9.0, k => { duck('showerrun', 1 + 0.6 * k); }, rawK);
    // 10.5–15 down the corridor toward the water
    camTo(10.5, 15.0, INSIDE, NEAR, smoothK);
    yawTo(10.5, 15.0, Y_IN, Y_NEAR, smoothK);
    sfx(11.0, 'n1A1');                          // 3.55 s → 14.6
    // 15.0 it stops. By itself.
    sfx(15.0, 'showeroff', 0.9);
    step(15.0, () => { stage.setShower(false); });
    tr(15.0, 16.0, k => { duck('showerrun', 1.6 * (1 - k)); }, rawK);
    sfx(15.7, 'n1omg');                         // v10.4: "Oh my god..." 1.65 s -> 17.3 (Chad: "in a scared voice")
    sfx(17.8, 'drip', 0.8);
    // 18.6–21 turning back down the corridor — and the figure at its end
    yawTo(18.6, 20.8, Y_NEAR, Y_END, smoothK);
    pitchTo(18.6, 20.8, 0.0, 0.02, smoothK);
    sfx(20.8, 'dread', 0.9);
    sfx(20.45, 'ghostrun', 0.9);                // v10.4: eerie running footsteps under the run (2.5 s, receding)
    /* v9.7, Chad: "I want to change that so that the player can see the
       soldier running and going into the wall and disappear."

       He fades in mid-stride 2.3 m down the corridor and RUNS away from the
       lens into the end wall the camera is already pointed at: 2.85 m in
       1.21 s, which is 2.36 m/s against `Running`'s own measured stride speed
       of 2.46-2.68 (v9.3), so his feet carry him rather than the group
       gliding under a take. He is on screen for 1.2 s, against the tenth of
       a second the old pop-in gave — long enough to be sure of what you saw,
       which is the whole of Chad's ask. */
    const RUN_A = { x: END.x + 1.95, z: 5.3 };             // -3.60, 2.3 m down the corridor from the lens
    const RUN_B = { x: stage.BLOCK.x0 - 0.45, z: 5.3 };    // -6.45, three quarters of a metre INSIDE the tile
    const RUN_T0 = 20.55, RUN_T1 = 21.76;                  // 2.85 m in 1.21 s = 2.36 m/s
    step(RUN_T0, () => {
      const g = stage.ghostFig;
      g.group.position.set(RUN_A.x, 0, RUN_A.z);
      g.group.rotation.y = -Math.PI / 2;          // running toward -x, into the end wall
      stage.ghostAlpha(g, 0);
      g.play('Running', 1, 0.12);
    });
    tr(RUN_T0, RUN_T0 + 0.22, k => { stage.ghostAlpha(stage.ghostFig, k); }, rawK);
    tr(RUN_T0, RUN_T1, k => {
      stage.ghostFig.group.position.x = RUN_A.x + (RUN_B.x - RUN_A.x) * k;
    }, rawK);
    /* the inner face of the end wall is at BLOCK.x0, which he reaches at 21.55.
       He still depth-TESTS with `depthWrite` off, so the tile occludes him as
       he enters it; the alpha only has to finish what the wall has started. */
    tr(21.50, RUN_T1, k => { stage.ghostAlpha(stage.ghostFig, 1 - k); }, rawK);
    step(RUN_T1 + 0.05, () => {
      const g = stage.ghostFig;
      stage.ghostAlpha(g, 0);
      if (g.idle) g.play(g.idle, 1, 0);
      g.group.position.set(stage.GHOST_FIG_HOME.x, 0, stage.GHOST_FIG_HOME.z);
      g.group.rotation.y = stage.GHOST_FIG_HOME.ry;
    });
    fade(22.0, 23.1, 0, 1);
    sfx(22.5, 'n1A2');                          // 2.51 s → 25.0
    step(25.3, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* B · STAY STILL AND LISTEN (22.6 s). The ceiling, the fan turning, the
     clock's red on the wall; the shower held at the block's distance; his
     line; at fourteen the water stops — by itself; his second line; the
     long hold; a drop. */
  function scListen(c, s, api) {
    const { tr, step, sfx, fade, yawTo, pitchTo, rawK, smoothK, duck, stage, handsRoot } = api;
    step(0, () => { handsRoot.visible = false; });
    yawTo(0, 3.0, s.yawRot, stage.LIE_YAW, smoothK);
    pitchTo(0, 3.0, s.pitchX, 0.95, smoothK);      // v7.2: 1.15 looked into the top bunk's slab; the fan and the clock's spill share this frame
    tr(0, 4.0, k => { duck('showerrun', 1 - 0.35 * k); }, rawK);
    sfx(2.0, 'n1B1');                           // 4.13 s → 6.1
    sfx(8.4, 'ghostlaugh', 0.85);               // v10.4: an eerie male laugh, echoing in the block, while the water still runs (5.0 s -> 13.4)
    sfx(14.0, 'showeroff', 0.7);
    step(14.0, () => { stage.setShower(false); });
    tr(14.0, 15.0, k => { duck('showerrun', 0.65 * (1 - k)); }, rawK);
    sfx(15.4, 'n1B2');                          // 2.51 s → 17.9
    sfx(19.5, 'drip', 0.7);
    fade(20.6, 22.4, 0, 1);
    step(22.6, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* C · WHISPER TO YOUR BUNKMATE (18.2 s). The head turns to the next bed;
     the whisper; a beat; his blanket shifts; "Huh? ...what? Go sleep lah."
     He rolls over. The shower runs on. Back to the ceiling. */
  function scWhisper(c, s, api) {
    const { tr, step, sfx, fade, yawTo, pitchTo, faceFrom, smoothK, stage, handsRoot, THREE } = api;
    const P0 = P(s);
    const nb = stage.sleepers.find(o => o.bed.x < 0 && Math.abs(o.bed.z - 1.5) < 0.01) || null;
    /* (v35.0) a phone looks at his head and chest: aimed at the middle of his bed it saw his shorts, and his face was off its edge as he answered */
    const upright = Math.min(1, Math.max(0, (1 - api.camera.aspect) / 0.35));
    const Y_NEXT = faceFrom(P0.x, P0.z, stage.hisBed.x + (nb ? nb.bed.head * 0.45 * upright : 0), 1.5);
    const ry0 = nb ? nb.obj.rotation.y : 0, rz0 = nb ? nb.obj.rotation.z : 0;
    /* (v35.0) HE TURNS OVER, ABOUT HIMSELF AND TOWARD THE WHISPER. The turn was written for a statue; since v9.1 the neighbour is a body that breathes, whose own origin is not
       under his back: turned about it he went the other way, his head off the far side of the pillow and his shoulder out in the air, and stayed there to the end of the shot. In
       his own frame (the mattress its floor, the pillow at +x) he rolls about his length: his middle stays where it lay and his back on the mattress (half as high as 17 cm and
       half as wide as 29, measured on the take). */
    const lie = nb && nb.rig ? nb.obj.parent : null, mid = new THREE.Vector3(0, 0.17, 0), q0 = nb ? nb.obj.quaternion.clone() : null, arm = new THREE.Vector3(), _v = new THREE.Vector3(), _q = new THREE.Quaternion(), AX = new THREE.Vector3(1, 0, 0);
    if (lie) { lie.updateWorldMatrix(true, false); arm.copy(mid).sub(nb.obj.position).applyQuaternion(q0.clone().invert()); }
    const side = lie && lie.worldToLocal(new THREE.Vector3(P0.x, 0, P0.z)).z < 0 ? -1 : 1;
    const turn = (yaw, roll) => {
      if (!nb) return;
      if (!lie) { nb.obj.rotation.y = ry0 + yaw; nb.obj.rotation.z = rz0 + roll; return; }
      nb.rig.turned = roll * 1.4 * side;
      nb.obj.quaternion.copy(_q.setFromAxisAngle(AX, roll * 1.4 * side).multiply(q0));
      nb.obj.position.copy(mid).sub(_v.copy(arm).applyQuaternion(_q));
      nb.obj.position.y += Math.hypot(0.17 * Math.cos(roll * 1.4), 0.29 * Math.sin(roll * 1.4)) - 0.17;
    };
    step(0, () => { handsRoot.visible = false; });
    tr(0.5, 2.4, k => { stage.nbLight.intensity = 2.8 * k; }, smoothK);     // v7.2: so the man he whispers to can be seen
    yawTo(0.5, 2.0 + 0.2 * upright, s.yawRot, Y_NEXT, smoothK);      // (a phone goes further round, to his face: until the whisper itself)
    pitchTo(0.5, 2.0 + 0.2 * upright, s.pitchX, -0.06, smoothK);
    sfx(2.2, 'n1C1');                           // the whisper, 1.65 s → 3.9
    api.lens(2.6, 8.4, api.CAM_FOV, 62, smoothK); api.lens(10.0, 12.2, 62, api.CAM_FOV, smoothK);   // (v35.0, R244) nearer to the sleeper, whispering
    sfx(5.6, 'blanket', 0.7);
    tr(5.6, 7.2, k => turn(0, 0.22 * Math.sin(k * Math.PI)), smoothK);
    /* v9.6, Chad: he "should at first be in the more idle animated sleeping
       animation, and only change to the groaning or moving one when he starts
       speaking." The take changes on the same frame the line does, so the
       groan is his ANSWER rather than a thing he was doing anyway. (v35.0)
       He stirs into it, nine tenths of a second: as a hard cut his arm was
       somewhere else in one picture, with the lens on him.
       `restore()` puts him back on his own take when the scene ends. */
    step(7.2, () => { if (nb) stage.sleepTake(nb.rig, stage.NB_WAKE, 0.85, 0.9); });
    sfx(7.2, 'b1huh');                          // 3.4 s → 10.6
    sfx(8.8, 'blanket', 0.5);
    tr(8.8, 10.8, k => turn(0.35 * k, 0.30 * k), smoothK);
    yawTo(12.0, 15.0, Y_NEXT, stage.LIE_YAW, smoothK);
    pitchTo(12.0, 15.0, -0.06, 0.95, smoothK);
    fade(16.2, 18.0, 0, 1);
    step(18.2, () => { handsRoot.visible = true; });
    c.endFade = 1;
  }

  /* D · IT'S A GHOST — BLANKET OVER YOUR HEAD (14.0 s, critical). The
     blanket up and the whole screen to BLACK with it; "It's nothing" twice,
     the second time quieter; the shower does NOT stop — it comes up, closer;
     the presence climbs; the boom; the card. The −15 is the choice's own
     delta.
     v10.3, Chad: "instead of drawing that green overlay, just fade the whole
     screen black while his 'its nothing' voiceline plays. Then go to the
     outcomes." The weave (`stage.blanketCam`, v7.1) is no longer raised;
     the dark is the engine's own fade, and it holds to the card. */
  function scBlanket(c, s, api) {
    const { tr, step, sfx, fade, pitchTo, rawK, smoothK, duck, stage, handsRoot, kit } = api;
    step(0, () => { handsRoot.visible = false; });
    sfx(1.0, 'blanket', 0.9);
    fade(1.0, 2.4, 0, 1);
    pitchTo(1.0, 2.2, s.pitchX, 0.3, smoothK);
    sfx(2.8, 'n1D1', 1.0);                      // 2.43 s → 5.2
    sfx(7.2, 'n1D1', 0.55);                     // → 9.6
    sfx(9.8, 'ghostlaugh', 0.8);                // v10.4: the block answers him (5.0 s -> 14.8, under the boom)
    tr(2.0, 11.0, k => { duck('showerrun', 1 + 0.9 * k); }, rawK);
    tr(0, 11.6, k => { if (kit) kit.presence(0.35 + 0.45 * k); }, rawK);
    sfx(11.6, 'boom', 0.9);
    step(14.0, () => { handsRoot.visible = true; if (kit) kit.presence(0.35); });
    c.endFade = 1;
  }

