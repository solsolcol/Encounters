  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E2C3.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. The truck carries the lens, then his own feet, then a man lying still who hardly breathes. */
  const LIFE = {
    intro: { hand: 1.0, breath: 0.5, soft: [[17.2, 99]], look: { name: 'night', k: 0.4 }, at: [[17.2, { hand: 0.9, walk: 1 }], [34.4, { hand: 0.35 }], [44.2, { hand: 0.22 }]] },
    endA: { hand: 0.6, breath: 0.6, walk: 1, soft: 1, look: { name: 'night', k: 0.4 } },
    endB: { hand: 0.5, breath: 0.7, soft: 1, look: { name: 'night', k: 0.4 } },
    endC: { hand: 0.3, breath: 0.5, soft: 1, focus: [[0, null], [1.2, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: { name: 'night', k: 0.4 }, at: [[14.9, { hand: 0, breath: 0, focus: null, place: 0 }]] },
    endD: { hand: 0.9, breath: 0.8, soft: 1, look: { name: 'night', k: 0.4 } }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e2c3 = Object.assign(DATA, {
    build,
    intro,
    filmLife: LIFE,
    scenes: [scShine, scReach, scAsk, scWho]
  });
})();
