  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v31.0/parts/z_tail.js:
     the plan's 5 and 10): the opening, the door and the lift; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Until a take lands each line is SHOWN as a caption (y_endings.js capAt); once voiced, its literal cue (v10.2) */

  /* THE OPENING · "Two Stars" (the plan's 5, beat 1): his voice over black; the street at night, the hotel, the spirit
     house; through the glass, the lobby; the lift; his room; the window and the far chedi; play in his room */
  const OP53 = (() => {
    const T = tl(0.9, [['zv53o1', 0.6], ['@street'], [3.2], ['@spirit'], [0.6], ['zv53o2', 0.8], ['@glass'], [3.6], ['@lift'], [3.4],
                       ['@room'], [1.6], ['zv53o3', 0.8], ['@window'], [3.4], ['@black']]);
    T.end = T.black + 1.3;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = OP53, F = stage.films.films.open(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(T.street, T.street + 1.2, 1, 0);                                   // (black, his voice, then the picture)
    for (const n of ['zv53o1', 'zv53o2', 'zv53o3']) capAt(api, T[n], n);
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* THE DOOR (the plan's 5, beat 5): from play, unskippable the first time (c_play.js openDoor508: kit.film's noSkip); the
     key, the door, the force, his line, the chant through him, the first blow, his line, Desmond; play takes it facing the
     door (BACK AWAY) */
  const DR53 = (() => {
    const T = tl(0.3, [['@open'], [1.8], ['@force'], [1.2], ['zv53d1', 0.6], ['@chant'], [2.6], ['@blow'], [0.6], ['zv53d2', 0.4], ['ds53d1', 0.4],
                       ['@gather'], [1.8], ['@stop']]);
    T.end = T.stop + 0.2;
    return T;
  })();
  function filmDoor(c, s, api) {
    const { tr, step, rawK, stage } = api, T = DR53, F = stage.films.films.door(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of ['zv53d1', 'zv53d2', 'ds53d1']) capAt(api, T[n], n);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* THE LIFT (the plan's 5, beat 7): the doors close, the roar cut dead; his line; Desmond's question, his answer; the numbers
     down; the lobby; the decision opens from the lift (c_play.js liftBegin) */
  const LF53 = (() => {
    const T = tl(0.8, [['zv53l1', 0.8], ['ds53l1', 0.5], ['zv53l2', 0.6], ['@down'], [3.2], ['@lobby'], [2.2], ['@stop']]);
    T.end = T.stop + 0.2;
    return T;
  })();
  function filmLift(c, s, api) {
    const { tr, step, rawK, stage } = api, T = LF53, F = stage.films.films.lift(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of ['zv53l1', 'ds53l1', 'zv53l2']) capAt(api, T[n], n);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c3 = Object.assign(DATA, {
    build,
    intro,
    films: { door: filmDoor, lift: filmLift },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
