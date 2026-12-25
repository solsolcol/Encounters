  /* ====================================================================== */
  /* THE SCENES                                                             */
  /* ====================================================================== */
  /* One per choice, in the same order as DATA.choices. Each is handed the
     cine being built (c), the world snapshot taken as it started (s), and
     `api` — the engine's cutscene language: the verbs (tr/step/sfx/fade/
     camTo/yawTo/pitchTo/bob/ghostGlide/ghostFacePlayer), the easings, and
     the cast a scene may direct. This chapter's own props come through
     api.stage, which is the same handle build() returned.

     The engine re-derives every TRACK from absolute values each frame, so a
     scene is a description of where things ARE at time t, never a nudge —
     which is what makes skipping and seeking work at all (see LEARNINGS). */
  // where the burner drum stands in world space, for the kick scene
  const DRUM_W = { x: -1.2, z: -7.5 };
  /* A NOTE_POS = {x:0.35, z:-6.35} sat beside this in the engine and was read
     by nothing — a stale world-space copy of the hero note, which build()
     actually places relative to the offering group. Dropped in the v3.5 move
     rather than carried across, because a second answer to "where is the
     note" is worse than none.                                              */

function scPickUp(c, s, api) {                       /* A — you take it */
  const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
          stage, camera, ghost, ghostLight, ghostOpacity,
          handsRoot, armR, noteProp } = api;
    // the heap the player just tapped is what the hand goes to
    const P = { x: stage.pile.pos.x, y: 1.62, z: stage.pile.pos.z + 1.55 };
    // Her group origin sits a touch right of her face, so the staged spot
    // compensates — measured from a screenshot, not guessed.
    const FACE = { x: P.x - 0.14, z: P.z - 0.80 };

    camTo(0, 0.9, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, P);
    yawTo(0, 0.9, s.yawRot, faceFrom(P.x, P.z, stage.pile.pos.x, stage.pile.pos.z));
    pitchTo(0, 0.9, s.pitchX, -0.58);

    // crouch toward it as the hand reaches forward into frame
    camTo(1.1, 2.5, P, { x: P.x, y: 1.12, z: P.z - 0.14 });
    pitchTo(1.1, 2.5, -0.58, -0.84);
    // Position comes from the root; the hand's ANGLE comes from armR itself.
    // Rotating the root would orbit the arm about the camera and swing it
    // clean out of frame — found the hard way, by an empty screenshot.
    tr(1.1, 2.5, k => {
      handsRoot.position.set(-0.15 * k, 0.185 * k, -0.09 * k);
      handsRoot.rotation.set(0, 0, 0);
      armR.rotation.set(0.50 - 0.48 * k, 0.28 - 0.13 * k, -0.48 + 0.28 * k);
    });
    // he stops breathing as the hand goes down. The scene had one noise in
    // its first three seconds and it was a page turning.
    sfx(1.15, 'breath', 0.55);
    step(2.5, () => { noteProp.visible = true; });
    sfx(2.5, 'take');

    // rise with it — and while you are looking at your hand, she arrives
    camTo(2.7, 3.9, { x: P.x, y: 1.12, z: P.z - 0.14 }, { x: P.x, y: 1.58, z: P.z });
    pitchTo(2.7, 3.9, -0.84, -0.34);
    tr(2.7, 3.9, k => {
      handsRoot.position.set(-0.15 + 0.05 * k, 0.185 - 0.07 * k, -0.09 + 0.09 * k);
      armR.rotation.set(0.02 + 0.60 * k, 0.15 - 0.05 * k, -0.20 - 0.05 * k);
    });
    /* She cannot be standing there early: at 0.8 m even a camera pitched hard
       at the floor still catches her gown, and the reveal dies. So she
       condenses DURING the look-up itself — position set as the sweep begins,
       opacity racing the pitch, fully there the instant the eyes arrive. */
    step(4.3, () => {
      ghost.position.set(FACE.x, 0, FACE.z);
      ghost.rotation.y = Math.atan2(P.x - FACE.x, P.z - FACE.z);
    });
    tr(4.35, 4.8, k => { ghostOpacity(k); ghostLight.intensity = 1.5 * k; }, rawK);
    tr(4.3, 5.2, k => { stage.fireLight.intensity = 14 - 11.5 * k; }, rawK);
    // the chord arrives with her, and the fire goes out under it
    sfx(4.22, 'strings', 0.85);
    sfx(4.30, 'firedie');

    // look up. she is already there.
    pitchTo(4.2, 5.1, -0.34, 0.03);
    camTo(4.2, 5.1, { x: P.x, y: 1.58, z: P.z }, P);
    tr(4.2, 5.1, k => { handsRoot.position.set(-0.10, 0.115 - 0.46 * k, 0); }, smoothK);
    sfx(4.75, 'boom');
    sfx(5.02, 'vgasp');            // his eyes arrive and she is already there
    tr(5.1, 6.6, k => { camera.rotation.z = 0.05 * k; }, rawK);
    tr(5.6, 6.6, k => { ghost.position.z = FACE.z + 0.17 * k; });   // one slow inch closer
    // three layers under the last approach, separated by register so they
    // stack instead of muddying: the bed low, her crying mid, the hit on top
    sfx(5.45, 'dread', 0.5);
    sfx(6.25, 'sobbing', 0.5);
    fade(6.6, 8.1, 0, 1);
    sfx(7.1, 'boom');

    c.endFade = 1;
  }

