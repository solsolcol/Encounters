  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH4.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. Home at dusk: a tired boy's own hand; almost none while he lies there; in C the worst of it when it answers. */
  const LIFE = {
    intro: { hand: 0.6, breath: 0.5, walk: 1, soft: 1, look: { name: 'room', k: 0.4 }, focus: [[0, { on: 0.9, k: 1, blur: 2.4 }], [13.3, null]] },
    endA: { hand: 0.3, breath: 0.5, float: 1, soft: 1, look: { name: 'room', k: 0.4 } },
    endB: { hand: 0.18, breath: 0.8, soft: 1, look: { name: 'room', k: 0.4 } },
    endC: { hand: 0.6, breath: 0.5, walk: 1, soft: 1, look: { name: 'room', k: 0.4 }, at: [[2.4, { hand: 0.9 }], [13.4, { hand: 1.4 }], [19.6, { hand: 0.9 }], [33.0, { hand: 0.3 }]] },
    endD: { hand: 0.4, breath: 0.4, soft: 1, look: { name: 'room', k: 0.4 }, at: [[44.8, { hand: 0.25 }]] }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch4 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      return build(ctx);
    },
    intro,
    filmLife: LIFE,
    scenes: [scThink, scSleep, scProvoke, scCall]
  });
})();
