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
     Keys in a lock at dusk. The door opens on a dark flat, the lights come
     on, and the room is fine — which is the point. The film's one job is to
     make "home, lit, ordinary" feel like held breath.                     */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot, armR } = api;

    const OUTSIDE = { x: stage.DOORM.x + 0.55, y: EYE, z: stage.R.zNear + 1.15 };
    const INDOOR = { x: stage.DOORM.x + 0.35, y: EYE, z: stage.R.zNear - 0.75 };
    const BYTABLE = { x: 0.15, y: EYE, z: 0.75 };

    step(0, () => {
      armR.visible = false;
      ghostOpacity(0);
      stage.ceilLight.intensity = 0;        // the flat is dark; he is not home yet
      stage.lampLight.intensity = 0;
      stage.doorMain.rotation.y = 0;
      duck('v4room', 0.4); duck('clock', 0); duck('fan', 0);
    });

    // the door from outside, the room and window from inside — every yaw
    // below is faceFrom'd at a named thing (the v4.6 law: derived, never
    // guessed; the first draft faced the parapet and filmed the sky)
    const DOORAT = { x: stage.DOORM.x, z: stage.R.zNear };
    const Y_OUT = faceFrom(OUTSIDE.x, OUTSIDE.z, DOORAT.x, DOORAT.z);
    const Y_ROOM = faceFrom(INDOOR.x, INDOOR.z, 0.6, 0.2);       // the room's middle
    const Y_TABLE = faceFrom(BYTABLE.x, BYTABLE.z, stage.TABLE.x, stage.TABLE.z);
    const Y_WIN = faceFrom(BYTABLE.x, BYTABLE.z, stage.WIN.x, -stage.R.z);

    // 0–4.5 black. Keys, and the day's last light when it lifts.
    sfx(0.5, 'doorkeys', 0.85);
    sfx(1.2, 'v4wake1');
    camTo(0, 0.1, OUTSIDE, OUTSIDE);
    yawTo(0, 0.1, Y_OUT, Y_OUT);
    pitchTo(0, 0.1, 0.02, 0.02);
    fade(4.2, 6.4, 1, 0);

    // 6–9.5 the common corridor at dusk: the door, the last light behind him
    camTo(6.0, 9.0, OUTSIDE, { x: OUTSIDE.x, y: EYE, z: OUTSIDE.z - 0.35 }, smoothK);
    sfx(7.8, 'doorcreak', 0.7);
    tr(7.8, 9.6, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * k; }, smoothK);

    // 9.5–13 through the door into the dark flat
    camTo(9.4, 12.4, { x: OUTSIDE.x, y: EYE, z: OUTSIDE.z - 0.35 }, INDOOR, smoothK);
    yawTo(9.4, 12.4, Y_OUT, Y_ROOM, smoothK);
    sfx(11.6, 'doorcreak', 0.4);
    tr(11.6, 13.0, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * (1 - k); }, smoothK);

    // 13–16 the switch. The room arrives all at once, warm.
    sfx(13.3, 'switch4', 0.9);
    tr(13.3, 14.1, k => {
      stage.ceilLight.intensity = 3.2 * k;
      stage.lampLight.intensity = 1.7 * k;
    }, rawK);
    step(13.4, () => { duck('v4room', 1); duck('clock', 1); duck('fan', 1); });
    sfx(14.6, 'v4wake2');

    // 16–23 a slow look across his own living room, ending on the table
    yawTo(16.0, 22.6, Y_ROOM, Y_TABLE, smoothK);
    camTo(16.0, 22.6, INDOOR, BYTABLE, smoothK);
    pitchTo(16.0, 22.6, 0.02, -0.02, smoothK);

    // 23–29 the window: the block opposite, its windows coming on
    yawTo(23.0, 26.0, Y_TABLE, Y_WIN, smoothK);
    tr(23.5, 28.0, k => { stage.lateMat.opacity = k; }, smoothK);
    sfx(24.0, 'v4wake3');
    tr(26.0, 29.4, () => {}, rawK);               // the held beat

    // 29.5–32 down, and out
    fade(29.6, 32.0, 0, 1);
    step(32.0, () => { armR.visible = true; });

    c.endFade = 1;
    c.keepFade = true;
  }

