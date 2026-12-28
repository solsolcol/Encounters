  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS, AND THE ROOM THAT HAS NONE (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E4C1.md 2): the engine's hundred-and-eleventh seam
     (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. IN THE MASTER'S ROOM THE LENS IS PERFECTLY STILL, and the storm is watched as he built it: there the stillness is the fear. On the road and in the yard the hand comes back, warm and easy, and one notices one has been holding one's breath.
     Ending C alone has a frightened hand, from the moment he is certain. In the taxi home, at "sorry, uncle. Give me a second.", the sharpness goes for the first time, and does not come back: the next chapter's fog begins here. NO COLOUR ANYWHERE ('plain') */
  const LIFE41 = (() => {
    const O = OPEN, A = END.A, B = END.B, C = END.C, Q = END.D, road = { hand: 1, place: 6, float: 1 }, yard = { hand: 0.5, place: 4, float: 0.6 }, none = { hand: 0, place: 0, float: 0, breath: 0 };
    const end = (T, at) => ({ hand: 0, look: 'plain', focus: [[0, null], [T.coda + 6.1, { on: 0.55, k: 0.9, blur: 1.9 }]], at: [[0, none]].concat(at, [[T.coda, { hand: 0.3, place: 0, float: 0 }]]) });
    return {
      intro: { hand: 0.4, at: [[O.o5, road], [O.stop, yard]] },
      endA: end(A, [[A.out, yard], [A.cab, road]]),
      endB: end(B, [[B.door, yard], [B.cab, road]]),
      endC: end(C, [[C.said, { hand: 1.6, place: 5, float: 1 }], [C.car, { hand: 1.2, place: 6, float: 1 }], [C.road, road]]),
      endD: end(Q, [[Q.out, yard], [Q.shelter, { hand: 0.4, place: 3, float: 0.5 }]])
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c1 = Object.assign(DATA, {
    build,
    scenes: [scStill, scQuestion, scCertain, scEnough],
    intro: introFilm,
    films: { storm: stormFilm },                 // (v24.12: the storm, watched — kit.film from play)
    filmLife: LIFE41
  });
})();