/* (v35.0) His own hand comes down, out of the picture, as he stops walking. It is the hand that swings in play: a scene that gave it nothing to do left it standing in the lens, one
   still thing, to the end, over whoever was speaking. (Its place is given back unseen; the engine gives its switch back when the scene is over.) */
function handDown(api, t0, t1) {
  const { tr, step, smoothK, armR } = api, y = armR.position.y;
  tr(t0, t1, k => { armR.position.y = y - 0.42 * k; }, smoothK);
  step(t1, () => { armR.visible = false; });
  tr(t1 + 0.05, t1 + 0.1, k => { armR.position.y = y - 0.42 * (1 - k); });
}
function scKick(c, s, api) {                         /* B — the burner goes over */
  const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, ghostGlide,
          ghostFacePlayer, faceFrom, rawK, stage, camera, ghost, ghostLight,
          ghostOpacity, dirtyShadows } = api;
    const P = { x: 0.35, y: 1.62, z: -4.9 };
    const faceDrum = faceFrom(P.x, P.z, DRUM_W.x, DRUM_W.z);

    camTo(0, 0.8, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, P);
    yawTo(0, 0.8, s.yawRot, faceDrum);
    pitchTo(0, 0.8, s.pitchX, -0.14); handDown(api, 0.1, 0.8);
    // she may already be stood right here from normal play — the scene owns
    // her now, and she is not part of this shot until the drum has gone over
    step(0, () => { ghostOpacity(0); });

    // the kick, told by its impact
    camTo(0.9, 1.2, P, { x: P.x - 0.32, y: 1.40, z: P.z - 0.55 }, rawK);
    pitchTo(0.9, 1.2, -0.14, -0.46, rawK);
    // the scoff lands before the boot does: the kick is a character beat,
    // and it was previously silent right up to the impact
    sfx(0.62, 'vscoff', 0.9);
    sfx(0.95, 'kick');
    sfx(1.15, 'clang');
    sfx(1.22, 'ashburst');         // the drum's insides across the concrete
    sfx(1.60, 'paperstorm');       // swelling exactly as noteStorm ramps
    step(1.15, () => { stage.ash.visible = false; });
    tr(1.15, 1.9, k => {
      stage.drum.rotation.z = 1.5 * k;
      stage.drum.position.set(-0.2 - 0.58 * k, 0.45 - 0.26 * k, 0.10 * k);
    });
  for (const at of [1.2, 1.45, 1.7, 2.0]) step(at, () => { dirtyShadows(2); });
    tr(1.15, 1.7, k => { stage.fireLight.intensity = 14 + 9 * Math.sin(Math.PI * k); }, rawK);
    tr(1.7, 2.6, k => { stage.fireLight.intensity = 14 - 12 * k; }, rawK);
    tr(1.15, 2.3, k => {
      stage.embers.material.size = 0.075 + 0.38 * Math.sin(Math.PI * k);
      stage.embers.material.opacity = 0.6 + 0.35 * Math.sin(Math.PI * k);
    }, rawK);
    tr(1.3, 3.2, k => { stage.noteStorm = 1 + 6.5 * k; });
    tr(3.2, 6.0, k => { stage.noteStorm = 7.5 - 5 * k; });

    // recover — and she is at the drum
    camTo(1.9, 2.5, { x: P.x - 0.32, y: 1.40, z: P.z - 0.55 }, P);
    pitchTo(1.9, 2.5, -0.46, -0.03);
    step(2.5, () => { ghost.position.set(-1.0, 0, -7.2); });
    tr(2.5, 2.85, k => { ghostOpacity(k); }, rawK);
    tr(2.9, 9.4, () => { ghostLight.intensity = 1.5; }, rawK);
    ghostFacePlayer(2.5, 9.4);
    ghostGlide(3.1, 3.55, { x: -1.0, z: -7.2 }, { x: 0.2, z: -5.9 });
    // was 'whoosh' — the old zip read as a cartoon. 'swoosh' is the same
    // sound the ghost already uses when she darts in normal play.
    sfx(3.15, 'swoosh');
    sfx(3.40, 'gwail', 0.9);       // and she comes after him, out loud
    c.ghostMix = t => (t < 2.5 || t > 9.4 ? 0 : t < 3.1 ? 0.7 : 2.4);

    // run
    yawTo(3.55, 4.25, faceDrum, Math.PI);
    const path1 = { x: P.x, y: 1.62, z: P.z }, path2 = { x: 0.75, y: 1.62, z: -0.9 },
          path3 = { x: 0.55, y: 1.62, z: 4.6 }, path4 = { x: 0.30, y: 1.62, z: 9.4 };
    camTo(4.25, 5.85, path1, path2, rawK);
    camTo(5.85, 7.4, path2, path3, rawK);
    bob(4.25, 7.4, 3.1, 0.055);
    for (let i = 0; i < 9; i++) sfx(4.35 + i * 0.34, 'step');
    sfx(4.60, 'vpant');            // his breath going, under the whole run
    ghostGlide(3.55, 5.85, { x: 0.2, z: -5.9 }, { x: 0.65, z: -1.6 });
    ghostGlide(5.85, 8.3, { x: 0.65, z: -1.6 }, { x: 0.45, z: 4.4 });

    // the look back — she is still coming
    camTo(7.4, 8.6, path3, path4, rawK);
    yawTo(7.4, 8.3, Math.PI, 0.28);
    pitchTo(7.4, 8.3, -0.03, -0.06);
    ghostGlide(8.3, 9.4, { x: 0.45, z: 4.4 }, { x: 0.33, z: 7.3 });
    sfx(7.55, 'dread', 0.7);       // under the look back
    sfx(8.5, 'boom');
    sfx(8.55, 'scream');           // him
    sfx(8.66, 'gscream', 0.85);    // and her, right behind it
    tr(8.6, 9.6, k => { camera.rotation.z = 0.05 * k; }, rawK);
    fade(8.8, 10.0, 0, 1);

    c.handsAuto = t => (t > 4.25 && t < 8.6 ? 4.3 : 0);
    c.endFade = 1;
  }

