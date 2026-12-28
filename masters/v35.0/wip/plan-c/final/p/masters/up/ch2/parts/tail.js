  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch2 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      const st = build(ctx);
      REST_STREET = st.street.intensity;
      return st;
    },
    intro,
    scenes: [scLook, scCall, scLeave, scStill]
  });
})();
