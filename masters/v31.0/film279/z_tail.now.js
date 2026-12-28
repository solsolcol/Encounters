  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v31.0/parts/z_tail.js:
     the plan's 5 and 10): the opening, the door and the lift; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Every line a literal cue the warm scan can read (v10.2), none past its film's last track (v12.3) */

  /* THE OPENING · "Two Stars" (the plan's 5, beat 1): his voice over black; the street at night, the hotel, the spirit
     house; through the glass, the lobby; the lift; his room; the window and the far chedi; play in his room */
  const OP53 = (() => {
    /* (R10, 10 Dec 2026: the street from the first frame, its black lifting in 1.2 s under his first line: v7.7, no long
       black, where it had been 4.9 s of it; the lift's shot 6 s, the number climbing, then its doors opening slowly on the
       third floor's corridor as its lights stutter on) */
    const T = tl(0, [['@street'], [0.9], ['zv53o1', 0.6], [2.2], ['@spirit'], [0.6], ['zv53o2', 0.8], ['@glass'], [3.6], ['@lift'], [6.0],
                     ['@room'], [1.6], ['zv53o3', 0.8], ['@window'], [3.4], ['@black']]);
    T.end = T.black + 1.3;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = OP53, F = stage.films.films.open(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(T.street, T.street + 1.2, 1, 0);                                   // (R10: the street lifting out of black under his first line)
    /* M1 from the black's first second, under his first line (v21.13: music under every film; e5c2's R61) */
    sfx(0.3, 'u53m1open', 1);                                                // M1 Two Stars: an ordinary night far from home (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfx(T.zv53o1, 'zv53o1', 1);                                              // "By then I had been cultivating for ten years."
    /* THE STREET AT NIGHT: the town's own sounds, then the lobby through the glass, the lift, his room */
    sfx(T.street, 'u53bstreet', 0.4);                                        // the town at night: gecko, insects, a far karaoke
    sfx(T.street + 1.2, 'u53moto', 0.45);                                    // a motorbike passing
    sfx(T.spirit + 0.4, 'u53gecko', 0.45);                                   // the gecko by the spirit house
    sfx(T.spirit + 2.6, 'u53dog', 0.3);                                      // a dog far off
    sfx(T.glass - 0.3, 'u53blobby', 0.35);                                   // the lobby through the glass
    sfxFade(T.glass, T.glass + 1.6, 'u53bstreet');
    sfx(T.lift - 0.1, 'u53blift', 0.35);                                     // the car going up, the numbers climbing
    sfxFade(T.lift, T.lift + 1.2, 'u53blobby');
    sfx(T.lift + 0.9, 'u53click', 1);                                        // the number clicking over to 2
    sfx(T.lift + 1.8, 'u53click', 1);                                        // and to 3
    sfx(T.lift + 2.25, 'u53click', 0.7);                                     // (v35.0) and by itself the lamp of the fifth: somebody up there calls the lift (z_shots.js)
    sfx(T.lift + 2.8, 'u53ding', 1);                                         // the third floor
    sfx(T.lift + 3.0, 'u53lopen', 0.75);                                     // (R10) the doors sliding open, slowly
    sfx(T.lift + 3.35, 'u53tube', 0.5);                                      // (R10) the corridor's tubes stuttering on, far to near
    sfx(T.lift + 4.15, 'u53tube', 0.42);
    sfx(T.room - 0.5, 'u53latch', 1);                                        // his room's door
    sfxFade(T.lift + 2.6, T.lift + 3.4, 'u53blift');
    sfx(T.room, 'u53broom', 0.45);                                           // the window unit's rattle
    sfx(T.window + 0.8, 'u53gecko', 0.6);                                    // the gecko outside his window
    sfxFade(T.black, T.end - 0.1, 'u53broom');
    sfxFade(T.black - 1.0, T.end - 0.1, 'u53m1open');                         // (the music fades with the picture: v14.1)
    sfx(T.zv53o2, 'zv53o2', 1);                                              // "We had organised a temple trip with devotees. ..."
    sfx(T.zv53o3, 'zv53o3', 1);                                              // "Everyone got their rooms and settled in."
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* THE DOOR (the plan's 5, beat 5): from play, unskippable the first time (c_play.js openDoor508: kit.film's noSkip); the
     key, the door, the force, his line, the chant through him, the first blow, his line, Desmond; play takes it facing the
     door (BACK AWAY) */
  const DR53 = (() => {
    /* (R20: the key a card: the door opens at 2.55 s, after the card is held to the reader (c_yfilm.js CARD53: the tap at
       0.9, the beep and the lamp at 1.05, the bolt at 2.07) and the lever's turn) */
    /* (R24: his sight forced open for a moment as it comes out at him, T.visOn to T.visOff; it hits him at T.hit; his first
       line on seeing it, "For the first time, I'm not able to make out fully what it is.", once the shove has settled) */
    /* (R41: his grunt as it hits him, T.hit, before his line: the line 0.25 s later than it was, clear of the grunt) */
    const T = tl(2.55, [['@open'], [1.8], ['@force'], [1.95], ['zv53e1', 0.5], ['zv53d1', 0.6], ['@chant'], [2.6], ['@blow'], [0.6], ['zv53d2', 0.4], ['ds53d1', 0.4],
                       ['@gather'], [1.8], ['@stop']]);
    T.end = T.stop + 0.2;
    T.visOn = T.force - 0.18; T.hit = T.force + 0.42; T.visOff = T.force + 0.95;
    return T;
  })();
  function filmDoor(c, s, api) {
    const { tr, step, sfx, sfxFade, rawK, stage } = api, T = DR53, F = stage.films.films.door(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    /* (R26: the film's own music (M11): its first 4.2 s taken off at encode (picks.json), so its swell lands as the force
       comes out (T.force), faded out under the gathering as play's beds take over) */
    sfx(0.55, 'u53mdoor', 1);                                                // (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfxFade(T.gather, T.end, 'u53mdoor');
    sfx(0.85, 'u53card', 0.6);                                               // (R20) the card on the reader: tap, beep, the lock's motor, the bolt
    sfx(T.open - 0.2, 'u53latch', 0.55);                                     // the lever, the door swinging in
    sfx(T.visOn, 'u53vison', 0.75);                                         // (R24) his sight forced open as it comes
    sfx(T.force - 0.15, 'u53rush', 0.85);                                    // THE FORCE: it comes out of the room at him
    sfx(T.visOn + 0.05, 'u53wail', 0.9);                                    // (R24) its own voice: a woman's wail, rushing at him
    sfx(T.force, 'u53roar', 0.7);
    sfx(T.hit, 'u53hit', 0.95);                                              // (R24) it hits him: the shove
    sfx(T.hit + 0.02, 'zv53g3', 1);                                          // (R41) "Agh!": his grunt as it lands
    sfx(T.visOff - 0.25, 'u53visoff', 0.6);                                  // (R24) and his sight closes again
    /* (R24) what the hit costs: Sanity (never under 25 from it, as in play), and the phone buzzed */
    step(T.hit, () => { const K = api.kit; if (!K) return;
      const san = K.stat ? K.stat('sanity') : NaN;
      if (K.award && Number.isFinite(san) && san > 25) K.award('sanity', -Math.min(6, san - 25));
      if (K.buzz) K.buzz([90, 40, 140]); });
    sfx(T.force + 11.4, 'u53roar', 0.7);                                     // (a second pass: the roar holds to the end)
    sfx(T.force + 0.4, 'u53heart', 0.6);
    /* (R26: a sting as he first sees it, under his line) */
    sfx(T.zv53e1 - 0.35, 'u53ssee', 0.7);
    sfx(T.zv53e1, 'zv53e1', 1);                                              // (R24) "For the first time, I'm not able to make out fully what it is."
    sfx(T.zv53d1, 'zv53d1', 1);                                              // "It did not welcome me. It was chasing me away."
    sfx(T.chant, 'u53chant', 0.6);                                           // the chant through him (R24: a soft whispered murmur; wordless, never captioned)
    sfx(T.blow, 'u53blow', 0.9);                                             // he blows
    sfx(T.blow + 0.2, 'u53push', 0.75);                                      // and it is pushed back
    sfx(T.blow + 0.15, 'u53shriek', 0.8);                                    // (R24) its cry as it is thrown back
    sfxFade(T.gather, T.end, 'u53roar');                                     // (play's own beds take over: c_play.js bedsTick)
    sfxFade(T.gather, T.end, 'u53chant');
    sfx(T.zv53d2, 'zv53d2', 1);                                              // "I was not choosing the words; they simply came out."
    sfx(T.ds53d1, 'ds53d1', 1);                                              // "Brother...!"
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
    const { tr, step, sfx, sfxFade, rawK, stage } = api, T = LF53, F = stage.films.films.lift(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    sfx(0.0, 'u53lshut', 0.65);                                              // the doors close: the roar cut dead
    sfx(0.3, 'u53breath', 0.6);                                              // his breath
    sfx(0.6, 'u53blift', 0.35);                                              // the car going down
    sfx(T.zv53l1, 'zv53l1', 1);                                              // "The moment the doors closed, the pressure was gone."
    sfx(T.ds53l1, 'ds53l1', 1);                                              // "Brother... what was that?"
    sfx(T.zv53l2, 'zv53l2', 1);                                              // "I don't know. But whatever it is, it doesn't want us there."
    sfx(T.down + 0.2, 'u53click', 1);                                        // the numbers counting down
    sfx(T.down + 1.0, 'u53click', 1);
    sfx(T.down + 1.8, 'u53click', 1);
    sfx(T.down + 2.6, 'u53click', 1);
    sfx(T.lobby - 0.3, 'u53ding', 0.5);                                      // the lobby
    sfx(T.lobby, 'u53lopen', 0.5);
    sfxFade(T.lobby, T.lobby + 1.0, 'u53blift');
    /* (R56: from the doors closing, not at the film's end: the ride down had no music; its low note now carries the lift down
       to the lobby, and play's own (his room's music under the question, c_play.js bedsTick) comes in as the film ends) */
    sfx(0.3, 'u53mlift', 1);                                                 // M4: one low note under the ride down and the question (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E5C3.md 2, "Strength of the hand"): the
     engine's hundred-and-eleventh seam (src/films/over.mjs has every word of it). Laid on the lens only while a picture is drawn: every shot, turn, line and second is as it was.
     Small before the hotel, NONE at 508's door (his own staging: R10, R18), the most in the lift, where the fear arrives after the danger; ending A steadier from place to place until the lens nearly rests; ending B warm and near; C and D are his (R45, R46, R53 to R55, R59, R60): a hand only where their lens stands and somebody talks,
     never in the walked corridor, in 508 or in the throw. The town in his window is his (R16, R20, R23): no look on it.
     The focus is on whoever is near; and once on a thing nobody points at: the spirit house with its bulbs, the hotel gone soft behind it. (A pull from there through to the lobby's glass was tried: on a phone's page the glass is not in that picture, and nothing in it was left sharp.) */
  const LIFE53 = (() => {
    /* (28 Dec 2026, Chad's R299: "For the scenes where zavier is thrown back or anyone is thrown back, you should apply motion blur") `blur`: his own eyes thrown, the place streaking as he flies: at the door, and out of 508 in C and in D, from the blow until the wall has him. The corridor's walls are a metre and a half off */
    const thrown = { k: 1.4, far: 1.6 };
    const O = OP53, A = END53.A, C = END53.C, X = END53.D, still = { hand: 0, float: 0, focus: null, place: 0, look: null }, talk = { hand: 0.5, float: 1, focus: true, place: 6 };
    return {
      intro: { shots: SHOTS53.of('open'), hand: 0.6, float: 1, look: { name: 'street', k: 0.4 }, focus: [[0, null], [O.spirit, { on: 'spirit', k: 0.8 }], [O.glass, null]], at: [[15.0, { look: 'film' }], [O.lift + 0.67, { look: 'film', hand: 0.3, float: 0 }], [O.room - 0.53, { look: 'film' }], [O.window - 0.29, { hand: 0.3, look: 'plain' }]] },      // (in the lift's car the lens stands dead before the doors: the lit line between them as they part is the picture)
      door: { blur: [[DR53.hit, DR53.hit + 0.6, thrown]] },
      lift: { hand: 1, float: 1, focus: true, place: 6, look: 'film' },
      endA: { hand: 0.8, float: 1, focus: true, place: 6, look: 'film', at: [[A.r214, { hand: 0.65 }], [A.window, { hand: 0.45, look: 'plain' }], [A.dawn, { hand: 0.4 }], [A.ds53A4, { hand: 0.4, float: 0 }], [A.zv53A6, { hand: 0.3 }]] },      // (while he stands before the lobby's clock the lens does not sway: the clock stood at the picture's edge, and slid out of it and back)
      endB: { hand: 0.6, float: 1, focus: true, place: 6, look: 'film' },
      endC: Object.assign({}, talk, { blur: [[C.hit, C.wall + 0.15, thrown]], at: [[C.up, still], [C.lobby, talk]] }),
      endD: Object.assign({}, talk, { blur: [[X.thrown, X.wall + 0.15, thrown]], at: [[X.up, still], [X.lobby, talk]] })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c3 = Object.assign(DATA, {
    build,
    intro,
    films: { door: filmDoor, lift: filmLift },
    filmLife: LIFE53,
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
