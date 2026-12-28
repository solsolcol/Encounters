  /* ====================================================================== */
  /* THE SCENES                                                             */
  /* ====================================================================== */
  /* (v35.0) How far a page is from a wide one: nothing at all where it is wider than it is tall (every shot there is what it was, to the bit), all of it on a phone held
     upright, which sees the middle third of a shot: what a shot needs and a phone loses at its sides is brought in by this much. */
  const narrowOf = api => { const k = Math.min(1, Math.max(0, (1 - api.camera.aspect) / 0.35)); return k * k * (3 - 2 * k); };
  /* Where the camera lives in this flat, in one place, so six scenes agree: */
  const EYE = 1.62;                                  // standing
  const SEATED = 1.18;                               // on the dining chair
  const ATTABLE = { x: 1.3, y: SEATED, z: 0.55 };    // seated, facing the window
  const MIDROOM = { x: 0.1, y: EYE, z: 0.9 };
  const SOFAPT = { x: 2.35, y: EYE, z: 1.15 };      // standing at the sofa
  const LYING = { x: 2.55, y: 0.72, z: 1.15 };      // head on the sofa arm
  const PHONEPT = { x: -0.4, y: EYE, z: 1.55 };     // a step off the phone table —
                                                    // close enough to hold the
                                                    // handset, far enough that the
                                                    // phone can actually be SEEN
  /* the sit-down, shared by every scene that begins at the chair: the same
     two seconds, so the player always sees themselves sit before the
     thinking goes wherever it goes */
  function sitDown(api, s) {
    const { tr, camTo, yawTo, pitchTo, sfx, faceFrom, smoothK } = api;
    const start = { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z };
    camTo(0, 1.8, start, ATTABLE, smoothK);
    yawTo(0, 1.8, s.yawRot, 0, smoothK);          // facing -z: the window
    pitchTo(0, 1.8, s.pitchX, -0.06, smoothK);
    sfx(1.1, 'sitdown', 0.8);
    tr(1.8, 2.4, () => {}, api.rawK);             // the settle
  }

  /* --------------------------------------------------------- THE OPENING --
     Three knocks on a bright morning. Ma opens the door and the tang-ki
     from the tentage steps in — and reads the flat like a letter: the
     threshold, the kitchen doorway (a small bow to the empty dark), and
     then the dining chair, where his hand goes UNDER the seat and comes
     out with the hell note. His first words in the whole game land on the
     note held up in the morning light. Title card on that image.
     Every timing here is measured take length + gap, per the plan doc.  */
  /* v5.07: A REAL TURN. Chad's catwalk take (Walk Start Turn 180 Right)
     rotates his HIPS a half turn to the right over TURN_DUR seconds while
     the group holds still — so the group's yaw is walked from ry0 to
     (ry1 + PI) across the take, and when it ends the take is cut for `then`
     (whose hips carry no yaw) with the group snapped to ry1. The visible
     facing is continuous through the cut: (ry1+PI) + (-PI) before it, ry1 + 0
     after. The group's share is wrapped to the short way round, so a turn
     that is not exactly a half turn absorbs the difference as a slow drift
     under the take rather than a second spin. `ts` speeds the take up for
     turns that happen at the start of a walk (the glides are eased, so the
     first second of one barely moves him).

     A TRACK HOLDS: the cutscene engine re-applies every `tr` at k = 1 on
     every frame after its end (there is no cut-off past t1, and later
     tracks win), so a track that writes rotation.y would pin the yaw
     forever and every later `step` on it would lose. `yawTr` below is the
     one-shot form: it writes until it has delivered k = 1 once, then goes
     inert and leaves the property to whoever writes it next. Found by
     measurement — he walked to the altar facing backwards. */
  const TURN_DUR = 2.92;                          // measured on the baked clip
  const wrapA = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
  const yawTr = (tr, ease, t0, t1, fn) => {
    let done = false;
    tr(t0, t1, k => { if (done) return; fn(k); if (k >= 0.999) done = true; }, ease);
  };
  function mkTurn(api) {
    const { tr, step, stage, smoothK } = api;
    return (t0, ry0, ry1, ts = 1, then = 'walk', thenTs = 1) => {
      const dur = TURN_DUR / ts;
      const share = wrapA(ry1 + Math.PI - ry0);
      step(t0, () => { stage.tangki.rotation.y = ry0; stage.tangPlay('turn', ts, 0.12, true); });
      yawTr(tr, smoothK, t0, t0 + dur, k => { stage.tangki.rotation.y = ry0 + share * k; });
      /* v5.30: a HARD cut into `then`, not a 0.15 s crossfade. The group
         snaps by -PI on this frame; the take's hips carry -PI and the next
         take's carry 0, so the two cancel only if the hips change on the
         SAME frame. A crossfade let the group snap first and the hips
         blend after, and for 0.15 s he faced the wrong way and whipped
         round — Chad: "a double spin after he turns around". The law was
         already in LEARNINGS (v5.07: a fade of 0 is a hard cut that bakes
         the pose); this is the one place that had not been held to it. */
      step(t0 + dur, () => { stage.tangki.rotation.y = ry1; stage.tangPlay(then, thenTs, 0); });
    };
  }

  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;

    const SOFA_END = { x: 2.3, y: EYE, z: 1.05 };
    const MIDPUSH = { x: 0.8, y: EYE, z: 1.7 };
    const DOORAT = { x: stage.DOORM.x, z: stage.R.zNear };
    const KD = { x: -stage.R.x, z: stage.KDOOR.z };
    const Y_DOOR = faceFrom(SOFA_END.x, SOFA_END.z, DOORAT.x, DOORAT.z);
    const Y_DOOR2 = faceFrom(MIDPUSH.x, MIDPUSH.z, DOORAT.x, DOORAT.z);
    const Y_KD = faceFrom(MIDPUSH.x, MIDPUSH.z, KD.x, KD.z);
    const CHX = 1.3, CHZ = 0.25;                 // the chair (the note's spot)
    const LOWCAM = { x: CHX - 0.95, y: 0.52, z: CHZ + 0.95 };
    const Y_LOW = faceFrom(LOWCAM.x, LOWCAM.z, CHX, CHZ);
    /* THE REVEAL geometry — v5.25, Chad's call: "i want the tangki to walk
       to the table and the next shot immediately zooms in on the table
       surface with the hellnote placed on it, instead of showing the
       tangki trying to hold it up in his hand."

       So the note is not held up any more. He takes it from under the
       seat, carries it the short step to the table, SETS IT DOWN, and the
       film cuts to the wood.

       Where it lands is not a new number: it is NOTE_HOME, the spot the
       chapter's play state already puts the note in — his end of the
       table, on the room-facing edge, clear of the pot and both cups. So
       the film now ends with the note exactly where the chapter begins
       with it, instead of somewhere the engine has to move it from.

       Where he STANDS to reach it is measured against the furniture the
       v5.03 audit boxed: (0.72, 0.28) is 0.37 m off the table's near edge,
       0.11 m clear of the thinking chair's box, and 0.61 m from the note —
       a reach with a lean, not a walk through the dining set.           */
    const PLACE = { x: 0.72, z: 0.28 };            // where he sets it down from
    /* 1.6 m back, not 0.9: at 0.9 his robe was most of the frame and the
       table he is walking to was not in it. */
    const MIDCAM = { x: -0.25, y: 1.50, z: 1.55 };  // the room-side view of that
    const Y_MID = faceFrom(MIDCAM.x, MIDCAM.z, PLACE.x, PLACE.z);
    /* the insert: over the table's far side looking back across the note,
       so the wood fills the frame and his robe stands beyond it. 0.54 m
       from a 15 cm note is a third of frame. */
    const TBL_NOTE = { x: stage.TABLE.x - 0.32,
                       y: stage.TABLE.top + 0.026,
                       z: stage.TABLE.z + 0.33 };  // = NOTE_HOME, in the world
    const TBL_CAM = { x: 1.28, y: 1.00, z: -0.66 };
    const Y_TBL = faceFrom(TBL_CAM.x, TBL_CAM.z, TBL_NOTE.x, TBL_NOTE.z);
    const turnTo = mkTurn(api);
    /* seat the note in the palm: along the finger axis of the hand bone
       (measured as (-0.69, 0.72, 0) in bone space), a centimetre off the
       palm, its face turned out; scaled back to world size because the
       bone carries the model's ~95x scale */
    const noteToHand = () => {
      const h = stage.tangHand;
      if (!h) return false;
      const ws = h.getWorldScale(new stage.note.position.constructor());
      stage.note.parent?.remove(stage.note);
      h.add(stage.note);
      stage.note.visible = true;
      stage.note.scale.setScalar(1 / ws.x);
      stage.note.position.set(-0.69 * 0.11 / ws.x, 0.72 * 0.11 / ws.x, 0.05 / ws.x);
      stage.note.rotation.set(0, 0, 0.76);
      return true;
    };
    /* v5.25: the solver that aimed the note at the lens INSIDE his hand is
       gone with the shot it existed for. `noteToHand` stays — he still
       carries the note from the chair to the table — but nothing has to
       make a plane in a bone's frame face a camera any more, because the
       camera now looks at a table.                                      */
    /* the note comes back off the hand at full size: noteToHand divides it
       down by the bone's ~95x world scale to survive being parented there */
    const noteToTable = () => {
      stage.note.parent?.remove(stage.note);
      stage.NOTE_HOME.parent.add(stage.note);
      stage.note.scale.setScalar(1);
      stage.note.position.copy(stage.NOTE_HOME.pos);
      stage.note.rotation.copy(stage.NOTE_HOME.rot);
      stage.note.visible = true;
    };

    step(0, () => {
      handsRoot.visible = false;
      ghostOpacity(0);
      stage.doorMain.rotation.y = 0;
      duck('v5room', 0.5); duck('clock', 0.4);
      /* the note starts where four chapters left it: under the chair seat */
      stage.tangki.position.set(stage.DOORM.x, 0, stage.R.zNear + 0.85);
      stage.tangki.rotation.y = Math.PI;         // facing the door from outside
      /* she answered during the black and stands ASIDE, clear of the leaf's
         swing and of his entry line - (-1.7,2.1) was exactly where his
         threshold stop lands, and the two meshes stood inside each other */
      stage.ma.position.set(-1.45, 0, 1.55);
      stage.ma.rotation.y = faceFrom(-1.45, 1.55, DOORAT.x, DOORAT.z) + Math.PI;
      const ch = stage.chairs[0];
      ch.add(stage.note);
      stage.note.position.set(0, 0.42, 0.02);
      stage.note.rotation.set(Math.PI / 2, 0, 0.4);
    });

    // 0-6.5 black: the morning, three knocks, Ma crossing, his line
    sfx(0.8, 'doorknock', 0.9);
    sfx(2.2, 'hallsteps', 0.5);
    sfx(3.5, 'v5wake1');                          // 1.72 s
    fade(6.5, 7.4, 1, 0);
    camTo(6.5, 16.0, SOFA_END, MIDPUSH, smoothK);
    yawTo(6.5, 16.0, Y_DOOR, Y_DOOR2, smoothK);
    pitchTo(6.5, 16.0, -0.02, -0.03, smoothK);

    // 7.2-10.2 the door opens on the morning corridor; Ma lets him in
    sfx(7.2, 'doorcreak', 0.7);
    tr(7.2, 9.0, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * k; }, smoothK);
    sfx(8.0, 'v5ma1');                            // 2.19 s
    // 10.5-13.5 he steps in and STOPS AT THE THRESHOLD; the house is read
    step(10.5, () => { stage.tangPlay('walk', 0.45); });    // v5.07: on real feet
    step(13.5, () => { stage.tangPlay('idle'); });
    tr(10.5, 13.5, k => {
      stage.tangki.position.set(
        stage.DOORM.x + 0.35 * k, 0, stage.R.zNear + 0.85 - 1.55 * k);
    }, smoothK);
    // a slow look into the flat's heart: the table, the room he was called for
    step(13.5, () => { stage.tangki.rotation.y = faceFrom(-1.85, 1.9, 0.9, 0.0) + Math.PI; });
    // the door swings shut behind him while every eye is on his stillness
    sfx(13.9, 'doorcreak', 0.4);
    tr(13.8, 15.2, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * (1 - k); }, smoothK);

    // 16-22 he crosses to the KITCHEN DOORWAY and BOWS to the empty dark
    yawTo(16.0, 19.0, Y_DOOR2, Y_KD, smoothK);
    step(16.0, () => {
      stage.tangki.rotation.y = faceFrom(-1.85, 1.9, -2.15, -0.8) + Math.PI;
      stage.tangPlay('walk', 0.65);              // 2.7 m in 3.6 s
    });
    step(19.6, () => { stage.tangPlay('idle'); });
    tr(16.0, 19.6, k => {
      stage.tangki.position.set(
        stage.DOORM.x + 0.35 + (-2.15 - (stage.DOORM.x + 0.35)) * k, 0,
        stage.R.zNear - 0.7 + (stage.KDOOR.z + 0.6 - (stage.R.zNear - 0.7)) * k);
    }, smoothK);
    step(19.6, () => { stage.tangki.rotation.y = faceFrom(-2.15, stage.KDOOR.z + 0.6, KD.x, KD.z) + Math.PI; });
    tr(20.0, 22.2, k => { stage.tangBow = 0.5 * Math.sin(Math.PI * k); }, rawK);
    sfx(18.5, 'v5wake2');                         // 2.19 s: "Why is he bowing..."

    // 22.5-27 he turns to the dining table; the camera pans with him, then
    // HARD CUTS low, under it. Only now, with his path clear, does Ma
    // withdraw to her place by the kitchen - off-frame, behind the pan.
    /* the one true turnaround of the film: from the kitchen dark, 177
       degrees round to the chair — the catwalk take, quickened, under the
       eased start of the walk */
    turnTo(22.5, faceFrom(-2.15, stage.KDOOR.z + 0.6, KD.x, KD.z) + Math.PI,
           faceFrom(-2.15, -0.8, CHX - 0.55, CHZ + 0.4) + Math.PI, 1.6, 'walk', 0.85);
    step(25.8, () => { stage.tangPlay('idle'); });
    tr(22.5, 25.8, k => {
      stage.tangki.position.set(
        -2.15 + (CHX - 0.55 - -2.15) * k, 0,
        stage.KDOOR.z + 0.6 + (CHZ + 0.4 - (stage.KDOOR.z + 0.6)) * k);
    }, smoothK);
    yawTo(22.3, 24.2, Y_KD, faceFrom(MIDPUSH.x, MIDPUSH.z, CHX - 0.55, CHZ + 0.4), smoothK);
    step(23.0, () => {
      /* she turns the way she is about to travel, and WALKS it: 2.6 m over
         4 s is 0.65 m/s, a shade brisker than the take's own 0.48, which
         at this distance and behind the pan reads as unhurried. */
      stage.ma.rotation.y = faceFrom(-1.45, 1.55, -2.45, -0.85) + Math.PI;
      stage.maPlay('walkstart');
    });
    tr(23.0, 27.0, k => {
      stage.ma.position.set(-1.45 + (-2.45 - -1.45) * k, 0, 1.55 + (-0.85 - 1.55) * k);
    }, smoothK);
    step(26.0, () => { stage.maPlay('walkstop'); });   // she arrives, she stops
    step(27.4, () => { stage.ma.rotation.y = 1.2; stage.maPlay('idle'); });
    step(25.8, () => { stage.tangki.rotation.y = faceFrom(CHX - 0.55, CHZ + 0.4, CHX, CHZ) + Math.PI; });
    camTo(24.2, 24.2, LOWCAM, LOWCAM);            // a hard cut down
    yawTo(24.2, 24.2, Y_LOW, Y_LOW);
    pitchTo(24.2, 26.0, 0.14, 0.10, smoothK);     // up, at the seat's underside

    // 26.5-28.5 the hand goes under the seat: the pull
    sfx(26.5, 'notepull', 0.9);
    step(27.3, () => {
      stage.chairs[0].remove?.(stage.note);
      stage.setTangProps(false);                  // the signboard leaves the hand the note takes
      if (!noteToHand()) {                        // no bone yet: the old fixed spot
        stage.tangki.add(stage.note);
        stage.note.position.set(0.2, 1.05, 0.2);
        stage.note.rotation.set(0.3, 0.4, 0.2);
      }
    });

    /* 28.4-30.2 HE STANDS AND TAKES IT TO THE TABLE. The camera comes up
       off the floor with him — the low shot was for the hand under the
       seat, and holding it while he walks away would be a shot of his
       ankles. He crosses the 0.37 m to the table's edge on real feet.  */
    camTo(28.4, 30.2, LOWCAM, MIDCAM, smoothK);
    yawTo(28.4, 30.2, Y_LOW, Y_MID, smoothK);
    pitchTo(28.4, 30.2, 0.10, -0.274, smoothK);
    step(28.4, () => { stage.tangPlay('walk', 0.5); });
    tr(28.4, 29.9, k => {
      stage.tangki.position.set(CHX - 0.55 + (PLACE.x - (CHX - 0.55)) * k, 0,
                                CHZ + 0.4 + (PLACE.z - (CHZ + 0.4)) * k);
    }, smoothK);
    tr(28.4, 29.9, k => {
      const a = faceFrom(CHX - 0.55, CHZ + 0.4, CHX, CHZ) + Math.PI;
      const b = faceFrom(PLACE.x, PLACE.z, TBL_NOTE.x, TBL_NOTE.z) + Math.PI;
      let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d));   // the short way
      stage.tangki.rotation.y = a + d * k;
    }, smoothK);
    step(29.9, () => { stage.tangPlay('idle'); });
    // he leans over the table to set it down, and straightens after
    tr(29.9, 30.3, k => { stage.tangBow = 0.22 * k; }, smoothK);
    tr(30.5, 31.4, k => { stage.tangBow = 0.22 * (1 - k); }, smoothK);

    /* 30.2 THE PLACEMENT — the note leaves his hand for the wood, at
       NOTE_HOME, and the sound is the reveal (Chad: "a sound effect to
       show that the hellnote was placed on the table"). */
    step(30.2, () => { noteToTable(); });
    sfx(30.2, 'noteset', 0.95);

    /* 30.4-41.5 THE INSERT: the TABLE SURFACE, the note lying on it in the
       morning light — the real photographed art, a third of the frame, and
       his robe beyond the near edge. A hard cut, then the slowest push in
       the film. His first words in five chapters of game land here, and
       then the boy names what he is looking at.                        */
    camTo(30.4, 30.4, TBL_CAM, TBL_CAM);          // the hard cut across
    yawTo(30.4, 30.4, Y_TBL, Y_TBL);
    pitchTo(30.4, 30.4, -0.427, -0.427);
    camTo(30.4, 41.5, TBL_CAM,
      { x: TBL_CAM.x - 0.05, y: TBL_CAM.y - 0.04, z: TBL_CAM.z + 0.08 }, smoothK);
    yawTo(30.4, 41.5, Y_TBL, Y_TBL);
    pitchTo(30.4, 41.5, -0.427, -0.427);
    // the black takes him back to his idle; restore() re-homes the note
    step(41.8, () => { stage.tangPlay('idle', 1, 0); stage.setTangProps(true); });
    sfx(31.2, 't5note');                          // 3.55 s: "Here. Under where you sit."
    sfx(35.4, 'v5wake3');                         // 5.15 s: "That's the hell note..."

    tr(40.3, 40.8, () => {}, rawK);
    fade(40.6, 42.6, 0, 1);
    step(42.5, () => { handsRoot.visible = true; });

    c.endFade = 1;
    c.keepFade = true;
  }

