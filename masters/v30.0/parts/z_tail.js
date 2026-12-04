  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v30.0/parts/z_tail.js:
     FILMS', M7; begun by WORDS as the skeleton's stubs, TODO-FILM): the opening, the call and the teaching; their pictures
     are the stage's (c_yfilm.js, reached as api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a
     measured take moves everything after it (v5.15). TODAY each line is SHOWN as a caption on its provisional length (no
     take has landed: y_endings.js capLine); FILMS cues each take by its literal name once it lands, every cue a literal call
     of the film language's sound verb (v10.2), none past the film's last track (v12.3). */

  /* THE OPENING · "After Closing" (the plan's 5, beat 1; the picture c_yfilm.js's picOpen): his voice over black; across
     the road the café's last lights, the CLOSED sign still swinging on the door's glass, a motorbike; the door, Darren
     turning back inside; his eyes from his chair: Darren's three lines; the cup rattling; the taking-over; his own eyes
     and his line; the black. Every line and sound a literal cue of the film language (v10.2), none past its last track */
  const OP52 = (() => {
    const T = tl(0.9, [['zv52o1', 0.5], ['@up'], [1.0], ['@moto'], [3.2], ['@door'], [3.6], ['@in'], [0.8], ['dr52o1', 0.5], ['dr52o2', 1.1],
                       ['dr52o3', 0.5], ['@reach'], [0.4], ['@cup'], [2.6], ['@turn'], [5.2], ['@eyes'], [0.4], ['zv52o2', 1.2], ['@black']]);
    T.end = T.black + 1.3;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = OP52, F = stage.films.films.open;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(T.up, T.up + 1.1, 1, 0);                                              // (black, his voice, then the picture)
    /* THE STREET AT NIGHT, then the café after closing */
    sfx(0.2, 'u52hawker', 0.25);                                              // across the road, the last stalls closing up
    sfx(T.zv52o1, 'zv52o1', 1);                                                // "This was my third year under Grandmaster Pho."
    sfx(T.up - 0.8, 'u52m1open', 0.6);                                         // M1: an ordinary night, warm, sparse
    sfx(T.up + 0.6, 'u52bus', 0.4);                                            // a far bus along the road
    sfx(T.moto, 'u52moto', 0.6);                                               // a motorbike passing
    sfx(T.door + 0.2, 'u52door', 0.35);                                        // the door's latch behind the sign
    sfxFade(T.in - 0.4, T.in + 0.2, 'u52hawker');
    sfx(T.in - 0.3, 'u52bcafe', 0.55);                                         // inside: the café after closing
    sfx(T.in, 'u52fridge', 0.45);                                              // the fridge's hum
    sfx(T.in + 1.2, 'u52espresso', 0.4);                                       // the espresso machine ticking as it cools
    sfx(T.dr52o1, 'dr52o1', 1);                                                // "Thanks for coming, bro. I know it's late."
    sfx(T.dr52o2, 'dr52o2', 1);                                                // "Business okay lah. Slow this week."
    sfx(T.dr52o3, 'dr52o3', 1);                                                // "Can I tell you something a bit weird? ..."
    /* THE TURN: the cup on its saucer, the fridge going out under a low drone, M2 */
    sfxFade(T.cup - 0.6, T.cup + 0.3, 'u52m1open');
    sfx(T.cup + 0.1, 'u52cup', 0.75);                                          // the cup rattling on its saucer
    sfx(T.cup + 0.3, 'u52m2turn', 0.6);                                        // M2: dread
    sfxFade(T.cup + 0.4, T.cup + 1.4, 'u52fridge');                            // (the fridge's hum drops out)
    sfx(T.cup + 0.6, 'u52drone', 0.55);                                        // the low drone under it
    sfx(T.turn + 2.6, 'u52pee', 0.3);                                          // the murmur, faint, as his head goes back
    sfx(T.zv52o2, 'zv52o2', 1);                                                // "While we were still talking, it happened in front of me."
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u52m2turn');                                // (the music goes down with the picture: v15.3)
    sfxFade(T.black, T.end - 0.2, 'u52bcafe');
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
