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

  /* THE CALL (the plan's 5, beat 4): from the tug of war's end, into the teaching. Its pictures c_yfilm.js picCall */
  const CL52 = (() => {
    const T = tl(0.6, [[0.9], ['zv52c1', 0.7], ['zv52c2', 0.3], [2.4], ['@thai'], [0.7], ['ph52c1', 0.6], ['@turn'], [1.6], ['@murmur'], [3.2],
                       ['zv52c3', 2.6], ['@lift'], [3.4], ['ph52c2', 1.2]]);
    return T;
  })();
  function filmCall(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = CL52, F = stage.films.films.call;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, 0.7, 1, 0);
    /* the café spent and quiet: the fridge, his breath, the music of the call under it until the murmur */
    sfx(0.0, 'u52fridge', 0.45);
    sfx(0.2, 'u52pant', 0.85);
    sfx(0.6, 'u52m4call', 0.55);
    sfx(T.zv52c1, 'zv52c1', 1);                                                // "Forty-five minutes later it was still there, and I was completely spent. ..."
    sfx(T.zv52c1 + 1.0, 'u52clock', 0.6);                                     // (the clock over the bench: its tick)
    sfx(T.zv52c2, 'zv52c2', 1);                                                // "In the end I had no choice but to video call Pho in Thailand."
    sfx(T.zv52c2 + 1.9, 'u52vcall', 0.7);                                     // the call ringing out
    sfx(T.zv52c2 + 3.1, 'u52vcall', 0.7);
    sfx(T.zv52c2 + 4.3, 'u52vcall', 0.7);
    sfx(T.zv52c2 + 5.5, 'u52vcall', 0.7);
    /* THAILAND: Pho answers, his room at night */
    sfx(T.thai, 'u52vjoin', 0.8);
    sfx(T.thai, 'u52bthai', 0.55);
    sfx(T.thai + 0.9, 'u52gecko', 0.5);
    sfx(T.ph52c1, 'ph52c1', 1);                                                // "Turn the phone. Let me see him."
    /* his murmur through the phone: the gold */
    sfxFade(T.murmur - 0.4, T.murmur + 2.0, 'u52m4call');
    sfx(T.murmur - 0.3, 'u52vison', 0.7);
    sfx(T.murmur, 'u52thep', 1);
    sfx(T.murmur + 0.2, 'u52m5lift', 0.5);
    sfx(T.murmur + 1.0, 'u52zmurmur', 0.32);
    sfx(T.murmur + 1.0, 'u52pee', 0.35);
    sfxFade(T.murmur + 3.0, T.murmur + 8.0, 'u52pee');
    sfx(T.zv52c3, 'zv52c3', 1);                                                // "It was the same language I'd murmured myself, the night my Lersi came in."
    sfxFade(T.lift - 1.0, T.lift + 2.0, 'u52zmurmur');
    /* his eyes come back */
    sfx(T.lift + 0.1, 'u52breath', 0.8);
    sfx(T.lift + 0.8, 'u52visoff', 0.6);
    sfx(T.ph52c2, 'ph52c2tel', 1);                                             // "Okay. It's gone. I told it, when I come back, I will settle with it. ..." (through the phone)
    sfxFade(T.end - 1.0, T.end, 'u52m5lift');
    sfxFade(T.end - 1.0, T.end, 'u52bthai');
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keep.view = true;
  }

  /* THE TEACHING (the plan's 5, beat 5): Pho still on the call, before Darren is up; into sit with him. Its pictures picTeach */
  const TC52 = (() => {
    const T = tl(0.4, [['zv52t1', 0.6], ['ph52t1', 0.9], ['ph52t2', 0.8], ['ph52t3', 0.8], ['ph52t4', 1.0], ['@black']]);
    T.end = T.black + 1.0;
    return T;
  })();
  function filmTeach(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = TC52, F = stage.films.films.teach;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    sfx(0.0, 'u52fridge', 0.4);
    sfx(0.0, 'u52bthai', 0.45);
    sfx(T.zv52t1, 'zv52t1', 1);                                                // "What was that? What did you say to it?"
    sfx(T.ph52t1, 'ph52t1', 1);                                                // "That one I used is Thep. ..."
    sfx(T.ph52t1 + 6.0, 'u52gecko', 0.4);
    sfx(T.ph52t2, 'ph52t2', 1);                                                // "You heard it, right? ..."
    sfx(T.ph52t2 + 4.0, 'u52breath', 0.5);
    sfx(T.ph52t3, 'ph52t3', 1);                                                // "Next time, don't keep fighting it by yourself. ..."
    sfx(T.ph52t4, 'ph52t4tel', 1);                                             // "Stay with him tonight." (through the phone)
    sfx(T.ph52t4 + SECS.ph52t4 + 0.2, 'u52vjoin', 0.6);                       // (the call ends)
    fade(T.black, T.end - 0.15, 0, 1);
    sfxFade(T.black, T.end - 0.15, 'u52fridge');
    sfxFade(T.black, T.end - 0.15, 'u52bthai');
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