function scLeave(c, s, api) {                        /* C — you walk away */
  const { sfx, fade, camTo, yawTo, pitchTo, bob, faceFrom, rawK, SHRINE } = api;
    const P = { x: 0.15, y: 1.62, z: -4.3 };
    const faceShrine = faceFrom(P.x, P.z, SHRINE.x, SHRINE.z);

    camTo(0, 0.9, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, P);
    yawTo(0, 0.9, s.yawRot, faceShrine);
    pitchTo(0, 0.9, s.pitchX, -0.16); handDown(api, 0.1, 0.9);

    // one long beat on the offerings: seen, considered, left alone
    camTo(1.0, 2.4, P, { x: P.x, y: 1.62, z: P.z - 0.35 });
    pitchTo(1.0, 2.4, -0.16, -0.24);

    yawTo(2.4, 3.7, faceShrine, Math.PI);
    pitchTo(2.4, 3.7, -0.24, -0.02);
    camTo(3.7, 6.9, { x: P.x, y: 1.62, z: P.z - 0.35 }, { x: 0.45, y: 1.62, z: 3.9 }, rawK);
    bob(3.7, 6.9, 2.1, 0.038);
    // Restraint is the point of this one — nothing happens, and that has to
    // be AUDIBLE rather than empty: a held breath, a low bed that never pays
    // off behind his turned back, and the exhale once he is clear.
    sfx(1.15, 'breath', 0.5);
    sfx(2.55, 'dread', 0.28);
    for (let i = 0; i < 6; i++) sfx(3.9 + i * 0.5, 'step');
    /* v5.18: 3.15, not 4.60. River's exhale runs 4.52 s where VALF's ran
       3.47, and from 4.60 it played a second and a half after the scene had
       handed over to the outcome card. From here it ends at 7.67, just
       inside the 7.7 the fade takes the picture out on, which is where an
       exhale belongs. */
    sfx(3.15, 'vrelief', 0.9);
    fade(6.1, 7.7, 0, 1);

    c.handsAuto = t => (t > 3.7 && t < 6.9 ? 2.3 : 0);
    c.endFade = 1;
  }

