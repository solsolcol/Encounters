  /* ------------------------------------------------------------ THE FILM
     Fifty seconds. The same room, four nights, four angles — from his
     pillow along the bed row to the block door, from the floor across the
     room, from the ceiling's corner down over the sleepers, and the clock
     itself — every one at three in the morning, with the water starting on
     the hour. v10.1: shot in THE BUNK (chapter 1's room, rebuilt in the
     pocket) with the seven men asleep in it. Then black, his line, and the
     cookhouse in daylight with the section already at the table. It begins
     on BLACK and lifts on its own fade (cinetest's contract). v14.9: HE is in
     every night of it, asleep in bed one; not one shot moved for him. */
  const pk = (stage, x, y, z) => ({ x: stage.PK.x + x, y, z: stage.PK.z + z });
  function shots(stage, faceFrom) {
    const DOOR = pk(stage, stage.DOOR_WC.x, 1.0, stage.R.z);
    const CLOCK = pk(stage, stage.DOOR_WC.x, 2.55, stage.R.z);
    const PILLOW = pk(stage, stage.HIS.x - 0.62, stage.BED.low + 0.36, stage.HIS.z);
    const ROOM = pk(stage, 2.0, 0.9, 0.6);            // where the pillow shot opens: down the room, past the table, to the far row
    const FLOOR = pk(stage, 1.9, 0.34, -0.9);
    const HIGH = pk(stage, 4.0, 2.65, 3.2);
    const ATCLOCK = pk(stage, stage.DOOR_WC.x, 2.5, stage.R.z - 0.8);
    const BEDAT = pk(stage, stage.HIS.x, 0, stage.HIS.z);
    return { DOOR, CLOCK, PILLOW, FLOOR, HIGH, ATCLOCK, BEDAT,
      Y_PIL: faceFrom(PILLOW.x, PILLOW.z, DOOR.x, DOOR.z), Y_ROOM: faceFrom(PILLOW.x, PILLOW.z, ROOM.x, ROOM.z), Y_FLOOR: faceFrom(FLOOR.x, FLOOR.z, DOOR.x, DOOR.z),
      Y_HIGH: faceFrom(HIGH.x, HIGH.z, BEDAT.x, BEDAT.z), Y_HIGH2: faceFrom(HIGH.x, HIGH.z, DOOR.x, DOOR.z),
      Y_CLOCK: faceFrom(ATCLOCK.x, ATCLOCK.z, CLOCK.x, CLOCK.z) };
  }
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, armR, kit } = api;
    const T = shots(stage, faceFrom);
    const SPAWN = { x: DATA.spawn.x, y: 1.62, z: DATA.spawn.z };
    const Y_HALL = DATA.spawn.rot;

    step(0, () => {
      armR.visible = false;
      if (kit) kit.daylight(NIGHT, 0);
      stage.setNight(true);
      stage.showHim(true);                       // v14.9: him, asleep in bed one, every night of the film
      stage.doorPivot.rotation.y = stage.DOOR_AJAR;
      stage.clock.set('03:00');
    });
    fade(0.0, 0.3, 1, 1);
    /* NIGHT ONE (0.3–10.2) — from his pillow, along the beds, the men
       asleep, to the block door. The water starts at five. */
    fade(0.3, 2.6, 1, 0);
    /* v10.4, Chad: "there needs to be some narration at the start" — his
       words, in two takes so the second can be TIMED: `n2pro2`'s "3am" ends
       3.64 s into the take (measured, the pause before "Surely"), so cued at
       27.56 it lands on the frame the clock turns and the water starts (31.2). */
    sfx(3.0, 'n2pro1');                          // "Night after night, this kept happening." 2.43 s -> 5.4
    camTo(0, 10.2, T.PILLOW, T.PILLOW, rawK);
    yawTo(0, 10.2, T.Y_ROOM, T.Y_PIL + 0.10, smoothK);   // the room first, the door last: the +z wall is a metre from his pillow
    pitchTo(0, 10.2, 0.02, 0.05, smoothK);
    step(5.0, () => stage.setShower(true, 0.55));
    sfx(5.0, 'drip', 0.5);
    sfx(6.6, 'bunkcreak', 0.35);
    fade(9.3, 10.2, 0, 1);
    /* NIGHT TWO (10.2–19.0) — from the floor across the room: the light
       under the door, the water already running, a man coughing in the dark. */
    step(10.2, () => { stage.setShower(true, 0.7); stage.blockLight.intensity = 2.4; });
    camTo(10.2, 19.0, T.FLOOR, { x: T.FLOOR.x - 0.25, y: T.FLOOR.y, z: T.FLOOR.z + 0.1 }, smoothK);
    yawTo(10.2, 19.0, T.Y_FLOOR, T.Y_FLOOR, rawK);
    pitchTo(10.2, 19.0, 0.10, 0.06, smoothK);
    fade(10.2, 11.4, 1, 0);
    sfx(14.5, 'drip', 0.45);
    fade(18.0, 19.0, 0, 1);
    /* NIGHT THREE (19.0–27.6) — from the ceiling's corner, down over the
       sleepers to the door, which opens a hand's width by itself. */
    step(19.0, () => { stage.setShower(true, 0.5); stage.blockLight.intensity = 1.6; stage.doorPivot.rotation.y = stage.DOOR_AJAR; });
    camTo(19.0, 27.6, T.HIGH, T.HIGH, rawK);
    yawTo(19.0, 27.6, T.Y_HIGH, T.Y_HIGH2, smoothK);
    pitchTo(19.0, 27.6, -0.62, -0.30, smoothK);
    fade(19.0, 20.2, 1, 0);
    sfx(22.6, 'dooropen2', 0.32);
    tr(22.6, 25.0, k => { stage.doorPivot.rotation.y = stage.DOOR_AJAR + (stage.DOOR_OPEN - stage.DOOR_AJAR) * 0.55 * k; }, smoothK);
    sfx(24.4, 'dread', 0.5);
    fade(26.6, 27.6, 0, 1);
    /* NIGHT FOUR (27.6–35.0) — the clock over the block door, full frame.
       02:59; the minute hand moves; the water starts on the hour. */
    step(27.6, () => { stage.setShower(false); stage.doorPivot.rotation.y = stage.DOOR_AJAR; stage.blockLight.intensity = 1.2; stage.clock.set('02:59'); });
    camTo(27.6, 35.0, T.ATCLOCK, { x: T.ATCLOCK.x, y: T.ATCLOCK.y, z: T.ATCLOCK.z + 0.12 }, smoothK);
    yawTo(27.6, 35.0, T.Y_CLOCK, T.Y_CLOCK, rawK);
    pitchTo(27.6, 35.0, 0.03, 0.03, rawK);
    fade(27.6, 28.8, 1, 0);
    sfx(27.56, 'n2pro2');                        // "I noticed it only starts when the clock hits 3am... Surely, this is not just my imagination..." 7.71 s -> 35.3; "3am" at 31.2
    step(31.2, () => { stage.clock.set('03:00'); stage.setShower(true, 0.8); });
    sfx(31.2, 'boom', 0.28);
    sfx(31.4, 'dread', 0.7);
    fade(34.0, 35.0, 0, 1);
    /* 35–43 black: the water fades, his line. */
    tr(35.0, 37.5, k => { stage.setShower(true, 0.8 * (1 - k)); }, rawK);
    sfx(38.4, 'n2pro');                          // 6.72 s → 45.1 (v10.8: +2.2 s of black first — Chad: "the voicelines are too close to each other")
    /* 45.4 THE COOKHOUSE, in daylight, the section already at the table (v10.8: every time here is +2.2) */
    step(45.4, () => {
      stage.setNight(false);
      if (kit) kit.daylight(null, 0);
    });
    camTo(45.4, 51.6, SPAWN, { x: SPAWN.x + 0.9, y: 1.62, z: SPAWN.z }, smoothK);
    yawTo(45.4, 51.6, Y_HALL + 0.18, Y_HALL - 0.06, smoothK);
    pitchTo(45.4, 51.6, -0.02, -0.02, rawK);
    fade(45.4, 47.6, 1, 0);
    fade(50.8, 52.4, 0, 1);
    step(52.6, () => { armR.visible = true; });
    c.endFade = 1;
    c.keepFade = true;
  }

