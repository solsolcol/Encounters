  /* ------------------------------------------------------------ THE FILM
     THREE shots, all in the range itself — there is no pocket, because the
     range at night IS the set and a film that shows it is the safety brief
     the chapter needs the player to have heard.

     v13.0, Chad's items 8, 11 and 12, which between them reshaped it:
       8 · "the intro cutscene should start from the live range area panning,
           and not the truck. Because on phone, the viewport doesnt see much
           of anything at the start." The tonner shot is GONE. It opened on a
           strip of dark ground framed by a tail-gate, which on a portrait
           phone's centre crop is a black rectangle with a lamp in the corner.
           The film opens on a PAN across the whole range instead — the line,
           the men on it, the berm, the dark beyond — so the first thing a
           phone sees is a moving picture of the place.
       11 · "when the scene lights up, please show the flare going up, with
           sound effects." It is fired on screen now: `flarelaunch`, the
           spark climbing on the chapter's own `flarePlace` arc with the lens
           following it up, and only at the apex the pop and the sky.
       12 · "should just end at the pan to lane 6 after tower says 'shooters
           watch your front, ready'. No need to have another view of the live
           rounds after." The fourth shot, back at the ammo table, is GONE,
           and the film ends on the pan that settles down his own lane.
     43.4 s -> 35.2 s.

     THE FLARE IS DRIVEN BY THE FILM. `updateNotes` returns early when the
     state is not `play`, so `flareFrame` does not run under a cutscene: a
     film that lights one has to burn it itself (`stage.setFlare`,
     `stage.flarePlace`) and hand the sky back with `kit.daylight(null, …)`
     BEFORE its own last frame — the old film handed it back at 36.4 s of a
     43.4 s timeline, and a shorter film would simply have left play under a
     flare sky. */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, armR, kit } = api;
    const HIS = stage.HIS, AMMO = stage.AMMO, TOWER = stage.TOWER;
    const RISE = stage.FLARE_RISE;
    const APEX = 24.2 + RISE;                    // 25.75 — the burst

    step(0, () => {
      armR.visible = false;
      stage.cycEnd(); stage.setFlare(0); stage.setMover(false); stage.trailClear();
      stage.filmKit.visible = true;
      /* v14.3: DOWN, all of them. `T.set(down)` folds a board when true and
         stands it when false, so `set(false)` here stood the near bank up on
         the film's FIRST FRAME and left it there — through the opening pan,
         which rests at pitch -0.05 looking straight out at 62 m, and through
         the whole ammo shot. The boards are not dark while they wait:
         `matFig` carries emissive 0x6e7256 at 0.48 precisely so an olive
         board reads at a hundred metres with no light on it. So the one beat
         the entire flare sequence exists for — boards standing at a hundred
         metres where a second ago there was nothing — revealed three boards
         the player had been looking at for twenty-four seconds. They stand
         at the BURST now (see APEX). */
      for (const t of stage.statics) t.set(true);
      for (const t of stage.popups) t.set(true);
      stage.mover.set(true);
      if (kit) { kit.daylight(null, 0); if (kit.weaponOut) kit.weaponOut(false); if (kit.torchOn) kit.torchOn(false); }
    });
    fade(0.0, 0.3, 1, 1);

    /* 0.3 THE RANGE, PANNING (0.3–9.9): from behind the firing line and a
       little above it, the lens crossing the lanes, the men already lying on
       them, and the berm — and coming to rest looking out at ground with
       nothing in it. The camera drifts forward and left under the pan so the
       shot is never a still. */
    camTo(0.3, 9.9, { x: HIS.x + 5.0, y: 3.30, z: 9.8 }, { x: HIS.x + 1.2, y: 3.05, z: 8.4 }, smoothK);
    yawTo(0.3, 9.9, faceFrom(HIS.x + 5.0, 9.8, TOWER.x, TOWER.z),
                    faceFrom(HIS.x + 1.2, 8.4, HIS.x - 11.0, -26.0), smoothK);
    pitchTo(0.3, 9.9, -0.16, -0.05, smoothK);
    fade(0.4, 2.4, 1, 0);
    sfx(1.5, 'n4pro1');                    // "Night two. The live range. After last night, I was glad to have something to point at." (5.72 s)
    fade(9.1, 9.9, 0, 1);

    /* 10.1 THE AMMO POINT (10.1–19.3): the table under its red lamp, a rifle
       and a torch on it, the safety officer beside it. Magazines. (The old
       shot, unchanged, 1.5 s later.) */
    camTo(10.1, 19.3, { x: AMMO.x + 1.5, y: 1.58, z: AMMO.z + 1.9 }, { x: AMMO.x + 0.30, y: 1.30, z: AMMO.z + 1.05 }, smoothK);
    yawTo(10.1, 19.3, faceFrom(AMMO.x + 1.5, AMMO.z + 1.9, AMMO.x, AMMO.z), faceFrom(AMMO.x + 0.30, AMMO.z + 1.05, AMMO.x, AMMO.z), smoothK);
    pitchTo(10.1, 19.3, -0.20, -0.42, smoothK);
    fade(10.1, 11.5, 1, 0);
    sfx(10.8, 'riflereload', 0.7);
    sfx(11.8, 'n4pro2');                   // "Live rounds. Nobody fires until the tower says fire. Simple. Just watch your front." (6.53 s)
    sfx(12.9, 'riflecock', 0.65);
    fade(18.5, 19.3, 0, 1);

    /* 19.5 ON THE LINE, THE FLARE, AND THE PAN TO LANE SIX (19.5–35.2):
       behind his own lane looking out over the berm at ground that has
       nothing in it; the tower's order; THE FLARE FIRED, climbing on the
       same arc play uses, the lens riding up with it on the arc's OWN ease
       (a rocket decelerates, so a smoothstep would lag it at the start and
       overshoot at the end); the pop, the whole arc white, the near bank
       standing at a hundred metres where a second ago there was nothing —
       and then down and across the lit range, settling on lane six. */
    camTo(19.5, 35.2, { x: HIS.x - 1.1, y: 1.62, z: 5.0 }, { x: HIS.x, y: 1.62, z: 1.2 }, smoothK);
    /* the settle is NEGATIVE, which turns the lens toward the launch: forward
       is (−sin yaw, −cos yaw), so a positive yaw looks LEFT of downrange and
       a negative one right, where the flare is fired from. Measured on the
       shipped build with +0.16 the spark projected to ndc.x 1.44 at the frame
       it left the tube — 44 % past the right edge of a portrait phone, i.e.
       exactly the bug being fixed, in its third form. */
    yawTo(19.5, 24.1, faceFrom(HIS.x - 1.1, 5.0, TOWER.x, TOWER.z), -0.16, smoothK);
    pitchTo(19.5, 23.9, -0.02, -0.02, smoothK);
    fade(19.5, 20.7, 1, 0);
    sfx(20.2, 'rangepa', 0.5);
    sfx(20.8, 't4ready');                  // "Shooters. Watch your front. READY." (2.59 s)

    /* THE LAUNCH. `flarePlace(k)` is the chapter's own arc, so what the film
       shows and what play shows are the same climb. */
    /* v13.2: the climb reddens the sky as it goes, exactly as play does —
       `flareUp` raises FLARE_CLIMB there, and a film burns its own flare
       (the v12.1 law), so it raises the same sky here. The tween is the
       climb's own length, so it lands with the rocket. */
    step(24.2, () => {
      stage.trailClear(); stage.flareClimb(0);
      if (kit) kit.daylight(stage.FLARE_CLIMB, RISE);
    });
    sfx(24.2, 'flarelaunch', 0.85);
    tr(24.2, APEX, (k) => stage.flareClimb(k), rawK);
    yawTo(24.1, APEX, -0.16, -0.10, smoothK);
    pitchTo(24.2, APEX, -0.02, 0.52, k => 1 - (1 - k) * (1 - k));   // the arc's own ease

    /* THE BURST, and the burn: up over 1.2 s, held, and falling over its
       last fifth, exactly as flareFrame burns one in play. */
    step(APEX, () => {
      if (kit) kit.daylight(stage.FLARE, 1.2);
      for (const t of stage.statics) t.set(false);   // v14.3: and the reveal is a reveal
    });
    sfx(APEX, 'flarepop', 0.95);
    tr(APEX, 35.2, (k, t) => {
      const e = t - APEX;
      const amp = Math.min(1, 0.5 + e / 0.25) * (k > 0.82 ? Math.max(0, 1 - (k - 0.82) / 0.18) : 1);
      stage.setFlare(260 * amp);
    }, rawK);
    pitchTo(APEX + 0.15, 29.1, 0.52, -0.05, smoothK);   // down the lit arc onto the range
    yawTo(APEX + 0.25, 29.4, -0.10, 0.22, smoothK);     // across the lit boards, left
    /* THE PAN TO LANE SIX — where the film ends (item 12) */
    yawTo(29.4, 33.6, 0.22, 0, smoothK);
    pitchTo(29.4, 33.6, -0.05, -0.02, smoothK);
    step(33.4, () => { if (kit) kit.daylight(null, 2.0); });
    fade(33.8, 34.8, 0, 1);
    /* v13.0 (item 17): and it puts the arc back EMPTY. The film raises the
       statics for its flare reveal, and nothing after it lowered them — so
       play began with three boards standing at a hundred metres before a
       single order had been given, which is exactly the "already standing"
       Chad reported. `beginLine` lowers them too, for a resume that never
       plays the film. */
    step(35.0, () => {
      armR.visible = true; stage.setFlare(0); stage.trailClear();
      for (const t of stage.statics) t.set(true);
      for (const t of stage.popups) t.set(true);
      stage.mover.set(true);
    });
    c.endFade = 1;
    c.keepFade = true;
  }

