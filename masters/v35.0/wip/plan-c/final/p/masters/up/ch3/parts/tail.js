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
    scenes: [scWatch, scJoin, scAsk, scGo]
  });
})();
