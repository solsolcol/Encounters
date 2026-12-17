  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v33.0/parts/z_tail.js:
     the plan's 8 and 13): the arrival, the knock and the mirror; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Until a take lands each line is SHOWN as a caption (y_endings.js capAt); once voiced, its literal cue (v10.2).
     THE M1 SKELETON: the lines and their order; the music, the sounds and the direction are M7's and M8's */

  /* F0 · ARRIVAL (the plan's 8): the taxi's talk, the porch, the desk, the lift, the corridor and its carpet, their two
     doors; his door opening; play begins in his room, on its light */
  const OP55 = (() => {
    const T = tl(1.2, [['zv55o1', 0.8], ['ch55o1', 0.4], ['zv55o2', 0.3], ['ch55o2', 0.8], ['dr55o1', 0.8], ['@desk'], [0.6], ['ck55o1', 0.4], ['ch55o3', 0.3],
                       ['zv55o3', 0.3], ['ch55o4', 0.4], ['ck55o2', 0.8], ['@lift'], [3.0], ['@hall'], [1.2], ['ch55o5', 1.0], ['@doors'], [0.6], ['ch55o6', 0.3],
                       ['zv55o4', 1.0], ['@mine'], [0.6], ['zv55o5', 1.0], ['@stop']]);
    T.end = T.stop + 0.6;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = OP55, F = stage.films.films.open(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0.4, 2.2, 1, 0);                                               // (black, the city under it, then the picture)
    for (const n of SAID.open) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
//@@CUE open
    }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F1 · THE KNOCK (the plan's 8): from play, as he answers his door: her two questions (and first, if he called out to
     the wall, "It was right behind my bed!"), his answer, "Then who's knocking?", a blow through her open door, and he
     follows her into her room. (M5: the night's second CHOOSE here, the truth or the pipes, and her answer to it) */
  function knockClock(L) {
    const list = (L.has('H') ? [['ch55k0', 0.4]] : []).concat([['@her'], [0.2], ['ch55k1', 0.5], ['zv55k1', 0.4], ['ch55k2', 0.6], ['@turn'], [1.4],
                  ['@follow'], [0.6], ['zv55k4', 1.0], ['@stop']]);
    const T = tl(0.6, list); T.end = T.stop + 0.4; return T;
  }
  function filmKnock(c, s, api) {
    const { tr, step, rawK, stage } = api, T = knockClock(ledgerOf(api)), F = stage.films.films.knock(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.knock) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE knock
    }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F2 · THE MIRROR (the plan's 8): from play, not skippable the first time (c_play.js mirrorSoon: kit.film's noSkip): one
     side of her mirror shaking, neither of them near it; her hand on his sleeve; the familiar feeling; her face; the
     question opens (c_play.js askBegin). (M6: QUICK, "Catch her", as her heel catches her suitcase) */
  const MR55 = (() => {
    const T = tl(0.6, [['@b1'], [1.3], ['@b2'], [1.1], ['@b3'], [0.4], ['ch55m1', 0.6], ['zv55m1', 0.6], ['@rhythm'], [0.6], ['@close'], [0.4],
                       ['zv55m2', 0.8], ['@face'], [0.4], ['ch55m4', 1.2], ['@stop']]);
    T.end = T.stop + 0.3;
    return T;
  })();
  function filmMirror(c, s, api) {
    const { tr, step, rawK, stage } = api, T = MR55, F = stage.films.films.mirror(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.mirror) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE mirror
    }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c5 = Object.assign(DATA, {
    build,
    intro,
    films: { knock: filmKnock, mirror: filmMirror },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
