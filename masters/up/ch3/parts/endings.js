  /* ------------------------------------------------- A · OBSERVE QUIETLY --
     The good answer, and the scene about NOT acting — so the camera barely
     moves and the RITUAL does all of the work. He backs off to the aisle
     and watches, and the trance climbs: the drum doubles, the bell, the
     flags, the horn over the top of it. And then the payoff of watching
     carefully, which is that something watches back: the medium's head
     comes up — not thrown back at the sky, LEVEL — and out of forty people
     he finds the one who is looking, and holds him, and lets him go.

     No scream and no chase. The good answer is paid in information and
     costs almost nothing, and a man looking at you with a god behind his
     face is worse than a jump.                                          */
  /* (v35.0) His own hand comes down, out of the picture, as he stops walking. It is the hand that swings in play: a scene that gave it nothing to do left it standing in the lens, one
     still thing, to the end, over whoever was speaking. (Its place is given back unseen; the engine gives its switch back when the scene is over.) */
  function handDown(api, t0, t1) {
    const { tr, step, smoothK, armR } = api, y = armR.position.y;
    tr(t0, t1, k => { armR.position.y = y - 0.42 * k; }, smoothK);
    step(t1, () => { armR.visible = false; });
    tr(t1 + 0.05, t1 + 0.1, k => { armR.position.y = y - 0.42 * (1 - k); });
  }
  function scWatch(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, rawK, smoothK,
            duck, stage, camera } = api;

    // he goes back rather than forward, which is the choice, told as a move
    camTo(0, 2.0, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, WATCH, smoothK);
    yawTo(0, 2.0, s.yawRot, 0, smoothK);
    pitchTo(0, 2.0, s.pitchX, -0.02, smoothK);
    sfx(0.4, 'step', 0.3); sfx(1.2, 'step', 0.3); handDown(api, 1.0, 1.9);

    /* 2.0-7.4  the trance climbs, one instrument at a time. Nothing here is
       a jump: it is five seconds of a ceremony finding a higher gear. */
    /* v5.07: the climb is HIS — the two-handed magic take (2.83 s) lands
       its peak inside the ceremony's, and he is back at rest by the time
       everything stops at 7.4. Chad: "magic attack for when user press
       option 1, 2, and 3 at the medium event." */
    step(2.4, () => { stage.medPlay('magic'); });
    step(6.6, () => { stage.medPlay('idle3'); });
    tr(2.0, 7.4, k => {
      stage.drumBeat = 1 + 1.9 * k;
      stage.noteStorm = 1 + 1.6 * k;
      duck('ceremony', 1 + 0.45 * k);          // the band leans IN
      duck('hornloop', 1 + 0.35 * k);
      duck('cymloop', 1 + 0.5 * k);
    }, rawK);
    sfx(2.3, 'drumroll', 0.8);
    sfx(3.6, 'bellring', 0.7);
    tr(3.2, 7.0, (k, t2) => {
      stage.flags[0].rotation.z = 0.5 + 0.9 * k * Math.sin(t2 * 6.4);
      stage.flags[1].rotation.z = -0.5 - 0.9 * k * Math.sin(t2 * 5.7);
    }, rawK);
    sfx(5.0, 'cymbal', 0.7);
    sfx(6.2, 'suona', 0.85);                   // the horn over the top of it

    /* 7.4-8.2  and everything stops AT ONCE — band, drum, forty paper fans —
       because the medium's head has come up. Not back. LEVEL. */
    tr(7.4, 8.2, k => {
      duck('ceremony', 1.45 * (1 - k));
      duck('ritual', 1 - k);
      duck('crowdmur', 1 - 0.85 * k);
      duck('hornloop', 1.35 * (1 - k));
      duck('cymloop', 1.5 * (1 - k));
      duck('crowdreact', 1 - k);
      stage.drumBeat = 2.9 * (1 - k);
      stage.crowdLife = 1 - 0.9 * k;
    }, rawK);
    tr(7.6, 8.4, k => {
      stage.medium.userData.head.rotation.x = 0.16 * k;   // tipped at the aisle
    }, smoothK);
    sfx(8.0, 'gongdeep', 0.55);

    /* 8.4-12.6  he is being looked at, from the front of the tent, by a man
       whose eyes the distance keeps him from seeing — and the shot just
       HOLDS, with one slow push-in, which is the scene. */
    camTo(8.4, 12.6, WATCH, { x: WATCH.x, y: EYE, z: WATCH.z - 0.55 }, smoothK);
    api.lens(8.2, 12.6, api.CAM_FOV, 50, smoothK); api.lens(12.8, 16.4, 50, api.CAM_FOV, smoothK);   // (v35.0, R244) and with it the tent goes away round the one man who is looking: slowly nearer by the lens, and let go as his head goes back
    tr(8.4, 12.6, k => { camera.rotation.z = 0.014 * Math.sin(k * Math.PI); }, rawK);
    sfx(8.8, 'trancehum', 0.6);
    sfx(9.6, 'v3seen');       // "He looked at me. Out of all of them... he looked at me."

    /* 12.6-14.0  the head goes back to the altar as if nothing happened,
       and the band picks up mid-phrase, and not one person reacts. */
    tr(12.6, 13.4, k => {
      stage.medium.userData.head.rotation.x = 0.16 * (1 - k);
    }, smoothK);
    tr(12.8, 14.2, k => {
      duck('ceremony', k);
      duck('ritual', k);
      duck('crowdmur', 0.15 + 0.85 * k);
      duck('hornloop', k);
      duck('cymloop', k);
      duck('crowdreact', k);
      stage.drumBeat = k;
      stage.crowdLife = 0.1 + 0.9 * k;
    }, rawK);
    sfx(13.2, 'drum', 0.6);
    sfx(14.0, 'bellring', 0.4);

    // 15.2-19.6  and out, with the ceremony refusing to be interesting
    // again. v3seen's take runs 8.4 seconds; the fade waits for it.
    sfx(15.2, 'breath', 0.5);
    fade(17.6, 19.6, 0, 1);

    c.endFade = 1;
  }

  /* ---------------------------------------------------- B · JOIN THE RITUAL
     The worst answer, and the loudest scene in the game. He goes up with the
     others and puts his hands together, and the tent takes it badly: the
     drum crowds in, the tubes start to strobe, the chant doubles into
     something that is not language. Then one frame of nothing — and the
     MEDIUM is on the lens. The man from the altar, face to face, head
     tilted the wrong amount, eyes shut. Nothing in this tent is hers; what
     lives here answers to nobody's grief, and joining uninvited is how you
     meet it.

     It ends the way the source says it ends — an experienced practitioner
     notices and hauls him out of it. The last thing in the scene is a
     woman's hand on his arm.                                             */
  function scJoin(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom,
            rawK, smoothK, duck, stage, camera,
            handsRoot, armR, PRAYER_R, PRAYER_L, setHandPrayer, handWidth,
            buildPrayerArm, rightHand, vmKey, vmHemi, vmFire, THREE } = api;

    // the mirrored left arm is built on the fly, and the tracks after that
    // read it, so the scene holds its own reference
    let prayerArmL = null;

    /* (v35.0) HE STOPS IN FRONT OF THE OLD MAN, NOT IN HIS HAIR. INSIDE was measured for the stand-in that sat there; since v5.06 a man STANDS on that spot, his face 40 cm
       from it, so the lens went up into his head, and his topknot swung through the picture of the god. A pace back, the boy sees him whole before the altar. */
    const BEFORE = { x: 0.00, y: 1.50, z: -3.86 }, FACE = { x: -0.29, y: 1.43, z: -5.55 }, HOME = new THREE.Vector3();
    camTo(0, 2.6, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, BEFORE, smoothK);
    yawTo(0, 2.6, s.yawRot, 0, smoothK);
    pitchTo(0, 2.6, s.pitchX, -0.04, smoothK);
    /* the viewmodel's rest levels are the CHAPTER's now (daylight reaches
       the hands since v4.3), so the brighten below starts from wherever
       this chapter put them rather than from midnight's constants */
    let H0 = 1.0, K0 = 0.8;
    step(0, () => { H0 = vmHemi.intensity; K0 = vmKey.intensity; armR.visible = true; });
    sfx(0.5, 'step', 0.34); sfx(1.3, 'step', 0.34); sfx(2.1, 'step', 0.34);
    sfx(0.9, 'drum', 0.7);

    /* 1.6-3.4  the hands go up into anjali, the same clasp chapter 1 uses to
       excuse itself politely — and here it is the wrong thing to do. */
    step(1.6, () => {
      prayerArmL = buildPrayerArm();
      if (prayerArmL) prayerArmL.visible = true;
    });
    const half = handWidth() * 0.085;
    /* How high the clasp is held, and the one number every height in this
       scene is derived from. Chapter 1 holds its añjali at -0.235; this one
       hangs 3 cm lower, and the reason is the THUMBS. In this pose they
       splay wide off the base of each hand, and at chapter 1's height their
       flesh sits within about 20 px of the bottom letterbox — close enough
       that the tremble below (which used to lift the hands 5 cm above this)
       swung two pale wedges up into shot that read as stray fingers rather
       than as hands.

       Measured, not guessed, and in fractions of frame height so it holds on
       a phone as well as a laptop (the viewmodel camera's 52° is a VERTICAL
       fov, so the visible band at this depth does not change with the shape
       of the screen). At the worst frame the topmost thumb BONE now sits at
       102% of frame height and its flesh reaches about 7% above that — a
       clear 6% below the 89% line where the letterbox starts. Push the clasp
       any lower and the trough of the tremble takes the fingertips out of
       shot with it; that is the other wall this number is between.       */
    const PRAY_Y = -0.265;
    const startR = armR.quaternion.clone();
    const startL = new THREE.Quaternion();
    let gotStartL = false;
    tr(1.6, 3.4, k => {
      const y = -0.46 + (PRAY_Y + 0.46) * k;
      armR.position.set(half, y, -0.375);
      armR.quaternion.slerpQuaternions(startR, PRAYER_R, k);
      if (prayerArmL) {
        if (!gotStartL) { startL.copy(prayerArmL.quaternion); gotStartL = true; }
        prayerArmL.position.set(-half, y, -0.375);
        prayerArmL.quaternion.slerpQuaternions(startL, PRAYER_L, k);
      }
      if (rightHand()) setHandPrayer(rightHand(), k);
      if (prayerArmL) setHandPrayer(prayerArmL.userData.model, k);
      handsRoot.position.set(0, Math.sin(k * Math.PI) * 0.008, 0);
    });
    tr(1.6, 3.2, k => {
      vmHemi.intensity = H0 + 0.40 * k;
      vmKey.intensity = K0 + 0.40 * k;
      vmFire.intensity = 2.4;
    }, rawK);
    sfx(2.4, 'bowl', 0.7);
    sfx(3.0, 'breath', 0.6);

    /* 3.4-8.4  and it goes wrong. The drum crowds in, the tubes lose their
       nerve, the air thickens, and the whole shot leans over. Nothing here
       is a jump: it is four seconds of getting steadily worse. */
    step(3.6, () => { stage.medPlay('magic'); });     // v5.07: his spell, as it goes wrong
    tr(3.4, 8.4, k => {
      duck('ritual', 1 + 1.6 * k);
      duck('ceremony', 1 + 1.1 * k);       // the band crowds in with the drum
      duck('hornloop', 1 + 0.8 * k);
      duck('cymloop', 1 + 1.5 * k);        // the cymbals most of all
      stage.drumBeat = 1 + 2.4 * k;
      stage.noteStorm = 1 + 4.5 * k;
      stage.haze.material.opacity = 0.34 + 0.34 * k;
    }, rawK);
    // the tubes: a bad ballast, then a worse one
    tr(4.2, 9.0, (k, t2) => {
      const fl = 1 - Math.pow(k, 1.4) * (0.55 + 0.45 * Math.sin(t2 * 31.0));
      for (const l of stage.tentLights) l.intensity = REST_TENT * Math.max(0.05, fl);
      stage.key.intensity = REST_KEY * Math.max(0.05, fl);
    }, rawK);
    /* (v35.0) HE SHUTS HIS EYES as his hands meet. When they open he is in the ritual space itself and there is only the god; the old man is behind him, out of his sight
       (he stood on this very spot), until he is on the lens at 8.9. */
    camTo(2.6, 3.66, BEFORE, { x: 0.00, y: 1.50, z: -4.00 }, smoothK);
    fade(3.36, 3.60, 0, 1);
    step(3.66, () => { HOME.copy(stage.medium.position); stage.medium.position.set(0, 0, -2.6); });
    camTo(3.70, 8.4, { x: -0.01, y: 1.615, z: -5.03 }, { x: -0.18, y: 1.54, z: -5.55 }, rawK);
    pitchTo(3.70, 8.4, -0.034, 0.06, rawK);
    fade(3.76, 4.20, 1, 0);
    step(8.9, () => { stage.medium.position.copy(HOME); });      // (back on his spot, for the step below that borrows him)
    tr(3.4, 8.4, k => { camera.rotation.z = 0.11 * Math.sin(k * Math.PI * 1.3); }, rawK);
    /* The hands shake as it goes wrong — but only half as far as they used
       to, and centred on the clasp's height rather than swinging 5 cm above
       it. The old amplitude put the thumbs in frame at every peak and took
       the clasp nearly out of it at every trough; this reads as a tremble
       instead of a bounce, and never leaves the safe band. */
    tr(4.0, 8.4, k => {
      const y = PRAY_Y + 0.020 * Math.sin(k * Math.PI * 4);
      armR.position.y = y;
      if (prayerArmL) prayerArmL.position.y = y;
    }, rawK);
    sfx(4.4, 'drum', 0.9);
    sfx(5.2, 'gong', 0.8);
    sfx(5.9, 'cymbal', 0.9);
    sfx(6.4, 'suona', 0.6);              // the horn, not her — nothing here is hers
    sfx(7.0, 'drum', 1);
    sfx(8.1, 'cymbal', 1);

    /* 8.4-8.9  everything stops. Half a second of a tent with nothing in it. */
    tr(8.4, 8.9, k => {
      duck('ritual', 2.6 * (1 - k) * (1 - k));
      duck('ceremony', 2.1 * (1 - k) * (1 - k));
      duck('hornloop', 1.8 * (1 - k) * (1 - k));
      duck('cymloop', 2.5 * (1 - k) * (1 - k));
      duck('tentamb', 1 - 0.9 * k);
      duck('crowdmur', 1 - 0.9 * k);
      duck('crowdreact', 1 - k);
      stage.drumBeat = 3.4 * (1 - k);
      stage.crowdLife = 1 - k;
      for (const l of stage.tentLights) l.intensity = REST_TENT * (0.05 + 0.35 * k);
      stage.key.intensity = REST_KEY * (0.05 + 0.35 * k);
    }, rawK);
    tr(8.4, 8.9, k => { camera.rotation.z = 0.11 * (1 - k); }, rawK);

    /* 8.9  and the MEDIUM is on the lens. Not her — nothing in this tent is
       hers. The man from the altar, face to face, close enough to touch,
       head tilted the way no one tilts a head, and his eyes are SHUT. The
       scene borrows his body: snap()/restore()/reset() carry his position
       since v4.3, so a skip cannot leave him standing in the aisle. */
    const MED0 = new THREE.Vector3();
    step(8.9, () => {
      MED0.copy(stage.medium.position);
      /* at rest for the face-to-face, CUT not faded — the shot cuts to him,
         so a blend would be visible on its first frame. Since v5.19 the
         idle then keeps running at the floor rate: he is a man in trance
         with his face on the lens, and a man breathes. A statue was the
         old behaviour and it was the bug. */
      stage.medPlay('idle3', 1, 0);
      stage.medium.position.set(-0.18, 0, -6.42);   // right in front of the lens
      stage.medium.userData.head.rotation.x = 0.10;
      stage.medium.userData.head.rotation.z = 0.42;  // tilted, the wrong amount
    });
    sfx(8.92, 'boom');
    sfx(9.0, 'gongdeep', 0.9);
    sfx(9.1, 'trancehum', 0.8);
    sfx(9.25, 'suona', 0.9);

    /* 9.0-11.6  he goes over backwards, and the room goes with him — and the
       man's face does not follow him down. It stays exactly where it was. */
    /* (v35.0: in the half second when everything stops he comes level, so that on the frame the old man is there his face is in the middle of the picture and over the hands;
       and he goes over from rest and comes to rest, two tenths of a second each: the lens set off and stopped dead) */
    camTo(8.4, 8.9, { x: -0.18, y: 1.54, z: -5.55 }, FACE, smoothK); pitchTo(8.4, 8.9, 0.06, -0.05, smoothK);
    const overK = k => k < 0.1 ? k * k / 0.18 : k > 0.9 ? 1 - (1 - k) * (1 - k) / 0.18 : (k - 0.05) / 0.9;
    camTo(9.0, 10.8, FACE,
                     { x: 0.42, y: 1.06, z: -3.90 }, overK);
    pitchTo(9.0, 10.8, -0.05, 0.46, overK);
    /* Ends on sin(1.4*PI) = -0.95, so it would hold sixteen degrees of roll
       for as long as the scene runs. The settle below is pushed later and
       therefore wins. */
    tr(9.0, 11.6, k => { camera.rotation.z = 0.30 * Math.sin(k * Math.PI * 1.4); }, rawK);
    tr(11.6, 13.4, k => { camera.rotation.z = -0.285 * (1 - k); }, smoothK);
    tr(9.0, 10.4, k => {
      const y = PRAY_Y - 0.42 * k;
      armR.position.y = y;
      if (prayerArmL) prayerArmL.position.y = y;
      handsRoot.position.set(0.10 * k, -0.06 * k, 0);
    }, rawK);
    sfx(9.6, 'v3grip');     // "His eyes were shut. He was looking at me with
                            //  his eyes shut."
    tr(9.4, 12.4, k => {
      duck('tentamb', 0.1 + 0.9 * k);
      for (const l of stage.tentLights) l.intensity = REST_TENT * (0.4 + 0.6 * k);
      stage.key.intensity = REST_KEY * (0.4 + 0.6 * k);
      stage.crowdLife = k;
      stage.drumBeat = k;
      duck('ritual', k);
      duck('ceremony', k);
      duck('crowdmur', k);
      duck('hornloop', k);
      duck('cymloop', k);
      duck('crowdreact', k);
    }, rawK);

    /* 11.5-14.4  a hand on his arm, and the tent from a long way off. The
       camera is yanked toward the paper table — which is when the medium is
       put back at the altar, off-frame, as if he never moved. Because he
       never moved. Ask anyone in the tent. */
    camTo(11.5, 14.2, { x: 0.42, y: 1.06, z: -3.90 },
                      { x: 2.30, y: 1.48 + 0.19 * Math.min(1, Math.max(0, (1 - camera.aspect) / 0.35)), z: -2.20 }, smoothK);      // (v35.0: on an upright phone from over the sitter's head, which filled its corner)
    yawTo(11.5, 14.2, 0, -0.95, smoothK);
    pitchTo(11.5, 14.2, 0.46, -0.02, smoothK);
    step(12.4, () => {
      stage.medium.position.copy(MED0);
      stage.medium.userData.head.rotation.x = 0;
      stage.medium.userData.head.rotation.z = 0;
    });
    /* v5.15: everything from here +0.4 s — the boy's take grew to 5.15 s
       and the auntie's shout at 14.6 landed on his last syllable */
    /* v5.30: +0.8 s from here — his line grew to 5.72 s (re-said slower,
       with feeling) and the shout at 15.0 landed on its last words */
    sfx(15.8, 'v3aunt5');   // "Boy, come out of there now. You cannot stand there!"
    /* v5.22: the shout is HERS — the woman at the brazier (kana then; the
       SCOLDING GRANNY since v5.29, who is what the line always wanted). The
       camera has been on the brazier since 14.2 (the camTo above lands at
       2.30, -2.20 looking straight at it), so she turns from the fire to
       the boy and her talking take runs under the line; restore() puts her
       facing back and stops the take. Read through the stage on every
       frame rather than captured once: her model may land mid-scene. */
    const BOY_AT = { x: 2.30, z: -2.20 };
    const bwRest = { y: null };
    tr(15.1, 15.7, k => {
      const w = stage.brazierWoman;
      if (bwRest.y === null) bwRest.y = w.rotation.y;
      let d = Math.atan2(BOY_AT.x - w.position.x, BOY_AT.z - w.position.z) - bwRest.y;
      d = Math.atan2(Math.sin(d), Math.cos(d));          // the short way round
      w.rotation.y = bwRest.y + d * k;
    }, smoothK);
    step(15.7, () => { stage.brazierTalk = true; });
    step(19.2, () => { stage.brazierTalk = false; });
    sfx(16.4, 'step', 0.4); sfx(17.0, 'step', 0.4);
    /* ONE voice at a time: the panting take runs 2.2 seconds, so it waits
       for the auntie to finish (18.3) and then trails into the black —
       breathing under a fade-out is the one thing allowed to be cut off */
    sfx(19.4, 'vpant', 0.7);
    sfx(20.6, 'gongdeep', 0.35);      // far off, the ceremony not caring
    fade(19.8, 21.8, 0, 1);

    c.endFade = 1;
  }

  /* --------------------------------------------- C · QUESTION WHAT YOU SEE
     The best answer, the longest scene, and the only conversation in the
     game. He turns AWAY from the ritual — the first time in the whole
     chapter the camera comes off the front — and goes to the paper table.

     The ritual ducks as he turns his back on it, which is what actually
     happens when you walk twelve metres away from a drum, and it is why the
     scene sounds like a different chapter for twenty seconds.

     She tells him two things. The first is that the man at the front is a
     man: unusual is not the same as supernatural, which is half the
     teaching. The second is that she can tell there is something in this
     tent, and where it is sitting — which is the other half, and the reason
     the best answer is paid in information rather than in safety.        */
  function scAsk(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, faceFrom,
            rawK, smoothK, duck, stage, camera, armR } = api;

    const AUNT = { x: stage.auntie.position.x, z: stage.auntie.position.z };
    const BACKC = stage.chairAt[stage.BACK_I];
    const TO_AUNT = faceFrom(TABLE.x, TABLE.z, AUNT.x, AUNT.z);
    const TO_MED = faceFrom(TABLE.x, TABLE.z, stage.MEDIUM.x, stage.MEDIUM.z);
    const TO_BACK = faceFrom(TABLE.x, TABLE.z, BACKC.x, BACKC.z);
    const AUNT_REST = stage.auntie.rotation.y;

    // he walks out of the aisle and over to her, and the tent gets quieter
    camTo(0, 2.2, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, TABLE, smoothK);
    bob(0, 2.2, 0.80, 0.024, EYE);
    yawTo(0, 2.2, s.yawRot, TO_AUNT, smoothK);
    pitchTo(0, 2.2, s.pitchX, -0.05, smoothK);
    tr(0, 2.2, k => {
      duck('ritual', 1 - 0.60 * k);
      duck('ceremony', 1 - 0.55 * k);   // twelve metres from a drum is quieter
      duck('crowdmur', 1 - 0.30 * k);
      duck('hornloop', 1 - 0.55 * k);
      duck('cymloop', 1 - 0.60 * k);
      duck('crowdreact', 1 - 0.45 * k);
    }, rawK);
    sfx(0.4, 'step', 0.32); sfx(1.2, 'step', 0.32); sfx(1.9, 'step', 0.30); handDown(api, 1.9, 2.9);

    // she looks up from the folding
    /* TO_AUNT is a CAMERA yaw (0 = -z). A figure's forward is +z at 0, so
       the two conventions are half a turn apart — and for her to look back
       along the line the camera is looking down, her yaw is TO_AUNT exactly.
       Adding PI, as this first did, faced her away from him for the whole
       conversation. */
    tr(2.2, 2.9, k => { stage.auntie.rotation.y = AUNT_REST + (TO_AUNT - AUNT_REST) * k; }, smoothK);
    /* v5.21: her talking take runs from the moment she has turned to him
       until the fade; every other moment of the chapter she is idle */
    step(2.9, () => { stage.auntTalk = true; });
    step(27.4, () => { stage.auntTalk = false; });
    sfx(2.4, 'take', 0.4);

    /* THE TIMINGS ARE THE LINE LENGTHS. The first pass had three of these
       starting before the previous one had finished — aunt1 runs 4.96 s,
       aunt2 4.96, ask 1.49, aunt3 6.35, aunt4 3.87 (measured, in the plan
       doc) — and two people talking over each other is the one thing a
       conversation scene cannot survive. Every gap below is about 0.4 s. */
    sfx(3.1, 'v3aunt1');   // "That one? He is the tang kee. The god borrows his body."
    sfx(8.5, 'v3aunt2');   // "He has done this for thirty years. Watch his hands, not his face."

    // and he does look, because she told him to — and the hands she told
    // him to watch are mid-gesture when he does (v5.07)
    /* (v35.0, R244) AND HE GOES ON LOOKING: it was there and back in 2.8 s, too quick to see anything (a stranger, 25 Dec 2026). He looks as she says it, the hands come nearer by the lens, he asks his question without taking his eyes off them, and turns to her for the answer */
    step(9.2, () => { stage.medPlay('magic'); });
    step(17.6, () => { stage.medPlay('idle3'); });
    yawTo(10.2, 11.7, TO_AUNT, TO_MED, smoothK);
    pitchTo(10.2, 11.7, -0.05, -0.06, smoothK);
    api.lens(11.0, 14.8, api.CAM_FOV, 36, smoothK); api.lens(15.6, 17.2, 36, api.CAM_FOV, smoothK);
    yawTo(15.7, 17.2, TO_MED, TO_AUNT, smoothK);
    pitchTo(15.7, 17.2, -0.06, -0.05, smoothK);
    sfx(9.8, 'drum', 0.45);

    sfx(13.9, 'v3ask');    // "Is it real, auntie?"
    /* v5.30: +0.7 s from here — his question grew to 2.12 s and her answer
       at 15.8 came in over it */
    sfx(16.5, 'v3aunt3');  // "Real, not real, I do not know. He drives a lorry."

    /* 22.6  and then she stops folding. Half a second, and the whole scene
       changes register without a single sound effect in it. */
    /* (v35.0) a TRACK, and a little of it: as a step it threw her round for one picture (thirty-five degrees), and her turn to him above, which a film lays
       again on every picture, had her back on the next. She stirs, and stays with him: it is him she warns */
    tr(23.3, 24.3, k => { stage.auntie.rotation.y = TO_AUNT + 0.2 * k; }, smoothK);
    sfx(23.4, 'trancehum', 0.45);
    tr(23.3, 23.8, () => {}, rawK);
    sfx(23.8, 'v3aunt4');  // "Listen to me, boy. Do not sit in the back row tonight."
    api.lens(17.8, 23.2, api.CAM_FOV, 63, smoothK); api.lens(25.1, 27.3, 63, api.CAM_FOV, smoothK);   // (v35.0, R244) nearer to her as she stops folding, and let go as he looks round to the back row

    /* 24.4-26.6  the camera turns, slowly, all the way round to the back of
       the tent — away from the ritual, which is where it has been pointing
       since the film started. */
    yawTo(25.1, 27.3, TO_AUNT, TO_BACK, smoothK);
    pitchTo(25.1, 27.3, -0.05, -0.10, smoothK);
    camTo(25.1, 27.7, TABLE, { x: TABLE.x - 0.30, y: EYE, z: TABLE.z + 0.20 }, smoothK);

    /* The back row, empty, in the sun — and beyond it, through the open
       back of the tent, the stretch of tarmac the opening film taught the
       player to be afraid of. NOTHING MOVES. The rattling chair the first
       version put here is gone, and it is gone on principle: nothing of
       hers is inside this tent. The wrongness of the shot is a warning
       about a chair, an exit, and what the player knows is out there. */
    sfx(27.1, 'bellring', 0.3);       // the ceremony carrying on regardless
    sfx(27.7, 'chime', 0.5);
    sfx(28.3, 'gongdeep', 0.35);
    fade(28.1, 30.1, 0, 1);
    step(30.1, () => { stage.auntie.rotation.y = AUNT_REST; });

    c.endFade = 1;
  }

  /* ------------------------------------------------ D · LEAVE THE GATHERING
     The bad answer, and the emptiest shot in the game. He walks out, and
     the ceremony falls away behind him exactly as far as he walks — and
     when he stops for one last look, THE DRUM STOPS MID-PATTERN. Forty
     people under a tent at ten in the morning, in total silence, and not
     one of them turns round, and nothing else happens at all.

     That nothing is the scene. He leaves with the question instead of the
     answer, and the band starts again behind him, quiet and complete and
     not for him. The teaching priced this choice, and this is what minus
     wisdom sounds like.                                                  */
  function scGo(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, rawK, smoothK,
            duck, stage, camera } = api;

    // turn his back on it
    yawTo(0, 1.4, s.yawRot, Math.PI, smoothK);
    pitchTo(0, 1.4, s.pitchX, -0.01, smoothK);
    sfx(0.6, 'breath', 0.5); handDown(api, 0.3, 1.3);

    /* 1.4-9.4  out. The tent goes quiet behind him on the same track that
       carries him away from it, which is the only honest way to do this. */
    camTo(1.4, 9.4, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, AWAY, smoothK);
    bob(1.4, 9.4, 0.88, 0.034, EYE);
    tr(1.4, 9.4, k => {
      duck('ritual', 1 - 0.86 * k);
      duck('ceremony', 1 - 0.80 * k);
      duck('crowdmur', 1 - 0.72 * k);
      duck('tentamb', 1 - 0.55 * k);
      duck('hornloop', 1 - 0.80 * k);
      duck('cymloop', 1 - 0.84 * k);
      duck('crowdreact', 1 - 0.78 * k);
    }, rawK);
    for (let i = 0; i < 7; i++) sfx(2.0 + i * 0.86, 'step', 0.32 - i * 0.02);
    sfx(4.4, 'drum', 0.4);
    sfx(7.2, 'bellring', 0.2);

    // 9.4-10.9  he stops, and turns round, and it is the opening shot again
    yawTo(9.4, 10.9, Math.PI, 0, smoothK);
    pitchTo(9.4, 10.9, -0.01, -0.02, smoothK);
    sfx(9.8, 'vrelief', 0.75);

    /* 10.9-11.5  and the drum stops. Mid-pattern. Not a decrescendo — a
       CUT, the way a room goes quiet about you, from fifteen metres. */
    tr(10.9, 11.5, k => {
      duck('ritual', 0.14 * (1 - k));
      duck('ceremony', 0.20 * (1 - k));
      duck('crowdmur', 0.28 * (1 - 0.7 * k));
      duck('hornloop', 0.20 * (1 - k));
      duck('cymloop', 0.16 * (1 - k));
      duck('crowdreact', 0.22 * (1 - k));
      stage.drumBeat = 1 - k;
      stage.crowdLife = 1 - 0.92 * k;
    }, rawK);
    sfx(11.3, 'breath', 0.55);

    /* 11.5-13.6  HOLD. The tent, tiny and bright and silent, forty people
       facing the front. Nothing else happens. Nothing else needs to. */
    tr(11.5, 13.6, k => { camera.rotation.z = 0.012 * Math.sin(k * Math.PI * 2); }, rawK);
    sfx(12.6, 'heart', 0.45);

    /* 13.6-14.4  he turns his back on it, and the band starts again behind
       him — quiet, complete, and not for him. */
    yawTo(13.6, 14.6, 0, Math.PI, smoothK);
    tr(13.8, 14.8, k => {
      duck('ceremony', 0.45 * k);
      duck('ritual', 0.35 * k);
      duck('crowdmur', 0.20 + 0.35 * k);
      duck('hornloop', 0.35 * k);
      duck('cymloop', 0.40 * k);
      duck('crowdreact', 0.30 * k);
      stage.drumBeat = 0.7 * k;
      stage.crowdLife = 0.08 + 0.92 * k;
    }, rawK);
    sfx(13.9, 'drum', 0.5);
    sfx(14.5, 'bellring', 0.25);

    /* 14.4-18.0  and away, toward the block, with the drum keeping its own
       time behind him all the way to the lift. Which is the line. */
    camTo(14.4, 17.6, AWAY, FAR, smoothK);
    bob(14.4, 17.6, 0.86, 0.030, EYE);
    sfx(14.3, 'v3left');    // "I could still hear the drum from the lift.
                            //  I told myself that was normal." (v5.30: 6.92 s; 14.8 -> 14.3)
    sfx(15.2, 'step', 0.3); sfx(16.1, 'step', 0.28); sfx(17.0, 'step', 0.26);
    sfx(15.4, 'trancehum', 0.5);
    fade(20.2, 22.2, 0, 1);           // v3left ends at 21.2; the cut waits (v5.30)
    sfx(21.0, 'gongdeep', 0.3);       // the last thing: far off, behind him

    c.endFade = 1;
  }

  /* The values scenes dim FROM, read off the world once it is built rather
     than written twice — so re-tuning the tent's lights or nudging the back
     chair cannot leave a cutscene brightening to a number that no longer
     exists. */
  let REST_TENT = 9;
  let REST_KEY = 26;
  let REST_BACK = 0;

