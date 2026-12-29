  /* ------------------------------------------------------------ THE FILM
     Sixty seconds, docs/V7.1-E2C1-PLAN.md §9. It begins on BLACK and stays
     there for fourteen seconds of sound — the ferry, the gates, the boots —
     under his first two lines; lifts on the balcony over the square; comes
     in through the opening to the sergeant with the clipboard; tracks down
     the aisle to bed one as he names it; pans onto the toilet door and the
     clock; and at the switch the tubes die, the fans keep turning, and the
     camera settles at his pillow looking up at the bunk above. His fourth
     line, then black, then the card. Every yaw is faceFrom'd at a named
     thing (the v4.6 law). The film's music is `e2march` under the camp and
     the chapter's dread bed from the bunk on (v10.4); the day's beds are
     held down under it and come up with the room. */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, armR, kit } = api;
    const EYE = 1.62;
    const BAL = { x: stage.BALC.line - 0.3, y: EYE, z: 0.4 };            // at the parapet's line
    const OPENING = { x: stage.R.x - 0.6, y: EYE, z: 0.0 };              // just inside the opening
    const AISLE = { x: 2.4, y: EYE, z: 0.4 };                            // where the sergeant is seen from
    const AISLE2 = { x: 0.6, y: EYE, z: 0.9 };
    const BYBED = { x: -2.3, y: 1.22, z: 2.2 };                          // bed one from the aisle, low
    const PILLOW = { x: stage.hisBed.x + 0.1, y: stage.BED.low + 0.34, z: stage.hisBed.z };   // his pillow end, but clear of the bunk's shadow
    const SGT = { x: stage.sergeant.group.position.x, z: stage.sergeant.group.position.z };
    const BEDAT = { x: stage.hisBed.x, z: stage.hisBed.z };
    const DOORAT = { x: stage.DOOR_WC.x, z: stage.R.z };

    const Y_SQUARE = faceFrom(BAL.x, BAL.z, 30, 0);
    const Y_IN = faceFrom(OPENING.x, OPENING.z, 0, 0);
    const Y_SGT = faceFrom(AISLE.x, AISLE.z, SGT.x, SGT.z);
    const Y_SGT2 = faceFrom(AISLE2.x, AISLE2.z, SGT.x, SGT.z);
    /* v7.2: where the camera IS at 27.6 (0.6 of the 24–30 glide, smoothed) —
       the yaw holds on the sergeant from there until his line ends; turning
       toward the bed from 27.0 had him at the phone crop's left edge mid-word */
    const MIDK = 0.648, AISLE_MID = { x: AISLE.x + (AISLE2.x - AISLE.x) * MIDK, z: AISLE.z + (AISLE2.z - AISLE.z) * MIDK };
    const Y_SGT_MID = faceFrom(AISLE_MID.x, AISLE_MID.z, SGT.x, SGT.z);
    const Y_BED = faceFrom(BYBED.x, BYBED.z, BEDAT.x, BEDAT.z);
    const Y_DOOR = faceFrom(BYBED.x, BYBED.z, DOORAT.x, DOORAT.z);
    const Y_UP = faceFrom(PILLOW.x, PILLOW.z, 0, 2.4);                   // toward the room's middle fan

    step(0, () => {
      armR.visible = false;
      stage.doorPivot.rotation.y = stage.DOOR_AJAR;
      stage.setLights(1);
      duck('bunkday', 0); duck('fanloop', 0); duck('clocktick', 0);
      stage.clock.set('21:58');
      /* v7.5: the film OPENS in the morning of the ferry and ENDS on the
         evening play begins in; the chapter's declaration is that evening,
         so the morning is the film's own and is put on here */
      if (kit) kit.daylight(MORNING, 0);
      stage.setWindows(0);
      stage.clockGlow.intensity = 0; stage.balcLight.intensity = 0;
      stage.ferryRoot.visible = true;
    });
    // the film's own music, under everything
    /* v10.4, Chad: "The cutscene can start with an army style music but make
       it softer than the loud eerie music, then when the camera starts at the
       bunk area, it starts quickly transitioning into the loud eerie music."
       `e2march` (40 s, fades itself out) runs under the ferry, the jetty and
       the square; the chapter's own dread bed is held down to a fifth under
       it and comes up to full over the balcony's fade-in at 37.6. `e2film`,
       the old film theme, is retired. */
    sfx(0.0, 'e2march', 0.55);
    sfx(36.0, 'e2filmbunk', 1);              // v10.6: the episode theme's own bunk half (its 36.0 s onward, cut from the same take) — v10.4 retired `e2film` whole and the swell that met the bunk went with it; Chad heard the gap
    step(0, () => { duck('e2dread', 0.2); });

    /* ===================== 0–20.6 INSIDE THE FERRY (v7.9) =================
       Chad, on v7.7: "it should show first person pov within inside the
       ferry itself ... seated inside the ferry at one of the seats, while
       looking at other recruits seating at other seats ... The camera moves
       around to look at other recruits, then looks towards the side windows
       out into the sea in a contemplative way." He has a window seat on the
       starboard side; the cabin's rows run ahead of him. The film's own fade
       lifts at 0.3 (cinetest asks that a film open on black and be SEEN by
       five). His long first line is 17.79 s and runs 1.6 → 19.4. */
    const SEAT = { x: stage.FERRY.x + stage.PLAYER_SEAT.x, y: stage.FERRY.y + 1.30, z: stage.FERRY.z + stage.PLAYER_SEAT.z };
    const Y_FWD = faceFrom(SEAT.x, SEAT.z, SEAT.x, SEAT.z + 30);          // up the aisle, over the seat backs
    const Y_WIN = faceFrom(SEAT.x, SEAT.z, SEAT.x + 30, SEAT.z + 7);      // out of the window, a little forward
    step(0, () => { stage.ferryRoot.visible = true; });
    camTo(0, 9.0, { x: SEAT.x, y: SEAT.y, z: SEAT.z }, { x: SEAT.x - 0.07, y: SEAT.y, z: SEAT.z + 0.12 }, smoothK);
    yawTo(0, 4.6, Y_FWD - 0.44, Y_FWD + 0.34, smoothK);                   // across the aisle, over the others
    pitchTo(0, 4.6, 0.02, -0.03, smoothK);
    yawTo(4.6, 9.0, Y_FWD + 0.34, Y_FWD - 0.12, smoothK);
    fade(0.0, 0.3, 1, 1);                     // the black the film opens on is ITS OWN (a seek back before 0.3 lands on it)
    fade(0.3, 2.0, 1, 0);
    /* and then away from them, out of the window, and held there */
    yawTo(9.0, 13.0, Y_FWD - 0.12, Y_WIN, smoothK);
    pitchTo(9.0, 13.0, -0.03, 0.00, smoothK);
    /* he leans BACK from the glass over the hold, not into it: at 0.27 m
       the aperture subtends 70 deg against the lens's 72 and the shot is
       a full frame of sea with no ferry in it at all. At 0.75 the sill,
       the head panel and a mullion stay in frame and it reads as a boy
       looking out of a window. */
    camTo(9.0, 20.6, { x: SEAT.x - 0.07, y: SEAT.y, z: SEAT.z + 0.12 }, { x: SEAT.x - 0.30, y: SEAT.y + 0.02, z: SEAT.z + 0.20 }, smoothK);
    yawTo(13.0, 20.6, Y_WIN, Y_WIN + 0.07, smoothK);
    pitchTo(13.0, 20.6, 0.00, 0.03, smoothK);
    sfx(0.2, 'seawash', 0.85);
    sfx(1.0, 'ferryhorn', 0.7);
    sfx(1.6, 'n1pro1');                       // 17.79 s → 19.4

    /* 19.6–21.0 a dip to black, and the cabin is struck in the dark */
    fade(19.6, 20.6, 0, 1);
    step(21.0, () => { stage.ferryRoot.visible = false; stage.jettyRoot.visible = true; if (kit) kit.daylight(MORNING_J, 0); });      // (v35.0, R319: the sun is out on the terminal and the square)

    /* ============== 21.0–28.0 WALKING IN UNDER THE SIGN ===================
       Chad: "briefly show the scene of walking into Tekong, with the words
       'Welcome to Pulau Tekong' at the top ... Recruits are all walking in a
       row, in front of the player POV ... enough time to show this walking
       scene, then fade out." Seven seconds, no narration over it. */
    const WALKIN = { x: stage.JETTY.x, y: stage.JETTY.y + 1.62, z: stage.JETTY.z - 3.6 };
    const Y_IN_J = faceFrom(WALKIN.x, WALKIN.z, WALKIN.x, WALKIN.z + 30);
    camTo(21.0, 28.0, WALKIN, { x: WALKIN.x + 0.10, y: WALKIN.y, z: WALKIN.z + 3.4 }, smoothK);
    yawTo(21.0, 28.0, Y_IN_J - 0.05, Y_IN_J + 0.04, smoothK);
    pitchTo(21.0, 24.0, 0.11, -0.02, smoothK);      // the sign overhead, then down to the file ahead
    pitchTo(24.0, 28.0, -0.02, -0.04, smoothK);
    fade(21.0, 22.4, 1, 0);
    sfx(21.2, 'bootsmarch', 0.7);
    sfx(25.4, 'gates', 0.45);

    /* 27.0–28.4 a dip, and the walkway is struck */
    fade(27.0, 28.0, 0, 1);
    step(28.4, () => { stage.jettyRoot.visible = false; stage.paradeRoot.visible = true; if (kit) kit.daylight(MORNING_P, 0); });

    /* ================ 28.4–37.0 THE PARADE SQUARE ========================
       Chad: "the Tekong bunk blocks, panning across the parade square ...
       recruits are all standing still at the parade square. With the encik
       model facing them." His line here is the sorting into companies, so
       the bunk half no longer needs to say Hawk Company at all. */
    const SQV = { x: stage.PARADE.x - 13.0, y: stage.PARADE.y + 1.62, z: stage.PARADE.z - 15.0 };
    const SQV2 = { x: stage.PARADE.x + 7.0, y: stage.PARADE.y + 1.62, z: stage.PARADE.z - 12.0 };
    const Y_SQ1 = faceFrom(SQV.x, SQV.z, stage.PARADE.x - 2.0, stage.PARADE.z + 16.0);
    const Y_SQ2 = faceFrom(SQV2.x, SQV2.z, stage.PARADE.x - 1.0, stage.PARADE.z + 2.0);
    camTo(28.4, 37.0, SQV, SQV2, smoothK);
    yawTo(28.4, 37.0, Y_SQ1, Y_SQ2, smoothK);
    pitchTo(28.4, 32.4, 0.07, 0.00, smoothK);
    pitchTo(32.4, 37.0, 0.00, -0.03, smoothK);
    fade(28.4, 29.8, 1, 0);
    sfx(28.6, 'bootsrun', 0.32);
    sfx(29.8, 'n1pro1b');                     // 5.49 s → 35.3

    /* 36.0–37.6 a dip, the square is struck, and the bunk half begins */
    fade(36.0, 37.0, 0, 1);
    step(37.0, () => { stage.paradeRoot.visible = false; if (kit) kit.daylight(MORNING_S, 0); stage.sunOut(1); });

    /* 37.6–44.6 the balcony: the square, the trees, the far block, flat morning
       light; then in through the opening. The beds come up with the light.
       (v7.7: up from 14.0 — the first glide is two seconds longer and
       nothing after 17.2 moved.) */
    fade(37.6, 40, 1, 0);
    sfx(38.6, 'n1pro2');                      // "Nine of us to a bunk…" — 6.84 s → 45.4 (v7.9: the Hawk Coy half of it is the parade square's line now; v10.3: nine, not twenty)
    tr(37.6, 40, k => { duck('bunkday', 0.55 * k); duck('fanloop', 0.4 * k); duck('e2dread', 0.2 + 0.8 * k); }, rawK);   // v10.4: the eerie music arrives with the bunk
    camTo(37.6, 42.8, BAL, { x: BAL.x - 0.4, y: EYE, z: BAL.z }, smoothK);
    /* (v35.0) out over the square, from the black on: nothing said where this shot looks since the parade was put in before it, so it kept the parade's own look and
       held a bare wall for five seconds, then jumped to the square as it began to turn away from it */
    yawTo(37.0, 37.6, Y_SQUARE, Y_SQUARE); pitchTo(37.0, 37.6, -0.12, -0.12);
    step(42.6, () => { if (kit) kit.daylight(MORNING, 1.6); }); tr(42.6, 44.2, k => stage.sunOut(1 - k), rawK);      // (and in again, as he turns to the bunk)
    camTo(42.8, 46, { x: BAL.x - 0.4, y: EYE, z: BAL.z }, OPENING, smoothK);
    yawTo(42.8, 46, Y_SQUARE, Y_IN, smoothK);
    pitchTo(42.8, 46, -0.12, 0.0, smoothK);

    /* 39.5–50 the bunk: the rows, the fans, the sergeant by the entrance. He
       talks with the hand-on-gun take under his line; the camera tracks
       down the aisle toward bed one as he names it. */
    camTo(46, 48.8, OPENING, AISLE, smoothK);
    yawTo(46, 48.8, Y_IN, Y_SGT, smoothK);
    step(47.6, () => { stage.sergeant.play('Talk_with_Left_Hand_Raised', 1, 0.3); });   // v8.2: his own talking take
    sfx(48, 's1bed');                       // 4.91 s → 27.3
    step(53.2, () => { stage.sergeant.play('Idle_3', 1, 0.4); });
    camTo(49.6, 55.6, AISLE, AISLE2, smoothK);
    yawTo(49.6, 53.2, Y_SGT, Y_SGT_MID, smoothK);
    camTo(55.6, 59.6, AISLE2, BYBED, smoothK);
    yawTo(53.2, 58.6, Y_SGT_MID, Y_BED, smoothK);
    tr(49.6, 59.6, k => { duck('bunkday', 0.55 + 0.25 * k); duck('clocktick', 0.5 * k); }, rawK);

    /* 30–44 bed one: the locker beside it, the toilet door, the clock over
       it. His third line over the pan onto the door. */
    sfx(56.2, 'lockerdoor', 0.7);
    pitchTo(58.6, 61.6, 0.0, -0.30, smoothK);
    yawTo(61.6, 66.1, Y_BED, Y_DOOR, smoothK);
    pitchTo(61.6, 66.1, -0.30, 0.06, smoothK);
    sfx(62.6, 'n1pro3');                      // 6.27 s → 43.3
    pitchTo(66.1, 69.6, 0.06, 0.34, smoothK);  // up to the clock

    /* 44–54 DUSK (v7.5). The day goes out of the windows and the sky over
       four seconds while the tubes stay on — lights out is PLAY's own beat,
       not the film's; putting the switch here was what handed a night to a
       morning. The balcony lamp and the clock's red come on with the dark;
       his fourth line; the camera settles at his pillow, looking up at the
       underside of the bunk above, lit. */
    step(69.8, () => { if (kit) kit.daylight(null, 5); stage.clockGlow.intensity = stage.CLOCK_GLOW; stage.balcLight.intensity = 5; });
    tr(69.8, 73.6, k => { stage.setWindows(k); }, smoothK);
    tr(69.8, 72.6, k => { duck('bunkday', 0.8 * (1 - k)); duck('fanloop', 0.4 + 0.2 * k); }, rawK);
    sfx(71.6, 'n1pro4');                      // "I told myself it didn't matter where you slept... but I was wrong..." — 4.68 s → 76.3 (v10.3)

    /* v10.3 · THE LAST SHOT IS THE DOOR. Chad: "instead of having the camera
       end at the bed, move the camera to show the toilet, but do not go into
       the toilet, just look at it from outside from the bed, like peeking
       into the toilet, and there is the ghost soldier's silhouette just
       barely visible from that small opening."
       The lens comes down onto his pillow (where play's lying eye is) and
       turns to the ajar door. The leaf is hinged on the bed's side and
       swings INTO the block (v9.1), so from the pillow the opening is the
       wedge between the leaf's free edge and the far jamb; the man in the
       shower is put in that wedge for the shot — a film-only spot, his back
       to the door as in play — and fades up to a third under the line's
       tail. The film's last step puts him back where play keeps him. */
    const PEEK = { x: stage.hisBed.x + 0.35, y: stage.BED.low + 0.34, z: stage.hisBed.z + 0.15 };   // his pillow, the head turned to the door's side so the bunk's post clears the opening (photographed)
    const WC_FILM = { x: -0.85, z: 6.15 };
    const Y_PEEK = faceFrom(PEEK.x, PEEK.z, WC_FILM.x, WC_FILM.z);
    step(71.6, () => {
      const g = stage.ghostWC.group;
      g.position.set(WC_FILM.x, 0, WC_FILM.z); g.rotation.y = stage.WC_FACE_TAP;
      stage.ghostAlpha(stage.ghostWC, 0);
    });
    camTo(71.6, 77.6, BYBED, PEEK, smoothK);
    yawTo(71.6, 77.6, Y_DOOR, Y_PEEK, smoothK);
    pitchTo(71.6, 77.6, 0.34, 0.02, smoothK);
    sfx(76.4, 'bunkcreak', 0.6);
    tr(75.6, 79.0, k => { stage.ghostAlpha(stage.ghostWC, 0.55 * k); }, smoothK);   // v10.4: 0.34 -> 0.55 ("not visible enough, slightly more opaque")

    /* 79.6–83.6 down, and out. Whatever the film did to the day is handed back
       on its last frame (a skip runs every step, so this one too). */
    fade(79.6, 83.6, 0, 1);
    tr(79.6, 83.6, k => { duck('fanloop', 0.6 * (1 - k)); duck('clocktick', 0.5 * (1 - k)); }, rawK);
    step(83.6, () => {
      armR.visible = true;
      if (kit) kit.daylight(null, 0);
      stage.sunOut(0);
      stage.clockGlow.intensity = stage.CLOCK_GLOW; stage.balcLight.intensity = 5;
      stage.setLights(1); stage.setWindows(1);
      duck('bunkday', 1); duck('fanloop', 1); duck('clocktick', 1); duck('e2dread', 1);
      const g = stage.ghostWC.group;
      stage.ghostAlpha(stage.ghostWC, 0);
      g.position.set(stage.WC_GHOST.x, 0, stage.WC_GHOST.z); g.rotation.y = stage.WC_FACE_TAP;
    });
    c.endFade = 1;
    c.keepFade = true;
  }

