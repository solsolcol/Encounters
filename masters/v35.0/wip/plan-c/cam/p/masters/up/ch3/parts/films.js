  /* ====================================================================== */
  /* THE SCENES — appended below                                            */
  /* ====================================================================== */
  /* Written in the engine's cutscene language. Every TRACK is a description
     of where things ARE at time t — never a nudge — because the engine
     re-derives them from absolute values each frame, which is the only
     reason skipping and seeking work at all (see LEARNINGS).

     Where the camera lives in this tent, in one place, so five scenes agree: */
  const EYE = 1.62;
  const OUTSIDE  = { x: 0.90, y: EYE, z: 20.5 };   // out in the dark car park
  const GATE     = { x: 0.60, y: EYE, z: 9.60 };   // the tent's open back end
  const BACKROW  = { x: 0.30, y: EYE, z: 6.00 };   // behind the last row
  const WATCH    = { x: 0.00, y: EYE, z: 3.00 };   // in the aisle, watching
  const FRONT    = { x: 0.00, y: EYE, z: -4.75 };  // the head of the aisle
  const INSIDE   = { x: 0.00, y: EYE, z: -5.00 };  // in the ritual space itself
  const TABLE    = { x: 2.90, y: EYE, z: -0.55 };  // stood at the paper table
  const AWAY     = { x: 1.20, y: EYE, z: 15.5 };   // back out in the car park
  const FAR      = { x: 1.20, y: EYE, z: 19.5 };   // and still going

  /* --------------------------------------------------------- THE OPENING --
     Runs before the chapter card, on a screen that is already black. It is
     the first thing anyone sees of chapter 3 and it has three jobs: get him
     down from the flat to the car park, show him the tent from outside so
     the tent means something, and leave him looking at the one chair that
     is facing the wrong way.

     A MORNING, since Chad's note. The night version opened on a box of light
     in a black car park, which is a shot you simply cannot have at ten in
     the morning — so the equivalent is the other way up: fade in on the
     glare and the top of the block, then tilt DOWN and find the tent
     underneath, already full. Same job, opposite gesture.

     The sound is the spine of it either way. The tent's loops are already
     running when the film starts — the engine plays a chapter's beds through
     a cutscene — so the film DUCKS them to almost nothing while the camera
     is twenty metres out, brings them up on the same track as the walk in,
     and then kills the drum outright at twenty-two seconds. That silence is
     the shot, and it is the one beat daylight cannot touch.

     It ends on black and KEEPS it, so the chapter card comes up over the
     dark rather than over the tent.                                       */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, faceFrom,
            rawK, smoothK, duck, stage, ghost, ghostOpacity, ghostLight,
            handsRoot, armR } = api;

    const ODDC = stage.chairAt[stage.ODD_I];
    /* HER mark: far out on the open tarmac, in the corridor the trees were
       deliberately kept out of, framed dead centre by the tent's open back.
       Not at the chair. Not in the tent. That is the entire revision. */
    const HER = { x: 2.3, z: 23.5 };

    step(0, () => {
      armR.visible = false;               // the hands have no business in this
      stage.drumBeat = 1;
      stage.crowdLife = 1;
      stage.noteStorm = 1;
      ghostOpacity(0);
      stage.turnChair(stage.ODD_I, Math.PI);   // one empty chair, facing out
    });

    /* 0-2.8  black, and the tent heard from a long way off. The loops are
       already running, so this is a duck and not a cue. */
    tr(0, 0.4, () => { duck('tentamb', 0.16); duck('ritual', 0.11);
                       duck('ceremony', 0.09); duck('crowdmur', 0.12);
                       duck('hornloop', 0.08); duck('cymloop', 0.08);
                       duck('crowdreact', 0.10); }, rawK);
    sfx(0.55, 'drum', 0.55);
    sfx(1.00, 'v3wake1');                 // "They put the tent up on Monday."
    camTo(0, 0.1, OUTSIDE, OUTSIDE);
    yawTo(0, 0.1, 0, 0);                  // yaw 0 is -z, which is the tent
    pitchTo(0, 0.1, 0.40, 0.40);          // positive is UP: the sky, and glare

    /* 2.6-5.4  fade up, and it is BRIGHT — the hazy top of the block, the sun
       somewhere off to the left, and nothing else in frame at all. */
    fade(2.6, 5.4, 1, 0);
    sfx(3.4, 'drum', 0.5);
    sfx(4.6, 'cymbal', 0.30);

    /* 4.4-9.6  and then the camera comes down off the sky, and the tent is
       underneath it, and it is already full of people. */
    pitchTo(4.4, 9.6, 0.40, -0.02, smoothK);

    /* 5.2-13.0  he walks in. The dolly and the sound come up on one track,
       which is the only way this ever sounds right. */
    camTo(5.2, 13.0, OUTSIDE, GATE, smoothK);
    bob(5.2, 13.0, 0.82, 0.030, EYE);
    tr(5.2, 13.0, k => {
      duck('tentamb', 0.16 + 0.84 * k);
      duck('ritual', 0.11 + 0.89 * k);
      duck('ceremony', 0.09 + 0.91 * k);   // the band arrives with the walk
      duck('crowdmur', 0.12 + 0.88 * k);
      duck('hornloop', 0.08 + 0.92 * k);
      duck('cymloop', 0.08 + 0.92 * k);
      duck('crowdreact', 0.10 + 0.90 * k);
    }, rawK);
    sfx(6.0, 'step', 0.30); sfx(6.9, 'step', 0.32);
    sfx(7.8, 'drum', 0.6);
    sfx(8.6, 'step', 0.30); sfx(9.5, 'step', 0.32);
    sfx(11.6, 'v3wake2');                 // "My mother told me not to come down."
    sfx(12.0, 'drum', 0.7);

    /* 13.0-17.4  inside the back of it now, and the detail goes past him: the
       brazier taking a bundle of paper, the auntie's table, the stacks. */
    camTo(13.0, 17.4, GATE, BACKROW, smoothK);
    bob(13.0, 17.4, 0.78, 0.026, EYE);
    yawTo(13.0, 16.0, 0, faceFrom(BACKROW.x, BACKROW.z, stage.PAPER.x, stage.PAPER.z),
          smoothK);
    pitchTo(13.0, 16.0, -0.02, -0.07, smoothK);
    // the brazier's smoke going straight up in the still morning air
    tr(13.0, 17.4, k => { stage.noteStorm = 1 + 0.5 * k; }, rawK);
    sfx(13.9, 'burn', 0.65);
    sfx(14.4, 'step', 0.30);
    sfx(15.4, 'drum', 0.7);
    sfx(16.2, 'step', 0.30);

    // 16.0-21.5  and back to the front, because that is where everyone is looking
    yawTo(16.0, 19.4, faceFrom(BACKROW.x, BACKROW.z, stage.PAPER.x, stage.PAPER.z),
          0, smoothK);
    pitchTo(16.0, 19.4, -0.07, -0.01, smoothK);
    camTo(17.4, 21.5, BACKROW, { x: 0.05, y: EYE, z: 4.60 }, smoothK);
    bob(17.4, 21.5, 0.70, 0.020, EYE);
    sfx(18.4, 'drum', 0.8);
    sfx(19.8, 'cymbal', 0.55);
    sfx(20.6, 'drum', 0.8);

    /* 21.9-22.6  THE DRUM STOPS. Forty people and nothing. This is the whole
       reason a cutscene can hold a chapter's loops down. */
    tr(21.9, 22.6, k => {
      duck('ritual', 1 - k);
      duck('ceremony', 1 - k);             // the whole band, not just the drum
      duck('hornloop', 1 - k);
      duck('cymloop', 1 - k);
      duck('crowdreact', 1 - 0.9 * k);     // and the audience holds its breath
      stage.drumBeat = 1 - k;
    }, rawK);

    /* 22.4-26.0  he leans in — and at the front the medium's head goes back,
       one hard wrong movement, and not one person in the tent reacts. */
    camTo(22.4, 26.0, { x: 0.05, y: EYE, z: 4.60 }, WATCH, smoothK);
    sfx(23.3, 'gong', 0.85);
    tr(23.3, 24.1, k => {
      stage.medium.userData.head.rotation.x = -0.85 * k;
      stage.medium.rotation.x = -0.20 * k;
      stage.flags[0].rotation.z = 0.5 + 1.3 * k;
      stage.flags[1].rotation.z = -0.5 - 1.3 * k;
    }, smoothK);
    sfx(23.9, 'cymbal', 0.9);
    step(24.2, () => { stage.crowdLife = 0.12; });   // nobody moves. nobody.
    sfx(24.6, 'breath', 0.55);
    sfx(25.0, 'v3wake3');                 // "Everyone seems fascinated by the performance..."

    /* 26.8-30.2  the camera comes off the front — slowly, the way you look
       when you do not want to — and finds the one chair that is facing the
       wrong way. It is EMPTY. Forty people watch the man at the altar; one
       red plastic chair in row four has been turned to face the open back
       of the tent and the car park beyond it, and nobody sits in it, and
       nobody looks at it. */
    /* the camera CRANES — up half a metre and over the back rows — because
       at eye height the crowd's heads swallow the one empty seat; from just
       above them a single unoccupied red chair, turned the wrong way in a
       full tent, reads instantly */
    const CRANE = { x: -0.35, y: 2.20, z: 4.60 };
    const LOOKCHAIR = faceFrom(CRANE.x, CRANE.z, ODDC.x, ODDC.z);
    camTo(26.8, 29.8, WATCH, CRANE, smoothK);
    yawTo(26.8, 29.8, 0, LOOKCHAIR, smoothK);
    pitchTo(26.8, 29.8, -0.01, -0.34, smoothK);
    sfx(27.4, 'chair', 0.5);
    /* ONE line at a time, everywhere in this film: wake3 ends at 28.97,
       this starts at 29.4, and everything after moves down to keep it so.
       Two James lines talking over each other was the first thing Chad
       heard in the shipped version, because of course it was. */
    sfx(29.7, 'v3chair');       // "There's one chair facing the wrong way. Just one." (v5.30: 29.4 -> 29.7, the line before it grew)
    api.lens(29.6, 34.3, api.CAM_FOV, 50, smoothK); api.lens(34.4, 36.8, 50, api.CAM_FOV, smoothK);   // (v35.0, R244) the one chair, slowly nearer by the lens while it is said; the whole white car park again as he looks out at it

    /* 30.4-34.2  and the camera LIFTS along the line the chair faces — out
       through the open back of the tent, into the glare — AND SHE IS OUT
       THERE. Twenty metres of empty tarmac, full sun, facing the tent.
       Utterly still. Not coming closer. NOT COMING IN.

       No sting under her, and no ghost sound anywhere in this chapter —
       the ceremony stopped its own drum a beat ago, so what plays under
       the reveal is a tent's worth of silence. In three chapters nothing
       has frightened her. The tent does. That is the shot. */
    step(34.2, () => {
      ghost.position.set(HER.x, 0, HER.z);
      ghost.rotation.y = Math.PI;        // facing the tent: forward is +z at 0
    });
    yawTo(34.4, 37.2, LOOKCHAIR, Math.PI + 0.094, smoothK);  // her, dead centre
    pitchTo(34.4, 37.2, -0.34, -0.005, smoothK);
    camTo(34.4, 37.2, CRANE, { x: 0.30, y: EYE, z: 2.30 }, smoothK);
    /* she RESOLVES out of the glare rather than fading in — full daylight,
       so she carries herself, and the light on her is nearly nothing */
    tr(35.6, 37.6, k => {
      ghostOpacity(0.88 * k);
      ghostLight.intensity = 0.12 * k;
    }, rawK);
    sfx(35.0, 'breath', 0.5);
    sfx(38.0, 'v3out1');        // "She's out there! Standing outside..."
    sfx(42.6, 'heart', 0.45);

    // 43.7  four words, and they change what the whole game has been about
    sfx(43.7, 'v3out2');        // "She's not coming in."
    fade(45.6, 47.6, 0, 1);
    // the drum starts again, alone, in the black — the tent does not care
    tr(46.2, 47.6, k => { duck('ritual', 0.55 * k); }, rawK);
    sfx(46.6, 'drum', 0.7);

    step(47.6, () => {
      armR.visible = true;
      stage.crowdLife = 1;
      stage.drumBeat = 1;
      stage.medium.userData.head.rotation.x = 0;
      stage.medium.rotation.x = 0;
    });
    c.keep.ghostGone = true;      // she is not standing there when play starts
    c.endFade = 1;
    c.keepFade = true;            // the chapter card comes up over this black
  }

