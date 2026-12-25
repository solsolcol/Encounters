  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH2.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. SMALLNESS: he lies still, and only his breath is in it; his mother near and whole when she comes; a hand only on the way out. */
  const LIFE = {
    intro: { breath: 0.35, soft: 1, look: { name: 'night', k: 0.4 }, focus: [[0, null], [11.6, { on: [1.05, 1.0, 2.2], k: 0.9, blur: 2.6 }], [25.6, { on: [-1.8, 0.45, -0.5], k: 0.9, blur: 2.6 }]] },
    endA: { hand: 0.3, breath: 0.6, walk: 1, soft: 1, look: { name: 'night', k: 0.4 } },
    endB: { hand: 0.3, breath: 0.4, soft: 1, focus: [[0, null], [8.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: { name: 'night', k: 0.4 } },
    endC: { hand: 0.7, walk: 1, soft: 1, look: { name: 'night', k: 0.4 } },
    endD: { breath: 0.35, soft: 1, look: { name: 'night', k: 0.4 } }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch2 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      const st = build(ctx);
      REST_STREET = st.street.intensity;
      return st;
    },
    intro,
    filmLife: LIFE,
    scenes: [scLook, scCall, scLeave, scStill]
  });
})();
