  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E2C5.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. A steady hand on a parade ground, less while the encik talks, none once the lens leaves the boy and rises. */
  const LIFE = {
    intro: { hand: 0.5, breath: 0.4, float: 1, soft: 1, look: 'film', focus: [[0, null], [21.6, { on: [7.0, 1.62, 4.2], k: 0.55 }], [29.2, null]] },      // the camp sharp until he sees who is standing by the stores
    endA: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [9.5, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[44.4, { hand: 0, float: 0, focus: null, place: 0 }]] },
    endB: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [10.5, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[32.5, { hand: 0, float: 0, focus: null, place: 0 }]] },
    endC: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [8.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[12.7, { hand: 0, float: 0, focus: null, place: 0 }]] },
    endD: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [9.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[27.3, { hand: 0, float: 0, focus: null, place: 0 }]] }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e2c5 = Object.assign(DATA, {
    build,
    intro,
    filmLife: LIFE,
    scenes: [scStory, scLetGo, scStress, scWhy]
  });
})();
