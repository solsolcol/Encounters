  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E2C2.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. THE OPENING IS HIS and stays as it is, to the last frame. In the hall a quiet hand; at three in the morning only his breath. */
  const LIFE = {
    intro: 0,
    endA: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film' },
    endB: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', blows: [[6.62, 0.6]], at: [[9.7, { hand: 0.6, focus: null, place: 0 }]] },      // the turn to the table: every head of it to be read
    endC: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[9.6, { hand: 0, breath: 0.6, float: 0, focus: null, place: 0, look: { name: 'night', k: 0.4 } }]] },
    endD: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film' }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e2c2 = Object.assign(DATA, {
    build,
    intro,
    filmLife: LIFE,
    scenes: [scTell, scSure, scNever, scAsk]
  });
})();
