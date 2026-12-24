  function introFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api;
    const F = stage.filmO, T = F.T;
    c.keepFade = true;
    c.endFade = 1;                                       // the card fades in over the black the film ends on (CP11: it fell to 0 and showed the shop first)
    fade(0, 0, 1, 1);
    tr(0, T.end, (k, t) => F.frame(t, api), rawK);
    // O1 · his desk at night
    sfx(0.2, 'f4office', 0.5);
    sfx(0.3, 'f4siren', 0.32);                           // a siren passing far off, through the glass, as the picture comes up
    sfx(0.5, 'f4keys', 0.42);                            // the search typed in the dark
    sfx(0.6, 'f4music', 0.5);                            // its score, under all of it (thinning to nothing as he goes in, 44.6-50.6)
    fade(0.6, 2.2, 1, 0);
    sfx(1.0, 'z4pro1', 1);                               // "After that night at the medium... I couldn't leave it alone..."  → 8.97
    sfx(2.57, 'f4scroll', 0.5);                          // the wheel's three turns down the results (2.6, 4.9, 6.4)
    sfx(8.2, 'f4click', 0.5);                            // the fifth result: "What is a Yin amulet?"
    fade(11.0, 11.85, 0, 1);
    sfxFade(11.0, 11.85, 'f4office');
    sfxFade(11.0, 11.85, 'f4siren');
    // O2 · Golden Mile, shop to shop (the shop's own air from World H's beds)
    fade(11.95, 12.6, 1, 0);
    sfx(12.4, 'z4pro2', 1);                              // "I went from shop to shop. Amulets, masters... anyone who might know something."  → 19.48
    sfx(15.55, 'f4shopbell', 0.5);                       // in through the shop's door
    sfx(20.05, 'f4tray', 0.5);                           // the tray slid across the glass (20.2-21.4): its clicks, the clack as it stops
    fade(23.2, 23.9, 0, 1);
    // O3 · the old mall, the top floor (World Y's beds: the empty floor, the drone, her song far off)
    sfx(24.0, 'f4escal', 0.45);                          // the escalator under him, out of the black
    fade(24.1, 25.2, 1, 0);
    sfxFade(31.4, 33.2, 'f4escal');                      // off the step at the top (31.2), walking away from it
    sfx(25.0, 'z4pro3', 1);                              // "One afternoon, on the top floor of an old mall, I found a shop I had never noticed before."  → 30.72
    sfx(34.5, 'y4tube', 0.45);                           // the one tube stuttering, ahead of him
    sfx(36.6, 'y4tube', 0.35);
    sfx(39.0, 'z4pro4', 1);                              // "Nobody else was up there... just an old song, coming from that shop."  → 44.41
    // O4 · her door: the beads, the bell, the song close now
    sfx(T.beads, 'y4beads', 0.6);
    sfx(T.bell, 'y4bell', 0.45);
    fade(50.6, 52.0, 0, 1);
    // its frames hide the hands; play shows them, and nothing in the engine gives them back after an opening film
    // (CP11: the Yin shop was played with no hand, the locket and the cold on his arm unseen, until the merit film)
    step(T.end, () => { F.end(); api.handsRoot.visible = true; api.armR.visible = true; });
  }

