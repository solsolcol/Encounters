  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E2C1.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. EYES FRONT: the sea moves the lens, the parade square does not let it move at all; at night nobody gives an order and it is his own, loose, breathing. Ending D is his black. */
  const LIFE = {
    intro: { hand: 0.5, breath: 0.5, soft: 1, look: 'film', at: [[20.8, { hand: 0.15, breath: 0, walk: 1 }], [28.2, { hand: 0, breath: 0, soft: 0 }], [37.0, { hand: 0.15, breath: 0, walk: 1 }], [71.4, { hand: 0, breath: 0.8 }]] },
    endA: { hand: 0.9, breath: 0.8, walk: 1, soft: 1, look: { name: 'night', k: 0.4 }, at: [[18.4, { hand: 1.7 }], [20.9, { hand: 0.5 }]] },
    endB: { hand: 0.15, breath: 0.8, soft: 1, look: { name: 'night', k: 0.4 } },
    endC: { hand: 0.3, breath: 0.6, soft: 1, focus: true, place: 6, look: { name: 'night', k: 0.4 } },
    endD: 0
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e2c1 = Object.assign(DATA, {
    build,
    intro,
    filmLife: LIFE,
    scenes: [scOpen, scListen, scWhisper, scBlanket]
  });
})();
