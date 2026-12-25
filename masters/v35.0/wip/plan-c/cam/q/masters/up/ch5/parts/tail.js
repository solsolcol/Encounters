  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH5.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. The lens sits down at a table: hardly a hand on it there, a person's own when he stands up and walks. */
  const LIFE = {
    intro: { hand: 0.5, breath: 0.4, float: 1, soft: 1, look: 'film', focus: [[0, null], [30.4, { on: [0.98, 0.78, -0.27], k: 0.9 }]] },      // the note on the table sharp, the man who set it down soft behind it
    endA: { hand: 0.25, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film', at: [[16.9, { hand: 0.45, focus: null, place: 0 }], [29.9, { hand: 0.3 }]] },
    endB: { hand: 0.3, float: 1, soft: 1, focus: true, place: 6, look: 'film', at: [[7.0, { hand: 0.8 }], [15.6, { hand: 0.3 }]] },
    endC: { hand: 0.35, breath: 0.4, walk: 1, soft: 1, look: 'film' },
    endD: { hand: 0.18, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film' }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch5 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      return build(ctx);
    },
    intro,
    filmLife: LIFE,
    scenes: [scGuide, scFear, scDismiss, scLearn]
  });
})();
