  /* ------------------------------------------------- A · LOOK BEHIND THE BED
     The worst answer, and the bravest, which is the teaching. He takes the
     edge of the mattress and puts his face over the slot, and the slot has
     been waiting for exactly that.                                        */
  /* (v35.0) His own hand comes down, out of the picture, as he stops walking. It is the hand that swings in play: a scene that gave it nothing to do left it standing in the lens, one
     still thing, to the end, over whoever was speaking. (Its place is given back unseen; the engine gives its switch back when the scene is over.) */
  function handDown(api, t0, t1) {
    const { tr, step, smoothK, armR } = api, y = armR.position.y;
    tr(t0, t1, k => { armR.position.y = y - 0.42 * k; }, smoothK);
    step(t1, () => { armR.visible = false; });
    tr(t1 + 0.05, t1 + 0.1, k => { armR.position.y = y - 0.42 * (1 - k); });
  }
  function scLook(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            stage, camera, ghost, ghostOpacity, ghostLight,
            handsRoot, armR } = api;
    const P = { x: BEDSIDE.x, y: EYE, z: BEDSIDE.z };
    const GAPW = { x: stage.GAP.x, z: stage.BED.z - 0.10 };

    camTo(0, 1.0, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, P);
    yawTo(0, 1.0, s.yawRot, faceFrom(P.x, P.z, GAPW.x, GAPW.z));
    pitchTo(0, 1.0, s.pitchX, -0.30);
    step(0, () => { ghostOpacity(0); });

    // the hand goes down onto the mattress, and he leans out over the gap
    tr(1.2, 3.2, k => {
      handsRoot.position.set(-0.10 * k, 0.12 * k, -0.05 * k);
      armR.rotation.set(0.50 - 0.34 * k, 0.28 - 0.20 * k, -0.48 + 0.22 * k);
    });
    camTo(1.2, 3.4, P, { x: P.x - 0.52, y: 1.02, z: P.z - 0.06 });
    pitchTo(1.2, 3.4, -0.30, -0.86);
    sfx(1.3, 'bedcreak', 0.7);
    sfx(2.0, 'breath', 0.7);

    // she is IN the slot, face up, and she was there before he looked
    step(3.3, () => {
      ghost.position.set(stage.GAP.x - 0.03, 0, stage.BED.z - 0.05);
      ghost.rotation.y = Math.PI / 2;
    });
    tr(3.35, 3.9, k => { ghostOpacity(k); ghostLight.intensity = 2.2 * k; }, rawK);
    sfx(3.5, 'strings', 0.9);
    sfx(3.85, 'boom');
    sfx(4.0, 'vgasp');
    sfx(4.35, 'gscream', 0.9);

    // he goes backwards, and the room tilts with him
    camTo(4.0, 5.2, { x: P.x - 0.52, y: 1.02, z: P.z - 0.06 },
                    { x: P.x + 0.34, y: 1.50, z: P.z + 0.55 }, rawK);
    pitchTo(4.0, 5.2, -0.86, -0.14, rawK);
    /* (v35.0) on a phone his eyes stay on her as he goes: the look that did not turn left her half outside the edge for the whole of the scare */
    const N = narrowOf(api), Y_SLOT = faceFrom(P.x, P.z, GAPW.x, GAPW.z);
    if (N) yawTo(4.0, 5.2, Y_SLOT, Y_SLOT + (faceFrom(P.x + 0.34, P.z + 0.55, stage.GAP.x - 0.03, stage.BED.z - 0.05) - Y_SLOT) * 0.8 * N, rawK);
    tr(4.0, 6.2, k => { camera.rotation.z = 0.16 * Math.sin(k * Math.PI * 1.5); }, rawK);
    tr(4.0, 6.4, k => { stage.noteStorm = 1 + 5 * Math.sin(Math.PI * k); }, rawK);
    sfx(4.6, 'scream');
    sfx(5.4, 'dread', 0.7);
    fade(5.4, 7.0, 0, 1);
    sfx(6.0, 'boom');

    c.endFade = 1;
  }

  /* ----------------------------------------------------- B · CALL FOR MOTHER
     The best answer, and it is made of a long nothing. He shouts, and for
     four seconds the room does not care. Then a door down the hall, slippers
     on terrazzo, and the light arrives before she does.

     And then SHE arrives, which she did not use to. Until v4.6 this scene
     opened the door by rotating it toward SHUT, the room went warm because a
     point light does not care about a closed leaf, and the best answer in the
     chapter was a door closing in your face with a voice behind it. Now the
     door opens the way that door opens, she is in it, she comes in, she says
     her line to your face, and she goes out and shuts it behind her — which
     is Chad's ask, and also the teaching: you called across the edge of what
     you could handle, and somebody came.                                  */
  function scCall(c, s, api) {
    const { tr, step, sfx, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            stage, ghostOpacity, ghostLight, vmHemi, vmKey } = api;
    const P = { x: MIDROOM.x, y: EYE, z: MIDROOM.z };
    const doorAt = { x: stage.DOOR.x, z: stage.R.z };
    const mum = stage.mother;
    // where she stands: out in the corridor, then just inside the door
    const OUT = { x: stage.MUM.x, z: stage.MUM.z };
    const IN = { x: 1.10, z: 1.94 };
    const BACKOUT = { x: 1.42, z: 3.04 };        // clear of the closing leaf
    const mumAt = (x, z) => { mum.position.x = x; mum.position.z = z; };
    handDown(api, 0.1, 0.9);

    camTo(0, 0.9, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, P);
    yawTo(0, 0.9, s.yawRot, faceFrom(P.x, P.z, doorAt.x, doorAt.z));
    pitchTo(0, 0.9, s.pitchX, -0.02);
    step(0, () => {
      ghostOpacity(0);
      mum.visible = false;
      mum.rotation.y = Math.PI;          // she faces the room the whole time
      mumAt(OUT.x, OUT.z);
    });

    // the shout
    sfx(1.0, 'v2call', 1);               // 4.7 s of it, and nothing under it
    tr(1.0, 1.5, k => { stage.noteStorm = 1 + 2 * Math.sin(Math.PI * k); }, rawK);

    /* And then nothing, for four seconds, which is the longest thing in this
       chapter. The camera does not cut and does not move; only the fan is
       still going round.                                                  */
    sfx(1.6, 'clock', 0.55);
    tr(1.5, 5.6, () => {}, rawK);
    sfx(3.2, 'breath', 0.6);

    // her own door, down the hall. Then slippers on terrazzo, coming.
    sfx(5.8, 'doorcreak', 0.6);
    sfx(6.4, 'hallsteps', 0.85);
    tr(6.4, 8.6, k => { stage.hallLight.intensity = 3.4 * k; }, rawK);

    /* The door swings OPEN — outward, into the corridor, the way it is hung —
       and she is standing in it before it has finished. The warm rectangle
       arrives first and she is a silhouette in it, which is what a doorway at
       night does to anybody standing in one.                              */
    tr(7.6, 9.0, k => {
      stage.door.rotation.y = stage.DOOR_AJAR + (stage.DOOR_OPEN - stage.DOOR_AJAR) * k;
    }, smoothK);
    step(7.9, () => { mum.visible = true; mumAt(OUT.x, OUT.z); });
    /* in, over four unhurried steps, and she stops an arm's length away.
       v5.02: those are now REAL steps. The glide covers 0.96 m in 1.8 s
       (0.53 m/s) and the clip's own take walks at 0.48 m/s, so her feet
       land within a tenth of the ground they cover and nothing skates.
       The group-level bob that used to fake this is GONE — the clip's hips
       carry it, and running both read as a limp.                       */
    step(8.2, () => { stage.mumPlay('walkstart', 1, 0.22); });
    /* and she STOPS, on the take that exists for stopping. Snapping from
       mid-stride to a standing idle is the thing that read as unnatural:
       the legs were still swinging and then they simply were not. The
       glide is one eased span, so it decelerates under the stop take. */
    step(9.5, () => { stage.mumPlay('walkstop', 1, 0.3); });
    tr(8.2, 10.2, k => {
      mumAt(OUT.x + (IN.x - OUT.x) * k, OUT.z + (IN.z - OUT.z) * k);
    }, smoothK);
    // the hall light reaches the hands too, because it reaches everything
    tr(7.6, 9.6, k => {
      vmHemi.intensity = 0.55 + 0.5 * k;
      vmKey.intensity = 0.50 + 0.4 * k;
    }, rawK);
    sfx(8.6, 'chime', 0.5);

    // and the cold goes out of the room with the dark
    tr(7.8, 10.4, k => {
      ghostOpacity(0);
      ghostLight.intensity = 0;
      stage.fireLight.intensity = 3.4 * (1 + 0.5 * k);
    }, rawK);

    step(10.6, () => { stage.mumPlay('idle', 1, 0.5); });   // settled, breathing
    // "What is it? Go back to sleep." — said to his face, five seconds of it
    sfx(10.6, 'v2ma', 0.95);
    api.lens(10.8, 15.4, api.CAM_FOV, 61, smoothK); api.lens(17.2, 20.8, 61, api.CAM_FOV, smoothK);   // (v35.0, R244) nearer to her while she says it; the room again as the door goes to
    /* v4.8 nodded her head procedurally; v5.02 gives her the real talking
       take, which moves her shoulders and hands too. mumTalk stays set so
       that a session where the clips never downloaded still gets the nod. */
    step(10.9, () => { stage.mumPlay('talk', 1, 0.45); });
    tr(10.5, 15.6, (k) => {
      stage.mumTalk = k < 0.08 ? k / 0.08 : (k > 0.92 ? (1 - k) / 0.08 : 1);
    }, rawK);
    step(10.2, () => { mum.position.y = 0; mum.rotation.z = 0; });

    /* She goes out backwards, which is what anybody does when they are still
       looking at you and reaching for the handle — and it keeps her face on
       screen instead of her back. */
    /* SHE FINISHES THE SENTENCE BEFORE SHE MOVES. v4.6 started her backing
       out at 11.6 — one second into a five-second line — which was harmless
       when the walk was a fake glide and nothing was playing anyway. With a
       real talking take it is not harmless: the walk clip takes the body
       back and she delivers four fifths of her only line while retreating
       behind a closing door. The whole tail of this scene therefore shifts
       ~3.8 s later. She stands and says it; then she goes.
       Backing out is still the one move Mixamo has no take for, and a walk
       run in REVERSE is one: `walkstop` is a walk settling to a halt, so
       played backwards it is a stand breaking into a backwards walk. */
    step(15.4, () => { stage.mumPlay('walkstop', -1, 0.3); });
    tr(15.4, 17.4, k => {
      mumAt(IN.x + (BACKOUT.x - IN.x) * k, IN.z + (BACKOUT.z - IN.z) * k);
    }, smoothK);
    sfx(16.8, 'hallsteps', 0.45);

    /* And she shuts it. The leaf swings back across her as it comes, so she
       is gone behind it before it lands — which is why she is hidden a beat
       AFTER the latch and not before it.                                  */
    tr(17.4, 19.0, k => {
      stage.door.rotation.y = stage.DOOR_OPEN * (1 - k);   // all the way to the latch
    }, smoothK);
    sfx(17.5, 'doorcreak', 0.7);
    sfx(18.9, 'clang', 0.35);
    step(19.1, () => { mum.visible = false; });
    // a line of light under a shut door, and the room is his again
    tr(18.4, 20.2, k => { stage.hallLight.intensity = 3.4 - 2.85 * k; }, rawK);

    // he looks at the gap once more. It is a gap.
    yawTo(19.4, 20.8, faceFrom(P.x, P.z, doorAt.x, doorAt.z),
                      faceFrom(P.x, P.z, stage.GAP.x, stage.BED.z));
    pitchTo(19.4, 20.8, -0.02, -0.26);
    /* v5.18: 18.9, not 20.0. It still starts well after Ma has finished at
       15.6, and at River's 4.52 s (VALF's was 3.47) it now ends at 23.4 —
       just inside the scene, which is written to outlast it. */
    sfx(18.9, 'vrelief', 0.9);           // starts after v2ma has finished, at 15.6
    tr(20.8, 23.5, () => {}, rawK);      // and the scene outlasts it

    c.keep.ghostGone = true;
    c.endFade = 0;                       // this one does NOT end on black
  }

  /* ------------------------------------------------------ C · LEAVE THE ROOM
     Distance, taken calmly. Out the far side, three steps, the corridor. And
     at the threshold he turns back, and the room is perfectly ordinary —
     until the door closes itself.

     That is what it always said it did. What it did until v4.6 was push the
     door toward SHUT as he walked into it, step through into a 2.6 m square
     of nothing, and turn to face a blank wall for the last four seconds
     while the door swung closed behind his head, off camera. Three fixes,
     all of them geography: the door opens outward now, there is a corridor
     to come out into, and the turn is a turn BACK — so the shot the writing
     always described is the shot that plays.

     The standing spot matters and is not free: it is 1.24 m from the hinge,
     which is a clear 38 cm outside the leaf's swing, so the door that closes
     on the room does not close through the camera.                       */
  function scLeave(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, faceFrom, rawK, smoothK,
            stage, ghostOpacity } = api;
    const P = { x: MIDROOM.x, y: EYE, z: MIDROOM.z };
    const doorAt = { x: stage.DOOR.x, z: stage.R.z };
    // out in the corridor, off to the latch side, looking back through the door
    const OUTSIDE = { x: 1.15, y: EYE, z: stage.HALL.z0 + 1.00 };
    const BACK = faceFrom(OUTSIDE.x, OUTSIDE.z, stage.DOOR.x, stage.HALL.z0);

    camTo(0, 0.9, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, P);
    yawTo(0, 0.9, s.yawRot, faceFrom(P.x, P.z, doorAt.x, doorAt.z));
    pitchTo(0, 0.9, s.pitchX, -0.06);
    step(0, () => { ghostOpacity(0); });
    handDown(api, 0.1, 0.9);

    sfx(0.9, 'breath', 0.55);

    // he does not run. Three steps, and the door is right there — and it
    // goes open ahead of him rather than swinging into his face.
    camTo(1.4, 3.6, P, DOORWAY, rawK);
    bob(1.4, 3.6, 2.0, 0.030);
    for (let i = 0; i < 4; i++) sfx(1.6 + i * 0.52, 'step');
    tr(2.2, 3.5, k => {
      stage.door.rotation.y = stage.DOOR_AJAR + (stage.DOOR_OPEN - stage.DOOR_AJAR) * k;
    }, smoothK);
    tr(2.4, 4.6, k => { stage.hallLight.intensity = 1.6 * k; }, rawK);

    // out into the corridor, and at the threshold he turns back
    camTo(3.6, 5.2, DOORWAY, OUTSIDE, rawK);
    bob(3.6, 5.2, 1.9, 0.026);
    yawTo(4.0, 6.0, faceFrom(P.x, P.z, doorAt.x, doorAt.z), BACK, smoothK);
    pitchTo(4.0, 6.0, -0.06, -0.02);
    for (let i = 0; i < 2; i++) sfx(3.9 + i * 0.52, 'step');

    /* The room is ordinary. That is the shot, and now it is actually the
       shot: the bedroom framed in its own doorway, nothing in it, no music,
       the fan going round. Four seconds of it.                           */
    sfx(6.4, 'vrelief', 0.75);
    tr(6.2, 8.6, () => {}, rawK);

    // and then the door swings shut on it, gently, on nothing
    tr(8.6, 10.2, k => {
      stage.door.rotation.y = stage.DOOR_OPEN * (1 - k) - 0.04 * k;
    }, smoothK);
    sfx(8.7, 'doorcreak', 0.7);
    sfx(10.0, 'clang', 0.35);
    sfx(10.2, 'dread', 0.5);
    fade(10.2, 11.8, 0, 1);

    c.keep.ghostGone = true;
    c.endFade = 1;
  }

  /* ------------------------------------------------ D · STAY SILENT & STILL
     Endurance, which is not the same as a solution. He lies back and fixes
     on the fan, and time passes, and nothing is resolved — and beside his
     head the mattress takes someone's weight.                            */
  function scStill(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            stage, camera, ghost, ghostOpacity, ghostLight, armR } = api;

    camTo(0, 1.4, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, PILLOW, smoothK);
    /* (v35.0) UP AT THE FAN, which is what he counts ("You lie still and count the fan going round"): it hangs over the room's middle, toward his feet, and looked
       at with his face to the window it was behind the top of the picture for the whole scene: twelve seconds of bare dark ceiling. He turns as he lies down. */
    yawTo(0, 2.3, s.yawRot, faceFrom(PILLOW.x, PILLOW.z, 0, -0.20), smoothK);
    pitchTo(0, 1.4, s.pitchX, 0.95, smoothK);     // flat on his back
    step(0, () => { ghostOpacity(0); armR.visible = false; });
    sfx(0.6, 'bedcreak', 0.6);
    sfx(1.5, 'breath', 0.8);

    /* Time passing, told by the only two clocks in the room: the fan, and
       the bar of streetlight crawling across the ceiling. */
    sfx(2.0, 'clock', 0.7);
    sfx(2.2, 'fan', 0.55);
    tr(2.0, 9.0, k => {
      stage.street.intensity = REST_STREET * (1 - 0.45 * k);
      stage.street.position.x = stage.WIN.x - 0.6 + 1.9 * k;
    }, rawK);
    sfx(4.4, 'heart', 0.55);
    sfx(6.6, 'whisper', 0.35);

    // and beside his head, the mattress goes down
    sfx(8.6, 'bedcreak', 0.95);
    tr(8.6, 10.0, k => {
      stage.mattress.position.y = 0.44 - 0.035 * k;
      stage.blanket.position.y = 0.55 - 0.030 * k;
    }, smoothK);
    tr(9.0, 10.4, k => { camera.rotation.z = 0.05 * k; }, rawK);
    sfx(9.0, 'boom');
    sfx(9.3, 'gsigh', 0.7);

    // he does not look. The scene simply ends, which is the point of it.
    tr(10.4, 12.2, () => {}, rawK);
    sfx(11.0, 'dread', 0.6);
    fade(11.0, 13.0, 0, 1);
    step(13.0, () => { armR.visible = true; });

    c.endFade = 1;
  }

  // the streetlight's own intensity, read once so scene D can dim from it
  // rather than from a number that would drift if the light were re-tuned
  let REST_STREET = 20;

