  /* ----------------------------------------------- A · CONNECT THE LOCATIONS
     The flashbacks. He sits, closes his eyes, and the film goes where he
     goes: three memories on three black stages, each lit its own wrong
     colour, each ending a beat before he is ready to leave it. The realise
     line lands on the third, and the drum stops mid-strike.              */
  function scThink(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;
    const M1 = { x: -41.6, y: 1.28, z: 1.9 };     // in the void deck memory
    const M2 = { x: -38.6, y: 1.05, z: -12.6 };   // at the foot of the bed
    const M3 = { x: -39.71, y: 1.30, z: -30.4 };  // before the wrong-way chair

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    sitDown(api, s);

    // 2.5–5.5 stillness at the table; the room hushes around him
    sfx(3.0, 'v4sit', 0.95);
    tr(3.0, 5.5, k => {
      duck('v4room', 1 - 0.85 * k); duck('clock', 1 - 0.9 * k);
      duck('fan', 1 - 0.9 * k);
    }, rawK);
    step(5.2, () => { stage.setFogDensity(0.0016); stage.memRoot.visible = true; });

    // 5.5–14 MEMORY ONE · the void deck. Ember light, the burner, the dark.
    sfx(5.5, 'memwash', 0.8);
    fade(5.5, 6.1, 0, 1);
    step(6.1, () => { stage.mem1Light.intensity = 3.0; });
    fade(6.2, 7.0, 1, 0);
    sfx(6.3, 'mem1', 0.9);
    const M1A = { x: M1.x - 0.9, y: M1.y, z: M1.z + 1.4 };
    const M1B = { x: M1.x + 0.5, y: M1.y - 0.1, z: M1.z - 1.2 };
    camTo(6.2, 13.6, M1A, M1B, smoothK);
    // the drum sits at world (-40.0, 0.2); both ends of the push face it
    yawTo(6.2, 13.6, faceFrom(M1A.x, M1A.z, -40.0, 0.2),
                     faceFrom(M1B.x, M1B.z, -40.0, 0.2), smoothK);
    pitchTo(6.2, 13.6, -0.05, -0.16, smoothK);
    tr(6.2, 13.6, (k, t2) => {
      stage.mem1Light.intensity = 3.0 * (0.85 + Math.sin(t2 * 7.1) * 0.1 + Math.sin(t2 * 2.3) * 0.08);
    }, rawK);
    sfx(8.0, 'v4thinkA1');

    // 14–23 MEMORY TWO · the bedroom. Cold blue, the fan's sweep, the gap.
    sfx(13.6, 'memwash', 0.8);
    fade(13.6, 14.2, 0, 1);
    step(14.2, () => {
      stage.mem1Light.intensity = 0;
      stage.mem2Light.intensity = 5.5;
      stage.m2Blade.visible = true;
    });
    fade(14.3, 15.1, 1, 0);
    sfx(14.4, 'mem2', 0.9);
    const M2A = { x: M2.x + 1.1, y: M2.y, z: M2.z + 0.4 };
    const M2B = { x: M2.x - 0.3, y: M2.y - 0.15, z: M2.z - 1.1 };
    camTo(14.3, 22.6, M2A, M2B, smoothK);
    // the GAP is at world (-40.87, -14); the slide keeps it framed
    yawTo(14.3, 22.6, faceFrom(M2A.x, M2A.z, -40.87, -14),
                      faceFrom(M2B.x, M2B.z, -40.87, -14), smoothK);
    pitchTo(14.3, 22.6, -0.10, -0.34, smoothK);
    tr(14.3, 22.6, (k, t2) => {
      stage.m2Blade.rotation.y = t2 * 2.2;        // the sweep across the light
      const f = stage.mem2.userData.fan;          // and the fan itself, turning
      if (f) f.rotation.y = t2 * 5.0;
    }, rawK);
    sfx(17.0, 'v4thinkA2');

    // 23–33.5 MEMORY THREE · one red chair in white light, facing him.
    sfx(22.6, 'memwash', 0.8);
    fade(22.6, 23.2, 0, 1);
    step(23.2, () => {
      stage.mem2Light.intensity = 0;
      stage.m2Blade.visible = false;
      stage.mem3Light.intensity = 6.5;
      stage.mem3Wash.intensity = 1.6;
    });
    fade(23.3, 24.0, 1, 0);
    sfx(23.4, 'mem3', 0.95);
    camTo(23.3, 34.9, { x: M3.x, y: M3.y, z: M3.z + 0.2 },
                      { x: M3.x, y: M3.y - 0.08, z: M3.z + 1.55 }, smoothK);
    // dead on: the wrong-way chair at world (-39.71, -28), facing him out
    // of the row that faces the altar — chapter 3's whole image, replayed
    yawTo(23.3, 34.9, faceFrom(M3.x, M3.z + 0.2, -39.71, -28),
                      faceFrom(M3.x, M3.z + 1.55, -39.71, -28), smoothK);
    pitchTo(23.3, 34.9, -0.08, -0.14, smoothK);
    sfx(25.0, 'v4thinkA3');           // 9.87 s measured: it OWNS the shot

    // 35 the drum stops MID-STRIKE, and the memory goes with it
    step(35.0, () => {
      stage.mem3Light.intensity = 0;
      stage.mem3Wash.intensity = 0;
    });
    fade(34.9, 35.4, 0, 1);
    sfx(35.05, 'boom');

    // 36.4–41.4 back at the table, evening, his own hands. The room returns.
    step(36.4, () => { stage.setFogDensity(0.010); stage.memRoot.visible = false; });
    fade(36.4, 37.6, 1, 0);
    camTo(36.4, 41.4, ATTABLE, ATTABLE);
    yawTo(36.4, 41.4, 0, 0);
    pitchTo(36.4, 39.4, -0.06, -0.18, smoothK);   // down, at the table edge
    tr(36.4, 39.9, k => {
      duck('v4room', 0.15 + 0.85 * k); duck('clock', 0.1 + 0.9 * k);
      duck('fan', 0.1 + 0.9 * k);
    }, rawK);
    sfx(38.6, 'chime', 0.5);
    tr(41.4, 43.0, () => {}, rawK);
    fade(43.0, 46.5, 0, 1);
    step(46.4, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------------- B · IGNORE AND SLEEP
     He gives up on thinking, takes the sofa, and the flat lets him drift
     off — then hands him back at three in the morning with the clock gone
     and the kitchen doorway open. Nothing touches him. Nothing needs to. */
  function scSleep(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // 0–3.5 he pushes off toward the sofa
    camTo(0, 2.6, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, SOFAPT, smoothK);
    yawTo(0, 2.6, s.yawRot, Math.PI / 2, smoothK);
    pitchTo(0, 2.6, s.pitchX, 0, smoothK);
    sfx(1.0, 'v4tired');

    // 3.5–7 down onto it, on his back, the fan overhead
    sfx(4.6, 'sofacreak', 0.85);
    camTo(4.4, 6.4, SOFAPT, LYING, smoothK);
    /* (v35.0) on a phone he lies with his face turned a little into the room: straight up, the lamp was cut by the edge and the fan was not there */
    const N = narrowOf(api), UP = 0.95 - 0.15 * N, Y_LIE = Math.PI / 2 - 0.65 * N;
    pitchTo(4.4, 6.4, 0, UP, smoothK);            // face up
    yawTo(4.4, 6.4, Math.PI / 2, Y_LIE, smoothK);

    // 7–12 the lights go, one by one, and the clock walks him down into sleep
    tr(7.0, 9.0, k => { stage.lampLight.intensity = 1.7 * (1 - k); }, smoothK);
    tr(8.5, 10.5, k => { stage.ceilLight.intensity = 3.2 * (1 - k); }, smoothK);
    // the dusk itself has died while he slept: by 3 a.m. the window gives
    // almost nothing, and the doorway needs every bit of that dark
    tr(8.5, 12.0, k => {
      stage.duskFill.intensity = 0.5 * (1 - 0.85 * k);
      stage.outLight.intensity = 0.9 * (1 - 0.85 * k);
    }, smoothK);
    tr(8.0, 12.0, k => {
      duck('v4room', 1 - 0.9 * k); duck('fan', 1 - 0.8 * k);
    }, rawK);
    fade(9.5, 12.5, 0, 1);

    // 12.5–16.5 black, the clock alone, and then not even that
    step(14.6, () => { duck('clock', 0); });
    sfx(15.2, 'nightsilence', 0.9);

    // 16.5–21 three a.m. Same ceiling, wrong light, no clock.
    fade(16.5, 18.5, 1, 0);
    sfx(18.0, 'v4wake3am', 1);
    camTo(16.5, 21.0, LYING, LYING);
    pitchTo(16.5, 21.0, UP, UP);
    yawTo(16.5, 21.0, Y_LIE, Y_LIE);

    /* 21–29.5 the head turns. The kitchen doorway is a black he can feel —
       and NOTHING shows in it. What there is instead (v4.91, Chad's call:
       she is never seen): slippered footsteps crossing the kitchen tiles,
       and a chair leg dragged one hand-span over terrazzo, in a flat with
       one person in it. He watches an empty doorway while the sounds move. */
    const TO_KITCH = faceFrom(LYING.x, LYING.z, -stage.R.x, stage.KDOOR.z);
    pitchTo(21.0, 24.5, UP, 0.10, smoothK);
    yawTo(21.0, 24.5, Y_LIE, TO_KITCH, smoothK);
    sfx(24.0, 'heart', 0.55);
    sfx(24.6, 'hallsteps', 0.75);              // in the kitchen. Slippers. Hers.
    sfx(27.6, 'chair', 0.8);                   // a chair moves where no one is

    // 29.5–33 he sits up hard; the lamp crawls back on; the room is empty
    sfx(29.5, 'boom');
    camTo(29.5, 30.6, LYING, { x: SOFAPT.x, y: 1.25, z: SOFAPT.z }, rawK);
    pitchTo(29.5, 30.6, 0.10, -0.05, rawK);
    tr(29.7, 31.2, (k, t2) => {
      stage.lampLight.intensity = 1.7 * k * (0.6 + Math.abs(Math.sin(t2 * 23)) * 0.4);
    }, rawK);
    sfx(29.9, 'lightbuzz', 0.6);
    sfx(31.4, 'breath', 0.8);
    tr(31.5, 34.0, () => {}, rawK);
    fade(34.0, 37.5, 0, 1);
    step(37.5, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------------- C · PROVOKE THE PRESENCE
     He stands up and dares it — and the flat answers with everything it
     has, in order, and then stops all at once, which is worse. The phone
     rings by itself; when the silence comes, the handset is off the hook.
     He never sees her. He is not given even that much.                   */
  function scProvoke(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, camera, ghostOpacity, handsRoot } = api;
    const CENTRE = { x: 0.2, y: EYE, z: 0.5 };
    const TO_PHONE = faceFrom(CENTRE.x, CENTRE.z, -0.4, stage.R.zNear - 0.3);
    const TO_TV = faceFrom(CENTRE.x, CENTRE.z, -2.8, 0.4);
    const nz = t2 => Math.abs(Math.sin(t2 * 91.7) * 43758.5) % 1;   // deterministic static

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // 0–3 up from the chair, hard — the chair legs bark on the terrazzo
    sfx(0.4, 'sitdown', 1);
    camTo(0, 2.2, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, CENTRE, smoothK);
    yawTo(0, 2.2, s.yawRot, 0.2, smoothK);
    pitchTo(0, 2.2, s.pitchX, 0.02, smoothK);

    // 3–8 the shout, thrown at the whole flat
    sfx(2.6, 'v4taunt');
    api.lens(5.6, 13.2, api.CAM_FOV, 60, smoothK); api.lens(13.6, 15.0, 60, api.CAM_FOV, smoothK);   // (v35.0, R244) the long nothing before it answers: the dark comes nearer, and is thrown off as he whips round
    tr(2.6, 3.4, k => { camera.rotation.z = 0.02 * Math.sin(k * Math.PI); }, rawK);

    // 8–11 the answer is silence: everything ducks to nothing at once
    tr(8.0, 8.6, k => {
      duck('v4room', 1 - k); duck('clock', 1 - k); duck('fan', 1 - k);
    }, rawK);
    tr(8.6, 11.0, () => {}, rawK);                // three seconds of nothing

    // 11–13.5 the ceiling light stutters
    sfx(11.0, 'lightbuzz', 0.9);
    tr(11.0, 13.4, (k, t2) => {
      stage.ceilLight.intensity = 3.2 * (nz(t2 * 3.1) > 0.42 ? 1 : 0.22);
    }, rawK);

    // 13.5–17 the TV snaps itself on to static, strobing the room
    sfx(13.5, 'tvstatic', 0.95);
    tr(13.5, 24.0, (k, t2) => {
      const n = nz(t2);
      stage.tvScreen.material.color.setScalar(0.25 + n * 0.6);
      stage.tvLight.intensity = 2.2 + n * 2.4;
    }, rawK);
    yawTo(13.6, 15.0, 0.2, TO_TV, smoothK);       // he whips to the screen

    // 17–21.5 the phone rings by itself, and he whips the other way
    sfx(17.0, 'phonebell', 1);
    yawTo(17.2, 18.4, TO_TV, TO_PHONE, smoothK);
    pitchTo(17.2, 18.4, 0.02, -0.30, smoothK);    // down: the phone, not the clock
    camTo(17.2, 19.4, CENTRE, { x: 0.0, y: EYE, z: 1.1 }, smoothK);
    /* v5.24: the cloth beat is gone with the curtains (Chad removed them
       from this window). The BOOM was always the punctuation under it and
       it still lands here on its own. */
    sfx(22.5, 'boom');

    // 24–28 everything at once: heart, strobe, the room pushing him —
    // and her leitmotif NEVER plays in this chapter (v4.91)
    sfx(24.8, 'heart', 0.8);
    tr(24.0, 28.0, (k, t2) => {
      camera.rotation.z = 0.05 * Math.sin(t2 * 9) * k;
    }, rawK);
    camTo(24.0, 28.0, { x: 0.0, y: EYE, z: 1.1 }, { x: 1.6, y: EYE - 0.1, z: 1.0 }, smoothK);
    /* (v35.0) on a phone he keeps his eyes on it as he goes: a look that never turned left the telephone behind and held a bare wall for seven seconds */
    const N = narrowOf(api), TO_PHONE2 = TO_PHONE + (faceFrom(1.6, 1.0, -0.4, stage.R.zNear - 0.3) + 0.10 - TO_PHONE) * N;
    if (N) yawTo(24.0, 28.0, TO_PHONE, TO_PHONE2, smoothK);

    // 28 IT ALL STOPS. Dead. The cut is the scare.
    step(28.0, () => {
      stage.tvLight.intensity = 0;
      stage.tvScreen.material.color.setHex(0x0a0c0e);
      stage.ceilLight.intensity = 0.9;            // dim, steady, wrong
    });
    tr(28.0, 30.0, () => { camera.rotation.z = 0; }, rawK);

    // 30–35 in the silence, a dial tone: the handset hangs off its cord
    step(30.0, () => {
      stage.handset.position.set(0.10, -0.36, -0.235);      // (v35.0: hanging, from its own cord, over the table's front edge)
      stage.handset.rotation.set(Math.PI / 2 - 0.05, 0, 0.5);
    });
    tr(30.0, 38.0, (k, t2) => {
      stage.handset.position.x = 0.10 + Math.sin(t2 * 1.7) * 0.025;
      stage.handset.rotation.y = Math.sin(t2 * 1.7) * 0.07; stage.handset.rotation.z = 0.5 + Math.sin(t2 * 0.9) * 0.3;
    }, rawK);
    sfx(30.2, 'dialtone', 0.55);
    camTo(30.2, 33.0, { x: 1.6, y: EYE - 0.1, z: 1.0 }, { x: 0.3, y: 1.3, z: 1.6 }, smoothK);
    yawTo(30.2, 33.0, TO_PHONE2, faceFrom(0.3, 1.6, -0.4, stage.R.zNear - 0.3), smoothK);
    pitchTo(30.2, 33.0, -0.30, -0.42, smoothK);   // on the hanging handset
    sfx(33.5, 'v4regret', 1);
    tr(36.0, 38.0, () => {}, rawK);
    fade(38.0, 43.0, 0, 1);
    step(42.9, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------------- D · ASK FOR HELP AGAIN
     The best answer is a boy dialing a number he has known his whole life.
     Ma answers on the second ring. The scene is her voice in a quiet room,
     and the promise that carries chapter 5: tomorrow, the tang-ki comes to
     the house. He hangs up and the flat is 10 percent warmer.            */
  /* (v35.0) the receiver between its cradle and where he holds it, `k` of the way, in the hands' own scene (its lens 52 degrees where the world's is wider: the same place in the picture,
     so nothing jumps as it leaves the cradle or lies down on it). It comes straight at the lens and turns on the way: it never stands over the telephone. */
  function receiverTaken(api, ear) {
    const { THREE, camera, stage } = api, H = stage.handset, held = ear ? api.handsRoot : api.armR, wide = Math.tan(camera.fov * Math.PI / 360) / Math.tan(Math.PI * 26 / 180);
    const up = new THREE.Vector3(0.35, 0.80, 0.48).normalize(), face = new THREE.Vector3(-0.45, 0.1, 0.9); face.addScaledVector(up, -face.dot(up)).normalize().negate();
    const atEar = new THREE.Vector3(0.062, -0.082, -0.33).addScaledVector(up, 0.082), qEar = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(face.clone().cross(up), face, up));
    const inHand = new THREE.Vector3(0.02, -0.03, -0.12), qHand = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.85, 0, 0.85)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI));
    const p0 = new THREE.Vector3(), q0 = new THREE.Quaternion(), p1 = new THREE.Vector3(), q1 = new THREE.Quaternion(), qc = new THREE.Quaternion();
    return (k) => {
      if (H.parent !== held) return;             // (on its cradle: a track that is over is still run every frame)
      camera.updateWorldMatrix(true, false); stage.phone.updateWorldMatrix(true, false); held.updateWorldMatrix(true, false);
      p0.copy(stage.HANDSET_HOME.pos); stage.phone.localToWorld(p0); camera.worldToLocal(p0); p0.z *= wide;
      stage.phone.getWorldQuaternion(q0); q0.premultiply(camera.getWorldQuaternion(qc).invert()); held.getWorldQuaternion(qc);
      if (ear) { p1.copy(atEar); q1.copy(qEar); } else { held.localToWorld(p1.copy(inHand)); q1.copy(qc).multiply(qHand); }
      H.position.lerpVectors(p0, p1, k); H.quaternion.slerpQuaternions(q0, q1, k * k * (3 - 2 * k));
      held.worldToLocal(H.position); H.quaternion.premultiply(qc.invert());      // (his hands' own sway taken off it: it leaves the cradle where the cradle is)
    };
  }
  function scCall(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot, armR, setHandCurl, rightHand } = api;
    const TO_PHONE = faceFrom(PHONEPT.x, PHONEPT.z, -0.4, stage.R.zNear - 0.24);
    const TO_WIN = faceFrom(PHONEPT.x, PHONEPT.z, -0.4, -stage.R.z);
    const TO_HALL = faceFrom(PHONEPT.x, PHONEPT.z, 2.05, stage.R.zNear + 0.8);

    step(0, () => { ghostOpacity(0); });
    // 0–3.5 up, and across the room to the phone table
    camTo(0, 3.0, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, PHONEPT, smoothK);
    yawTo(0, 3.0, s.yawRot, TO_PHONE, smoothK);
    pitchTo(0, 3.0, s.pitchX, -0.62, smoothK);    // down at the phone — from a
                                                  // metre back it sits low

    // 3.5–12.5 pickup, dial tone, seven beeps, and the ring
    sfx(3.6, 'phonepick', 0.9);
    /* v5.30 — THE HANDSET IS IN HIS HAND. Chad: "the phone is not held
       properly in his hand". It was not held at all: v4.91 parented it to
       handsRoot at a fixed offset, which put it near where a raised hand
       would be while the hand itself stayed on the phone base — rendered,
       the receiver hung at the edge of frame on its own. Now it is a child
       of the RIGHT ARM at a palm offset (chapter 1's note prop is the
       precedent — armR.add(noteProp) at (0.012, -0.052, -0.148)), so it
       goes wherever the hand goes, and the hand goes UP: the arm lifts to
       his ear over 0.9 s and stays there for the call. restoreWorld()'s
       layoutHands() puts the arm back; stage.restore() re-seats the
       receiver on the cradle whatever happens. */
    const ARM0 = { p: null, e: null };
    /* (v35.0) ON AN UPRIGHT PHONE THE RECEIVER RESTS AT HIS EAR, INSIDE THE PICTURE. That picture is a hand and a half wide: his hand goes up past its edge, as it always did, and took the
       receiver with it: the call was a telephone with no receiver, and one fingertip. The hand goes on as it did, wholly out of the picture; the receiver stays at the edge, where one held
       to the ear is seen from. AND ON EVERY PAGE IT IS TAKEN: off its cradle and to where he holds it in one movement, `take`; it was in his hand from one frame to the next. */
    const ear = api.camera.aspect < 0.8, take = receiverTaken(api, ear);
    step(3.7, () => {
      ARM0.p = armR.position.clone(); ARM0.e = armR.rotation.clone();
      if (ear) { handsRoot.add(stage.handset); return; }
      armR.add(stage.handset);
      /* the receiver's long axis is its local z (22.6 cm, measured). v5.30
         laid it diagonally along the fingers (1.57, 0, 0.30); v6.1 stands it
         UP in the palm — Chad: "tilted left in its place, so that the phone
         fills the gap between his thumb and index finger, in the space of
         his palm area" — the mouthpiece low in the palm, the earpiece up
         in the V of thumb and index finger. Chosen from fourteen rendered
         candidates over two rounds, not reasoned out. */
      stage.handset.position.set(0.02, -0.03, -0.12);
      stage.handset.rotation.set(0.85, 0.0, 0.85);
      stage.handset.rotateY(Math.PI);              // (v35.0: it has two ends now: the mouthpiece, where its cord goes in, low in the palm, as v6.1 chose)
    });
    tr(3.7, 4.3, k => take(k), smoothK);
    // the fingers close round it (the walking curl is a relaxed fist)
    tr(3.7, 4.3, k => { if (rightHand()) setHandCurl(rightHand(), 0.85 * k); }, smoothK);
    /* the hand at the lower right of frame, lifted toward the ear — a
       first-person hand on a call lives at the edge of the eye, not in the
       middle of it (the first pose filled the centre of frame) */
    const ARM_UP = { x: 0.22, y: -0.08, z: -0.30, rx: 1.22, ry: 0.30, rz: -0.90 };
    tr(3.7, 4.6, k => {
      if (!ARM0.p) return;
      armR.position.set(ARM0.p.x + (ARM_UP.x - ARM0.p.x) * k, ARM0.p.y + (ARM_UP.y - ARM0.p.y) * k, ARM0.p.z + (ARM_UP.z - ARM0.p.z) * k);
      armR.rotation.set(ARM0.e.x + (ARM_UP.rx - ARM0.e.x) * k, ARM0.e.y + (ARM_UP.ry - ARM0.e.y) * k, ARM0.e.z + (ARM_UP.rz - ARM0.e.z) * k);
    }, smoothK);
    if (ear) tr(3.75, 4.9, k => { armR.position.x += 0.34 * k; }, smoothK);      // (v35.0) with the receiver to the edge and past it, all of it (laid on the lift above, which sets the place anew every frame)
    pitchTo(3.7, 4.6, -0.62, -0.40, smoothK);     // lifts a shade as the handset does
    sfx(4.3, 'dialtone', 0.5);
    sfx(5.6, 'dialbeep', 0.8);
    sfx(8.4, 'ringtone', 0.75);
    tr(8.4, 12.4, k => { duck('v4room', 1 - 0.5 * k); }, rawK);

    // 12.9–17.7 click. Her voice, small and filtered and enough. (4.75 s)
    sfx(12.9, 'v4ma1', 1);
    pitchTo(12.9, 14.0, -0.40, -0.50, smoothK);   // head bows into her voice
    tr(12.9, 17.7, () => {}, rawK);

    /* 18.6–28.4 his side of it — shaky, honest (5.96 s, then 3.08 s). The
       gaps between turns are REAL phone gaps (v4.91: 0.35 s cuts read as
       people talking over each other; ~1 s reads as listening). */
    sfx(18.6, 'v4call1', 1);
    pitchTo(18.6, 20.1, -0.50, -0.32, smoothK);   // lifts as he finds the words
    sfx(25.3, 'v4call2', 1);

    // 29.3–38.3 the promise (8.99 s). While she talks he drifts to the
    // window: the block opposite, floor after floor of other evenings.
    sfx(29.3, 'v4ma2', 1);
    yawTo(30.5, 36.0, TO_PHONE, TO_WIN, smoothK);
    camTo(30.5, 36.0, PHONEPT, { x: -0.2, y: EYE, z: 1.0 }, smoothK);
    pitchTo(30.5, 36.0, -0.32, 0.02, smoothK);

    // 39.2–43.3 lock the door. Leave the light on. I'm coming home. (4.05 s)
    sfx(39.2, 'v4ma3', 1);
    api.lens(35.0, 42.6, api.CAM_FOV, 58, smoothK); api.lens(43.3, 44.6, 58, api.CAM_FOV, smoothK);   // (v35.0, R244) slowly nearer to the lit window while she promises, until there is nothing else in it
    tr(39.2, 43.2, () => {}, rawK);

    // 43.3–49.5 hang up; the exhale; the lamp comes up a shade warmer
    yawTo(43.3, 44.6, TO_WIN, TO_PHONE, smoothK);
    camTo(43.3, 44.6, { x: -0.2, y: EYE, z: 1.0 }, PHONEPT, smoothK);
    pitchTo(43.3, 44.6, 0.02, -0.55, smoothK);    // down, to cradle it
    // and the arm comes down with the receiver (v5.30)
    tr(43.3, 44.7, k => {
      if (!ARM0.p) return;
      armR.position.set(ARM_UP.x + (ARM0.p.x - ARM_UP.x) * k, ARM_UP.y + (ARM0.p.y - ARM_UP.y) * k, ARM_UP.z + (ARM0.p.z - ARM_UP.z) * k);
      armR.rotation.set(ARM_UP.rx + (ARM0.e.x - ARM_UP.rx) * k, ARM_UP.ry + (ARM0.e.y - ARM_UP.ry) * k, ARM_UP.rz + (ARM0.e.z - ARM_UP.rz) * k);
    }, smoothK);
    if (ear) tr(43.3, 44.75, k => { const q = Math.max(0, (k * 1.45 - 0.3) / 1.15); armR.position.x += 0.34 * (1 - q * q * (3 - 2 * q)); }, rawK);      // (v35.0) the hand comes in with it from the edge it went out by
    tr(44.3, 44.8, k => take(1 - k), smoothK);      // and the receiver goes down the same way, as the telephone comes before him
    sfx(44.7, 'phonedown', 0.85);
    tr(44.2, 44.8, k => { if (rightHand()) setHandCurl(rightHand(), 0.85 * (1 - k)); }, smoothK);
    step(44.8, () => {
      stage.phone.add(stage.handset);             // back on the cradle
      stage.handset.visible = true;
      stage.handset.position.copy(stage.HANDSET_HOME.pos);
      stage.handset.rotation.set(0, 0, 0);
    });
    sfx(45.6, 'vrelief', 0.85);
    tr(45.6, 48.0, k => {
      stage.lampLight.intensity = 1.7 + 0.5 * k;
      duck('v4room', 0.5 + 0.5 * k);
    }, smoothK);

    // 48.2–51.2 he looks down the corridor: the two doors. Home, with help coming.
    yawTo(48.2, 50.0, TO_PHONE, TO_HALL, smoothK);
    pitchTo(48.2, 50.0, -0.55, 0.0, smoothK);
    tr(50.0, 51.0, () => {}, rawK);
    fade(49.7, 51.2, 0, 1);

    c.endFade = 1;
  }

