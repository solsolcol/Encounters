  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E2C4.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. A man breathing behind a rifle; a step off the line, a hand that is not steady; the half turn in C at its worst and then dead still. NO LOOK on it: his night and the flare's red are better as they are. */
  const LIFE = {
    intro: { hand: 0.4, breath: 0.6, soft: 1, focus: [[0, null], [10.0, { on: [-7.6, 0.95, 8.6], k: 0.8 }], [19.4, null]] },      // the live rounds sharp, the line of men behind them soft
    endA: { hand: 0.4, breath: 0.7, soft: 1, at: [[7.5, { hand: 0.9 }], [12.3, { hand: 0.6 }]] },
    endB: { hand: 0.8, breath: 0.8, walk: 1, soft: [[2.6, 99]] },
    endC: { hand: 0.5, breath: 0.6, soft: 1, at: [[10.1, { hand: 1.7 }], [12.4, { hand: 0.12, breath: 0 }]] },
    endD: { hand: 1.1, breath: 0.6, walk: 1, soft: 1, at: [[1.0, { hand: 1.7 }], [8.6, { hand: 0.5 }]] }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e2c4 = Object.assign(DATA, {
    build,
    intro,
    filmLife: LIFE,
    scenes: [scArc, scCloser, scFire, scRun]
  });
})();