function scChant(c, s, api) {                        /* D — palms together */
  const { tr, step, sfx, camTo, yawTo, pitchTo, ghostGlide, ghostFacePlayer,
          faceFrom, rawK, SHRINE, THREE, stage, ghost, ghostOpacity, getReveal,
          buildPrayerArm, rightHand, setHandCurl, setHandPrayer,
          PRAYER_R, PRAYER_L, handWidth,
          handsRoot, armR, vmHemi, vmKey, vmFire } = api;
  // the mirrored left arm is built on the fly at 0.9 s; the tracks after
  // that read it, so the scene holds its own reference rather than
  // reaching back into the engine every frame
  let prayerArmL = null;
    const P = { x: 0.0, y: 1.62, z: -4.1 };
    const faceShrine = faceFrom(P.x, P.z, SHRINE.x, SHRINE.z);
    const HOME = { x: -1.05, z: -10.3 };

    camTo(0, 0.9, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, P);
    yawTo(0, 0.9, s.yawRot, faceShrine);
    pitchTo(0, 0.9, s.pitchX, -0.10);
    ghostGlide(0, 0.9, { x: s.gPos.x, z: s.gPos.z }, HOME);
    ghostFacePlayer(0, 8.6);
  tr(0, 0.5, k => { ghostOpacity(Math.max(getReveal(), k)); }, rawK);

    // the hands rise into prayer
    step(0.9, () => {
      prayerArmL = buildPrayerArm();
      if (prayerArmL) prayerArmL.visible = true;
    });
    /* Into añjali: palms flat against each other, fingers straight up, the
       whole clasp centred in front of the chest. The orientations come from
       PRAYER_R / PRAYER_L — bases the engine derives from the hand's own
       axes — rather than from Euler triples, which is what left the first
       version splayed and facing the lens.

       The gap is half a palm's thickness either side of centre, taken from
       the measured hand so the palms MEET instead of overlapping or
       floating apart.                                                    */
    const half = handWidth() * 0.085;
    /* How high the clasp is held, and the ONE number that moves it — every
       height after this is derived from it, so the whole sequence stays
       consistent. Dropped 7 cm at v3.8: the arm rig's thumb sits higher off
       the fist than the old hand pack's did, and at the previous height its
       tip cleared the top of frame on its own, which reads as a stray finger
       rather than as hands. */
    const PRAY_Y = -0.235;
    const startR = armR.quaternion.clone();
    const startL = new THREE.Quaternion();
    let gotStartL = false;
    tr(0.9, 2.3, k => {
      const y = -0.46 + (PRAY_Y + 0.46) * k;
      armR.position.set(half, y, -0.375);
      armR.quaternion.slerpQuaternions(startR, PRAYER_R, k);
      if (prayerArmL) {
        if (!gotStartL) { startL.copy(prayerArmL.quaternion); gotStartL = true; }
        prayerArmL.position.set(-half, y, -0.375);
        prayerArmL.quaternion.slerpQuaternions(startL, PRAYER_L, k);
      }
      // straight AND closed — a straight-but-splayed hand is a wave
      if (rightHand()) setHandPrayer(rightHand(), k);
      if (prayerArmL) setHandPrayer(prayerArmL.userData.model, k);
      handsRoot.position.set(0, Math.sin(k * Math.PI) * 0.008, 0);
    });
    // the hands are the subject of this shot — light them like it
    tr(0.9, 2.0, k => {
      vmHemi.intensity = 0.55 + 0.55 * k;
      vmKey.intensity = 0.50 + 0.55 * k;
      vmFire.intensity = 2.4;
    }, rawK);
    sfx(0.85, 'bowl');             // struck as the palms come together
    sfx(1.0, 'chant');             // the chant itself, and nothing over it
    sfx(2.5, 'chime');
    tr(2.3, 8.6, () => { stage.fireLight.intensity = 9; }, rawK);

    // look up to her — and she lets go
    pitchTo(3.4, 4.3, -0.10, 0.11);
    // the hands sink a little as she is released, so you watch her go over them
    tr(4.3, 5.4, k => {
      const y = PRAY_Y - 0.10 * k;
      armR.position.y = y;
      if (prayerArmL) prayerArmL.position.y = y;
    });
    tr(4.3, 6.6, k => {
      ghostOpacity(1 - k);
      ghost.position.y = 0.5 * k;
    }, rawK);
    sfx(4.45, 'gsigh');            // she lets go, out loud
    sfx(5.3, 'chime');

    // hands come down; the night is ordinary again
    tr(6.6, 7.8, k => {
      const y = (PRAY_Y - 0.10) - 0.24 * k;
      armR.position.y = y;
      if (prayerArmL) prayerArmL.position.y = y;
    });
    /* A held beat of calm, with the eyes settling back to level so the shot
       is still moving while it waits. It ran to 10.4 s in v3.7 only to let a
       spoken chant line finish; that line is gone, so the beat is its old
       length again rather than two seconds of nothing. */
    pitchTo(7.8, 8.6, 0.11, -0.06);

    c.keep.ghostGone = true;
    c.endFade = 0;
  }


