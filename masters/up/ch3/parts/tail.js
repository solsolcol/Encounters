  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH3.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. Two ways to look: near and held at the altar, and out into the white, where nothing holds it. */
  const LIFE = {
    intro: { hand: 0.5, soft: [[0, 34]], look: 'film', focus: [[0, null], [28.0, { on: [-1.8, 0.6, 1.6], k: 0.85, blur: 2.5 }], [34.6, null]], at: [[34.3, { hand: 0.2 }], [37.4, {}]] },
    endA: { hand: 0.25, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film' },
    endB: { hand: 0.8, walk: 1, soft: [[0, 3.4], [4.6, 99]], focus: true, look: 'film', blur: [[9.0, 10.9, { k: 2, far: 1.8 }]], at: [[9.0, { hand: 1.4 }], [14.4, { hand: 0.7 }]] },      // (blur: Chad's R299: he goes over backwards, and the room runs out from him)
    endC: { hand: 0.45, float: 1, soft: 1, focus: [[0, null], [2.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[25.0, { focus: null, place: 0 }]] },
    endD: { hand: 1.0, soft: 1, look: 'film', at: [[1.4, { hand: 1.4 }], [9.4, { hand: 0.5 }], [17.6, { hand: 0.3 }]] }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch3 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      const st = build(ctx);
      REST_TENT = st.tentLights[0] ? st.tentLights[0].intensity : 9;
      REST_KEY = st.key.intensity;
      REST_BACK = st.chairRot[st.BACK_I];
      return st;
    },
    intro,
    filmLife: LIFE,
    scenes: [scWatch, scJoin, scAsk, scGo]
  });
})();
