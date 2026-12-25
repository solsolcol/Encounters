  /* ------------------------------------------- A · SEEK EXPERIENCED GUIDANCE
     The sit-down: chapter 4's chair, same framing, opposite light. His
     teaching lands slow across the table, and then the HALLWAY of every
     night scene is examined calmly, in daylight, exactly as the source
     says. Fear gives way to observation.                                */
  function scGuide(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;
    const Y_TANG = faceFrom(ATTABLE.x, ATTABLE.z, stage.tangki.position.x, stage.tangki.position.z);
    const RISEN = { x: 1.25, y: EYE, z: 1.3 };
    /* (v35.0) on a phone the lens goes straight to the corridor's mouth, clear of him, stops there and widens: half a metre in, all a phone saw of the corridor was
       its bare end wall, for ten seconds of what he says about it */
    const N = narrowOf(api);
    const HALLCAM = { x: 1.15 + 0.95 * N, y: EYE, z: 2.2 - 0.2 * N };
    const HALLIN = { x: 2.05 + 0.05 * N, y: EYE, z: 3.4 - 0.95 * N };   // corridor CENTRE, half a metre in
    if (N) { api.lens(18.0, 23.0, 72, 72 + 16 * N, smoothK); api.lens(30.0, 32.5, 72 + 16 * N, 72, smoothK); }
    const Y_HALL = faceFrom(HALLCAM.x, HALLCAM.z, 2.05, stage.R.zNear + 2.2);

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    sitDown(api, s);
    // he turns to the boy who just sat down at his table
    step(2.6, () => {
      handsRoot.visible = true;                       // his hands on the table
      stage.tangki.rotation.y = faceFrom(
        stage.tangki.position.x, stage.tangki.position.z,
        ATTABLE.x, ATTABLE.z) + Math.PI;
    });
    yawTo(2.8, 4.0, 0, Y_TANG, smoothK);
    pitchTo(2.8, 4.0, -0.06, -0.03, smoothK);
    sfx(2.2, 'teaset', 0.6);
    tr(3.0, 5.0, k => { duck('v5room', 1 - 0.5 * k); }, rawK);

    /* 5.0-15.1 the teaching (10.11 s since v5.15), the tang-ki stepping a
       half-pace in. v5.30: everything after it moved 4.5 s EARLIER — the
       tail was authored for the 14.76 s take this line used to be, so
       since v5.15 the room sat in silence for five seconds after "that is
       why this morning is quiet" (Chad: "a big gap of silence"). One
       breath of air is what the moment wants, not five. */
    sfx(5.0, 't5teachA');
    camTo(6.0, 15.0, ATTABLE,
      { x: ATTABLE.x - 0.08, y: ATTABLE.y + 0.02, z: ATTABLE.z - 0.10 }, smoothK);

    // 16-21.5 he turns for the corridor; the boy rises and follows
    step(16.0, () => { handsRoot.visible = false; });
    /* two legs, because the straight line from the head of the table to the
       corridor mouth clips the table's corner */
    const Y_L1 = faceFrom(0.18, -0.55, 0.3, 0.6) + Math.PI;
    const Y_L2 = faceFrom(0.3, 0.6, 1.55, 2.35) + Math.PI;
    step(16.5, () => { stage.tangki.rotation.y = Y_L1; stage.tangPlay('walk', 0.45); });
    tr(16.5, 18.7, k => {
      stage.tangki.position.set(0.18 + (0.3 - 0.18) * k, 0, -0.55 + (0.6 - -0.55) * k);
    }, smoothK);
    /* v5.07: the corner is WALKED — 38 degrees of yaw eased over the first
       stride of the second leg, feet still going. The turnaround take is
       for turnarounds; on a corner it would spin him past and back. */
    step(18.7, () => { stage.tangPlay('walk', 0.8); });
    yawTr(tr, smoothK, 18.7, 19.4, k => { stage.tangki.rotation.y = Y_L1 + wrapA(Y_L2 - Y_L1) * k; });
    tr(18.7, 21.0, k => {
      stage.tangki.position.set(0.3 + (1.55 - 0.3) * k, 0, 0.6 + (2.35 - 0.6) * k);
    }, smoothK);
    // beside the corridor mouth, looking down the hall
    step(21.0, () => {
      stage.tangki.rotation.y = faceFrom(1.55, 2.35, 2.05, stage.R.zNear + 2.2) + Math.PI;
      stage.tangPlay('idle');
    });
    camTo(17.0, 22.0, ATTABLE, HALLCAM, smoothK);
    yawTo(17.0, 22.0, Y_TANG, Y_HALL, smoothK);
    pitchTo(17.0, 22.0, -0.03, 0.0, smoothK);

    /* 22-28.7 the hallway, calmly (6.69 s): the same corridor as every
       night, with the sun in it. The camera drifts INTO the mouth.      */
    sfx(22.0, 't5hallA');
    /* enter EARLY - by 30 the camera stands inside the mouth, so most of the
       6.7 s line plays over the down-hall view, not over the approach wall.
       The aim also straightens as it enters: Y_HALL was computed from
       HALLCAM and, held from inside, turned half the frame into the
       corridor's right wall at grazing angle.                            */
    camTo(22.5, 25.5, HALLCAM, HALLIN, smoothK);
    const Y_HALLIN = faceFrom(HALLIN.x, HALLIN.z, 2.05, stage.R.zNear + 2.2) - 0.10 * N;
    yawTo(22.5, 25.5, Y_HALL, Y_HALLIN, smoothK);

    // 30-33.5 back to the room; a soft close
    yawTo(30.0, 32.5, Y_HALLIN, faceFrom(2.05, 3.4, 1.3, -0.6), smoothK);
    if (N) camTo(30.0, 33.0, HALLIN, { x: 2.05, y: EYE, z: 3.4 }, smoothK);      // (he turns round into the corridor and ends where he always ended: the old man, and the room behind him)
    sfx(32.7, 'chime', 0.45);
    sfx(34.1, 'breath', 0.5);
    tr(34.0, 35.8, k => { duck('v5room', 0.5 + 0.5 * k); }, rawK);
    fade(36.0, 39.0, 0, 1);
    step(38.9, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* ------------------------------------------------- B · TRUST FEAR ALONE
     The room in his head. He stares at the note and the morning drains:
     the day sounds die, the fog closes, and the poltergeist of chapter 4
     REPLAYS around him, loud and circling — while the bright room stands
     perfectly still. The tang-ki's voice cuts it, and everything releases
     at once. The scare is a lie told by fear, staged honestly.          */
  function scFear(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, camera, ghostOpacity, handsRoot } = api;
    /* from the SOFA side: the old spot (0.55, 0.85) had the tang-ki dead on
       the line to the note, and his robe hid the scene's whole subject */
    const AT_TABLE = { x: 1.85, y: EYE, z: 0.75 };
    const Y_NOTE = faceFrom(AT_TABLE.x, AT_TABLE.z, 0.98, -0.27) + 0.04 * narrowOf(api);      // (v35.0) a phone holds the two of them, him and the note

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // he was already watching before you decided anything
    step(0.4, () => {
      stage.tangki.rotation.y = faceFrom(0.18, -0.55, AT_TABLE.x, AT_TABLE.z) + Math.PI;
    });
    camTo(0, 2.2, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, AT_TABLE, smoothK);
    yawTo(0, 2.2, s.yawRot, Y_NOTE, smoothK);
    /* (v35.0) -0.31, from -0.54: tilted that far down at the note, the upper bar cut his head off at the eyes on a phone and at the mouth on a desktop, and he
       speaks here. The note lies in the lower half of the picture still. */
    pitchTo(0, 2.2, s.pitchX, -0.31, smoothK);

    /* 3-6 the morning drains: the world outside whites into the fog, the
       room's fill dies, the altar ember goes out. Sound first, then light. */
    tr(3.0, 6.0, k => {
      duck('v5room', 1 - 0.95 * k); duck('clock', 1 - k);
      stage.setFogDensity(0.008 + 0.042 * k);
      stage.duskFill.intensity = 0.15 - 0.11 * k;
      stage.altLight.intensity = 0.9 - 0.75 * k;
    }, rawK);
    sfx(5.8, 'heart', 0.5);

    /* 7-15.5 chapter 4's night, replayed by his own head, circling.
       v5.30 (Chad: "make the camera shake more and footsteps louder"):
       the steps come up 3 dB and closer, the chair with them, and the roll
       is two and a half times what it was with a faster tremor riding on
       it — a head that cannot hold still, not a boat. */
    sfx(7.0, 'hallsteps', 1.2);
    sfx(10.0, 'chair', 1.0);
    sfx(12.5, 'hallsteps', 1.1);
    /* (v35.0) as strong as before and as quick, and never twice the same: it went from side to side like a clock, once every three quarters of a second */
    const shake = (t) => Math.sin(t * 8.5 + 1.5 * Math.sin(t * 1.7) + 0.9 * Math.sin(t * 3.3 + 1.1)) * (0.021 + 0.008 * Math.sin(t * 2.3 + 0.6)) + Math.sin(t * 23.0 + 2.0 * Math.sin(t * 2.9)) * 0.006;
    tr(7.0, 15.5, (k, t2) => { camera.rotation.z = shake(t2) * k; }, rawK);
    sfx(15.3, 'boom', 0.6);

    /* 16.5-23.0 his voice cuts through (6.53 s since v5.15). The first
       half lands in the fear; at 19.5 EVERYTHING releases at once and the
       second half lands in a bright, still, unchanged room.             */
    sfx(16.5, 't5fearB');
    /* (v35.0) a TRACK, half a second long: as a step it let go for one frame (the window flashed) and the drain and the shake above, which a film applies again on
       every frame, wrote themselves back on the next, so the bright, still, unchanged room never came, nor its clock */
    tr(19.5, 20.0, (k, t2) => {
      duck('v5room', 0.05 + 0.95 * k); duck('clock', k);
      stage.setFogDensity(0.05 - 0.042 * k);
      stage.duskFill.intensity = 0.04 + 0.11 * k;
      stage.altLight.intensity = 0.15 + 0.75 * k;
      camera.rotation.z = shake(t2) * (1 - k);
    }, smoothK);
    pitchTo(19.5, 22.0, -0.31, -0.10, smoothK);

    /* 24.3-29.9 the boy, shaky (5.64 s). v5.30: 27.0 -> 24.3 — the old cue
       waited on a 9.33 s take that has been 6.53 s since v5.15, so four
       seconds of nothing sat between "you did wrong" and his answer
       (Chad: "a gap of silence"). 1.3 s of air is a person taking that in. */
    sfx(24.3, 'v5fearB1');
    tr(30.2, 32.6, () => {}, rawK);
    fade(32.9, 35.9, 0, 1);
    step(35.8, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* ------------------------------------------------ C · DISMISS EVERYTHING
     A short laugh, a turned back — and the flat declines to be dismissed:
     the room itself dims and the fan stops mid-turn. No ghost, no strings.
     He stops mid-step and does not turn around. (Until v5.24 the curtains
     billowed with no wind as well; Chad took the curtains out of this
     window, so the dim, the stopped fan and his own flinch are the whole
     answer now.)                                                        */
  function scDismiss(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, camera, ghostOpacity, handsRoot, yaw, pitch, mixAngle } = api;
    const AT_TABLE = { x: 1.7, y: EYE, z: 0.6 };  // sofa side: the note in the clear
    const Y_NOTE = faceFrom(AT_TABLE.x, AT_TABLE.z, 0.98, -0.27) + 0.04 * narrowOf(api);
    const TO_WIN = faceFrom(0.2, -0.9, stage.WIN.x, -stage.R.z);

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // he watches the dismissal without a word
    step(0.4, () => {
      stage.tangki.rotation.y = faceFrom(0.18, -0.55, AT_TABLE.x, AT_TABLE.z) + Math.PI;
    });
    camTo(0, 2.0, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, AT_TABLE, smoothK);
    yawTo(0, 2.0, s.yawRot, Y_NOTE, smoothK);
    pitchTo(0, 2.0, s.pitchX, -0.50, smoothK);

    // 2.8-5.3 "Paper. It's just paper." (2.43 s)
    sfx(2.8, 'v5disC1');

    // 6.2-10 he turns his back on it and walks for the window
    yawTo(6.2, 8.2, Y_NOTE, TO_WIN, smoothK);
    pitchTo(6.2, 8.2, -0.50, -0.02, smoothK);
    camTo(6.2, 10.0, AT_TABLE, { x: 0.2, y: EYE, z: -0.9 }, smoothK);

    // 9.4-15.4 the tang-ki, quiet, behind him (5.96 s since v5.15)
    sfx(9.4, 't5disC');

    /* 15.5-21.8 THE ANSWER — v5.30, to Chad's spec: "after the tangki says
       'caught in its fire', i want the single hellnote to fly off from
       the table with wind physics/movement, and cinematically fly out of
       the window by its own as the camera tracks the hellnote, to end
       that scene, instead of a big gap of nothing right now."

       He has his back to the table, facing the window. The note lifts off
       the wood behind him, trembles up to shoulder height, sails past his
       RIGHT shoulder into frame, and goes out through the window into the
       morning while the camera turns to catch it and follows it out. The
       fan still stops mid-turn and the room still dims for the length of
       it (the v5.15 answer) — the flat answers "just paper" by sending the
       paper away. The path is authored in WORLD space and written into the
       note's table-local frame (the table sits unrotated at TABLE.x/z);
       stage.restore() puts the note back at NOTE_HOME, so nothing here has
       to be undone. `noteflight` is a new sound: one sheet lifting,
       flapping and a low gust, 6.5 s, made for this shot.
       v6.1 (Chad: "reduce the delay after the tangki says 'in its fire'
       and between the hellnote starts flying"): the whole tail 0.8 s
       earlier — his line ends at 15.36 and the paper lifts at 15.6, a
       quarter-second, where it used to wait a full second.              */
    const NW = { x: stage.TABLE.x, z: stage.TABLE.z };     // world -> table-local
    const CAM_C = { x: 0.2, y: EYE, z: -0.9 };             // where he stands, facing the window
    const CAM_D = { x: -0.05, y: EYE, z: -1.55 };          // the step after it
    const FLY0 = 15.6, FLY1 = 21.8;
    const flyAt = (t) => {                                  // the note's world position at cine time t
      const u = Math.max(0, Math.min(1, (t - FLY0) / (FLY1 - FLY0)));
      const e = u * u * (3 - 2 * u);
      // three legs: lift off the table, past the shoulder to the glass, out and away
      let x, y, z;
      if (u < 0.22) { const k = u / 0.22, kk = k * k;
        x = 0.98 - 0.18 * k; y = 0.776 + 0.57 * kk; z = -0.27 - 0.18 * k; }
      else if (u < 0.62) { const k = (u - 0.22) / 0.40;
        x = 0.80 - 1.00 * k; y = 1.35 + 0.20 * Math.sin(Math.PI * k) + 0.10 * k; z = -0.45 - 2.15 * k; }
      else { const k = (u - 0.62) / 0.38;
        x = -0.20 - 0.70 * k; y = 1.55 + 0.55 * k * k; z = -2.60 - 4.90 * k; }
      const s2 = t - FLY0;                                  // the flutter riding on the path
      x += Math.sin(s2 * 7.3) * 0.045 * (1 - 0.5 * e);
      y += Math.sin(s2 * 11.0) * 0.03;
      return { x, y, z, s2 };
    };
    sfx(15.5, 'noteflight', 0.75);
    tr(FLY0, FLY1, (k, t) => {
      const f = flyAt(t);
      stage.note.position.set(f.x - NW.x, f.y, f.z - NW.z);
      // tumbling: a sheet never flies flat
      stage.note.rotation.set(-Math.PI / 2 + Math.sin(f.s2 * 5.1) * 0.9,
                              f.s2 * 2.3,
                              0.5 + Math.sin(f.s2 * 3.7) * 0.8);
    }, rawK);
    // the fan and the dim, as before — the room's answer is now visible too
    tr(15.7, 16.3, k => { stage.fanSpeed = 1 - k; }, rawK);
    tr(20.2, 21.2, k => { stage.fanSpeed = k; }, rawK);
    tr(15.7, 19.2, k => {
      duck('v5room', 1 - 0.7 * Math.sin(Math.PI * k));
      stage.duskFill.intensity = 0.15 - 0.12 * Math.sin(Math.PI * k);
    }, rawK);
    /* the camera: on the window until the paper is in the air behind him,
       then it turns to catch it as it comes past the shoulder and follows
       it out — yaw and pitch aimed at the note every frame, blended in
       from the window heading over the first second so the turn reads as
       a head turn, not a cut. Then a step toward the window after it.   */
    const aimAt = (cam, n) => ({
      yaw: faceFrom(cam.x, cam.z, n.x, n.z),
      pitch: Math.atan2(n.y - cam.y, Math.hypot(n.x - cam.x, n.z - cam.z)) });
    camTo(18.8, 21.8, CAM_C, CAM_D, smoothK);
    tr(16.6, 21.8, (k, t) => {
      const kc = Math.max(0, Math.min(1, (t - 18.8) / 3.0)), ec = kc * kc * (3 - 2 * kc);
      const cam = { x: CAM_C.x + (CAM_D.x - CAM_C.x) * ec, y: EYE, z: CAM_C.z + (CAM_D.z - CAM_C.z) * ec };
      const a = aimAt(cam, flyAt(t));
      const kb = Math.max(0, Math.min(1, (t - 16.6) / 1.0)), eb = kb * kb * (3 - 2 * kb);
      yaw.rotation.y = mixAngle(TO_WIN, a.yaw, eb);
      pitch.rotation.x = -0.02 + (a.pitch - -0.02) * eb;
    }, rawK);
    // the kicked horizon lands as the paper passes his shoulder
    tr(17.5, 18.8, k => { camera.rotation.z = 0.035 * (1 - k); }, rawK);
    step(18.9, () => { camera.rotation.z = 0; });

    // 21.8-23.6 it is gone; he is left looking at the window it went out of
    yawTo(21.8, 23.4, faceFrom(CAM_D.x, CAM_D.z, -0.90, -7.5), TO_WIN, smoothK);
    pitchTo(21.8, 23.4, Math.atan2(2.1 - EYE, Math.hypot(-0.90 - CAM_D.x, -7.5 - CAM_D.z)), 0.02, smoothK);
    tr(23.4, 23.7, () => {}, rawK);
    fade(23.7, 26.7, 0, 1);
    step(26.6, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------- D · LEARN AND MOVE FORWARD
     The burning. He takes the note to the home altar, strikes a match,
     and returns what was kept — one bell, the note curling to nothing,
     and the room lifting as if the flat had been holding its breath for
     five chapters. Ma says thank you. The episode ends here.            */
  function scLearn(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;
    /* (v35.0) on a phone he watches from a step further back, turned between the two of them: from here he stood 39 degrees off the note and a phone sees 18 to a
       side, so he spoke and took it outside the picture of an empty table. The same at the altar: she gave her thanks as an arm at the edge. */
    const N = narrowOf(api);
    const WATCH = { x: 0.18 + 0.27 * N, y: EYE, z: 0.5 + 1.05 * N };      // (v35.0) straight before him, as it was: he stands 17 cm further from the table now
    const Y_TBL = faceFrom(WATCH.x, WATCH.z, 0.98, -0.27) + 0.195 * N + 0.075 * (1 - N);      // (v35.0) a hand's breadth to his side on a wide page: his arm was cut by the edge
    const ALTCAM = { x: -1.45 + 0.55 * N, y: EYE, z: -0.55 + 0.60 * N };
    const Y_ALT = faceFrom(ALTCAM.x, ALTCAM.z, -2.85, -2.15) + 0.078 * N;

    const turnTo = mkTurn(api);
    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    camTo(0, 2.4 + 1.1 * N, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, WATCH, smoothK);      // (a phone's place is a step further off: at the same walk)
    yawTo(0, 2.4, s.yawRot, Y_TBL, smoothK);
    pitchTo(0, 2.4, s.pitchX, -0.18, smoothK);

    /* 2-5.3 he takes the note from where he stands. There is no walk here
       and there must not be: the dining set is ringed by its own four
       chairs, and every lane to the old note spot went through one of them
       or through the tabletop. The note lies at his end (NOTE_HOME), 0.68 m
       away — a lean, which is what taking something off a table is.
       v5.07 (Chad): the note is GONE from the table at the bottom of the
       lean and is never seen again — not in his hand, not at the altar.
       "Just show the hell note disappearing from the table when the medium
       approaches the table ... there is no need to show the hell note
       being burnt at the altar because it looks very fake." */
    step(2.0, () => {
      stage.tangki.rotation.y = faceFrom(0.18, -0.55, 0.98, -0.27) + Math.PI;
    });
    tr(2.0, 4.6, k => { stage.tangBow = 0.20 * Math.sin(Math.PI * k); }, rawK);
    sfx(4.8, 'notepull', 0.5);
    step(5.2, () => {
      stage.tangBow = 0;
      stage.note.visible = false;                 // taken; the table is bare
    });
    sfx(5.8, 't5learnD1');                        // 2.59 s: "We return what was kept."

    /* 8.5-13 to the altar, round the near side of the table - the straight
       line runs THROUGH the tabletop. Ma steps up to the edge of the rite,
       frame-left of the altar camera, where her thank-you can land on
       someone the player can see.                                       */
    const Y_D1 = faceFrom(0.18, -0.55, 0.2, 0.15) + Math.PI;
    const Y_D2 = faceFrom(0.2, 0.15, -2.35, -1.75) + Math.PI;
    step(8.5, () => { stage.tangki.rotation.y = Y_D1; stage.tangPlay('walk', 0.3); });
    tr(8.5, 10.6, k => {
      stage.tangki.position.set(0.18 + (0.2 - 0.18) * k, 0, -0.55 + (0.15 - -0.55) * k);
    }, smoothK);
    /* the corner at the table's near end is 115 degrees — a turnaround by
       any honest measure, so the catwalk take carries it, quickened under
       the eased start of the second leg (3.2 m in 2.4 s) */
    turnTo(10.6, Y_D1, Y_D2, 1.6, 'walk', 1.1);
    tr(10.6, 13.0, k => {
      stage.tangki.position.set(0.2 + (-2.35 - 0.2) * k, 0, 0.15 + (-1.75 - 0.15) * k);
    }, smoothK);
    step(13.0, () => {
      stage.tangki.rotation.y = faceFrom(-2.35, -1.75, -2.85, -2.15) + Math.PI;
      stage.tangPlay('idle');
    });
    step(9.0, () => { stage.maPlay('walkstart'); });
    tr(9.0, 13.0, k => {
      stage.ma.position.set(-2.45 + (-2.5 - -2.45) * k, 0, -0.85 + (-1.15 - -0.85) * k);
    }, smoothK);
    step(13.0, () => {
      stage.ma.rotation.y = faceFrom(-2.5, -1.15, -2.85, -2.15) + Math.PI;
      stage.maPlay('idle');                      // she settles to watch the rite
    });
    // and she says her thank-you on the talking take, not standing frozen
    step(24.8, () => { stage.maPlay('talk'); });
    step(27.6, () => { stage.maPlay('idle'); });
    /* (v35.0) HE STEPS BACK TO LET THE OLD MAN BY, AND GOES AFTER HIM. The lens went straight to the altar while the medium came round the table's end, both of them over the
       same metre of floor: at 10 s it stood inside his head, an empty collar at the edge of the picture. He is whole in it now the whole way. */
    const BACK = { x: -0.3 + 0.2 * N, y: EYE, z: 1.35 + 0.05 * N }, Y_BACK = -0.07 - 0.14 * N;
    camTo(8.5, 10.2, WATCH, BACK, smoothK); camTo(10.2, 14.1, BACK, ALTCAM, smoothK);
    yawTo(8.5, 10.2, Y_TBL, Y_BACK, smoothK); yawTo(10.2, 14.1, Y_BACK, Y_ALT, smoothK);
    pitchTo(8.5, 14.1, -0.18, 0.05, smoothK);

    /* 13.6-27 THE RITE AT THE ALTAR — v5.07, to Chad's spec. He reaches
       up to the altar with the torch take (Unarmed Grab Torch From Wall,
       4.58 s, played once and HELD on its last frame: the hand up, holding
       the flame), the match strikes into the reach, the fire takes with a
       12-second crackle (`noteburn` is exactly that sound), and the altar
       light lives with it. No paper is shown burning: "it looks very
       fake". The bell, the room lifting, and Ma's thank-you are as before. */
    step(13.6, () => { stage.tangPlay('torch', 1, 0.25, true); });
    sfx(13.8, 'matchstrike', 0.85);
    tr(14.0, 15.0, k => { stage.altLight.intensity = 0.9 + 3.6 * k; }, rawK);
    sfx(15.2, 'noteburn', 0.85);                  // 12.04 s of fire, the whole hold
    pitchTo(15.0, 16.5, 0.05, 0.12, smoothK);     // the eye rises with the flame
    tr(15.2, 24.0, (k, t2) => {
      stage.altLight.intensity = 4.5 * (0.85 + Math.sin(t2 * 9.5) * 0.15) * (1 - 0.35 * k);
    }, rawK);
    // the hand comes down once the fire has taken
    step(21.5, () => { stage.tangPlay('idle', 1, 0.6); });
    sfx(17.5, 'bellring', 0.7);
    /* the flat exhales: the room's fill light lifts through the burn */
    tr(16.0, 24.0, k => { stage.duskFill.intensity = 0.15 + 0.55 * k; }, smoothK);
    // the blaze settles to an ember once the paper is gone
    tr(24.0, 26.5, k => { stage.altLight.intensity = 2.9 + (1.1 - 2.9) * k; }, smoothK);
    pitchTo(26.0, 29.0, 0.12, 0.05, smoothK);

    /* 25-41 the three goodbyes, in turn, with real air between them. He
       turns from the altar to the boy for the lesson, and the camera leans
       slowly in for the length of it - twenty static seconds was a wall. */
    sfx(25.0, 'v5ma2');                           // 2.12 s
    // he turns from the altar to the boy — the whole way round, on the take
    turnTo(27.5, faceFrom(-2.35, -1.75, -2.85, -2.15) + Math.PI,
           faceFrom(-2.35, -1.75, ALTCAM.x, ALTCAM.z) + Math.PI, 1, 'idle');
    if (N) {      // (v35.0: a phone's lens stood further back for the two of them: it comes in to him as he turns round to speak, and from there goes on as it always did)
      const IN = { x: ALTCAM.x + (-1.45 - ALTCAM.x) * N, y: EYE, z: ALTCAM.z + (-0.55 - ALTCAM.z) * N }, Y_HIM = faceFrom(-1.53, -0.64, -2.35, -1.75) + 0.024;
      camTo(28.0, 31.6, ALTCAM, IN, smoothK); yawTo(28.0, 31.6, Y_ALT, Y_ALT + (Y_HIM - Y_ALT) * N, smoothK);
      camTo(31.6, 44.5, IN, { x: -1.62, y: EYE - 0.02, z: -0.74 }, smoothK);
    } else camTo(28.0, 44.5, ALTCAM, { x: -1.62, y: EYE - 0.02, z: -0.74 }, smoothK);
    sfx(28.2, 't5learnD2');                       // 5.56 s
    sfx(35.0, 'v5learnD');                        // 5.15 s
    sfx(41.0, 'chime', 0.5);

    tr(41.5, 44.5, () => {}, rawK);
    fade(44.5, 47.5, 0, 1);
    step(47.4, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

