  const SECS = {
    /* q */
      'q1pro1': 7.45, 'q1pro2': 6.01, 'q1pro3': 6.01, 'q1pro4': 4.01, 'q1pro5': 3.29, 'q1water': 0.89,
      'q1pg1': 2.81, 'q1nobody': 2.81, 'q1tree': 2.97, 'q1wai': 1.21, 'q1shop': 5.45, 'q1short': 2.01,
      'q1smoke': 7.13, 'q1cloth': 2.89, 'q1shadow': 3.77, 'q1her': 5.61, 'q1A1': 1.83, 'q1A2': 0.65, 'q1A3': 0.81,
      'q1A4': 5.61, 'q1B1': 3.29, 'q1B2': 0.93, 'q1B3': 2.73, 'q1B4': 6.21, 'q1C0': 6.25, 'q1C1': 1.77,
      'q1C2': 1.29, 'q1C3': 5.13, 'q1D1': 5.45, 'q1D2': 4.17, 'q1D3': 2.97, 'q1D4': 3.21, 'q1D5': 3.29,
      'q1K1': 6.25, 'q1K2': 1.61, 'q1K3': 2.09, 'q1A': 4.63, 'q1B': 4.33, 'q1C': 3.13, 'q1D': 3.45,
    /* pg */
      'pg1car': 5.29, 'pg1here': 2.4, 'pg1come': 2.62, 'pg1me': 6.87, 'pg1go': 2.46, 'pg1tree': 3.01,
      'pg1shop': 1.85, 'pg1th1': 2.97, 'pg1good': 5.77, 'pg1read': 7.81, 'pg1items': 3.2, 'pg1nk': 3.13,
      'pg1tk': 5.26, 'pg1py': 4.89, 'pg1offer': 4.17, 'pg1eyes': 3.72, 'pg1power': 3.67, 'pg1Ank': 7.08,
      'pg1Atk': 7.69, 'pg1Apy': 8.65, 'pg1A1': 3.61, 'pg1A2': 0.94, 'pg1B1': 3.73, 'pg1B2': 4.3, 'pg1B3': 6.84,
      'pg1B4': 1.65, 'pg1B5': 4.21, 'pg1B6': 2.99, 'pg1B7': 4.01, 'pg1C1': 3.35, 'pg1C2': 2.49, 'pg1D1': 3.87,
      'pg1D2': 3, 'pg1D3': 4.37,
    /* pn */
      'pn1ready': 4.25, 'pn1water': 6.41, 'pn1tray': 0.83, 'pn1guava': 6.49, 'pn1bye': 4.78, 'pn1C1': 6.03,
    /* fm */
      'fm1hello': 4.21, 'fm1shop': 1.25, 'fm1good': 4.49, 'fm1hm': 1.21, 'fm1read': 14.81, 'fm1items': 2.25,
      'fm1anu': 1, 'fm1eyes': 3.33, 'fm1chant': 23.03, 'fm1chant2': 13.82, 'fm1chant2D': 6.31, 'fm1blessA': 2.33,
      'fm1Abye': 1.85, 'fm1B1': 3.77, 'fm1B2': 1.69, 'fm1B3': 2.57, 'fm1C1': 2.09, 'fm1C2': 2.73, 'fm1D1': 2.73,
    /* tx */
      'tx1where': 1.17,
  };
  /* SECS END */

  /* v24.24 · THE MASTER'S WORDS, IN ENGLISH WHILE HE SPEAKS THAI (Chad, 1 Nov 2026: "i want subtitles for everything that
     the black ajahn says, subtitles in english while he speaks thai" — "Except for his creepy chanting, that part will
     not have any subtitles"). Every line he speaks, on the engine's captions (kit.captions: the foot of the screen, wall
     time from the call), put up on the moment his voice starts — in play by the line queue's start (a muted game's
     too, on the line's own length), in an ending on the same scene time as its cue. Each stays 0.4 s past his last
     word, a short line at least 1.6 s, so it can be read; the next words replace it. The reading goes up in five,
     timed on its take's own pauses (measured: 2.96, 5.30-5.77, 8.30-8.80 and 11.07-11.68 of its 14.80 s). One table,
     read by play and by the four endings alike; the chant is not in it. */
  const SUBS = {
    'fm1hello': 'subHello', 'fm1shop': 'subShop', 'fm1good': 'subGood', 'fm1hm': 'subHm', 'fm1items': 'subItems',
    'fm1anu': 'subAnu', 'fm1eyes': 'subEyes', 'fm1blessA': 'subBlessA', 'fm1Abye': 'subAbye', 'fm1B1': 'subB1',
    'fm1B2': 'subB2', 'fm1B3': 'subB3', 'fm1C1': 'subC1', 'fm1C2': 'subC2', 'fm1D1': 'subD1',
    'fm1read': [['subRead1', 0, 2.98], ['subRead2', 2.98, 5.6], ['subRead3', 5.6, 8.6], ['subRead4', 8.6, 11.4],
                ['subRead5', 11.4, 15.21]]
  };
  function subsFor(name) {
    const s = SUBS[name];
    if (!s) return null;
    /* (v24.24, L4-2: and long enough to be READ, at 15 characters a second — five lines ran at 18–20, the ceiling) */
    const list = typeof s === 'string' ? [[s, 0, Math.max((SECS[name] || 2.5) + 0.4, 1.6, (DATA.words[s] || '').length / 15)]] : s;
    return list.map(([w, at, end]) => ({ at, end, text: DATA.words[w] }));
  }
  function subtitle(kit, name) {
    const list = subsFor(name);
    if (list && kit && kit.captions) kit.captions(list);
  }
  /* an ending's sfx, the same in every way, and when the cue is one of his lines its words go up on the same scene time
     (so the voice and its subtitle can never drift apart, and the cues stay literal calls the warm scan reads) */
  function subbedSfx(api) {
    return (t, name, vol) => {
      api.sfx(t, name, vol);
      if (SUBS[name]) api.step(t, () => subtitle(api.kit, name));
    };
  }

