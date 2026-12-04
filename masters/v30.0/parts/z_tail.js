  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v30.0/parts/z_tail.js:
     FILMS', M7; begun by WORDS as the skeleton's stubs, TODO-FILM): the opening, the call and the teaching; their pictures
     are the stage's (c_yfilm.js, reached as api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a
     measured take moves everything after it (v5.15). TODAY each line is SHOWN as a caption on its provisional length (no
     take has landed: y_endings.js capLine); FILMS cues each take by its literal name once it lands, every cue a literal call
     of the film language's sound verb (v10.2), none past the film's last track (v12.3). */

  /* THE OPENING · "After Closing" (the plan's 5, beat 1; about 80 s when built): his voice over black; the café's last
     lights from outside; inside, Darren across the table, his three lines, the turn; his line as it happens */
  const OP52 = (() => {
    const T = tl(0.8, [['zv52o1', 0.8], ['@in'], [0.8], ['dr52o1', 0.6], ['dr52o2', 0.9], ['dr52o3', 1.6], ['@turn'], [2.0], ['zv52o2', 1.0], ['@black']]);
    T.end = T.black + 1.2;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = OP52, F = stage.films.films.open;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(T.zv52o1 + SECS.zv52o1 + 0.2, T.in + 0.6, 1, 0);                  // (black, his voice, then the picture)
    for (const key of SAID.open) step(T[key], () => capLine(api, key));
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* THE CALL (beat 4; about 2 min when built): from the tug of war's end, into the teaching */
  const CL52 = (() => {
    const T = tl(0.6, [['zv52c1', 0.8], ['zv52c2', 0.6], ['@thai'], [0.6], ['ph52c1', 1.2], ['@murmur'], [3.0], ['zv52c3', 2.0], ['ph52c2', 0.8]]);
    return T;
  })();
  function filmCall(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = CL52, F = stage.films.films.call;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, 0.6, 1, 0);
    for (const key of SAID.call) step(T[key], () => capLine(api, key));
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keep.view = true;
  }

  /* THE TEACHING (beat 5; about 60 s when built): Pho still on the call, before Darren is up; into sit with him */
  const TC52 = (() => {
    const T = tl(0.3, [['zv52t1', 0.6], ['ph52t1', 0.9], ['ph52t2', 0.8], ['ph52t3', 0.8], ['ph52t4', 1.0], ['@black']]);
    T.end = T.black + 1.0;
    return T;
  })();
  function filmTeach(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = TC52, F = stage.films.films.teach;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const key of SAID.teach) step(T[key], () => capLine(api, key));
    fade(T.black, T.end - 0.15, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c2 = Object.assign(DATA, {
    build,
    intro,
    films: { call: filmCall, teach: filmTeach },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
