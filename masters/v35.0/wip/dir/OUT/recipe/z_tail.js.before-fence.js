  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v32.0/parts/z_tail.js:
     the plan's 8 and 13): the opening, the fence and the turn; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Until a take lands each line is SHOWN as a caption (y_endings.js capAt); once voiced, its literal cue (v10.2).
     THE M1 SKELETON: the lines and their order; the music, the sounds and the direction are M7's and M8's */

  /* F0 · AFTER DINNER (the plan's 8): black, the hawker centre's noise under it; the picture comes up on his eyes; one long
     take round the ring; his eyes turn from the light to the road; the title card; then the night */
  const OP54 = (() => {
    const T = tl(1.2, [['zv54o1', 1.0], ['bn54o1', 0.3], ['rs54o1', 0.5], ['ly54o1', 0.3], ['ry54o1', 0.5], ['ly54o2', 0.4], ['zv54o2', 0.8],
                       ['js54o1', 0.3], ['ml54o1', 0.3], ['js54o2', 0.4], ['ds54o1', 0.3], ['js54o3', 0.4], ['ly54o3', 0.4], ['js54o4', 1.2],
                       ['zv54o3', 0.6], ['zv54o4', 0.6], ['ds54o2', 0.8], ['@turn'], ['ly54o4', 0.4], ['ry54o2', 0.8], ['@road'], [2.4], ['@black']]);
    T.end = T.black + 1.4;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = OP54, F = stage.films.films.open(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0.3, 1.5, 1, 0);                                               // (black, the hawker centre's noise, then the empty road: 28 Dec 2026, z_shots.js)
    for (const n of SAID.open) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
//@@CUE open
    }
    /* THE MUSIC (M1 "makan", 15 Dec 2026: there is always music): warm and small under the after-dinner talk, thinning to one
       low held note as his eyes turn to the road (the piece's own end); in with the picture, down with it into the black */
    api.sfx(0.4, 'u54mopen', 0.9);
    api.sfxFade(T.black, T.end - 0.2, 'u54mopen');
    fade(T.black + 0.85, T.end - 0.08, 0, 1);                           // (the lamps go first, c_yfilm.js lampsOpen: half a second of real dark, then the black)
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* F1 · THE FENCE (the plan's 8): from play, as he reaches the hill's foot: the stair by his torch, the fence at its top,
     the wall; round to the group; their lines; "We go back the same way. Stay together."; play takes it at the stair's
     foot, turned back toward the village */
  const FN54 = (() => {
/* (28 Dec 2026, the talk written again whole, R300: masters/v32.0/script/talk2.py. `laugh`: they laugh at the old man's queue, and the boy, who does not, breathes in twice; `panes`: her curtain is looked for, and there is none; `nobody`: "Can anybody else smell flowers?", and nobody moves: four seconds, the scene) */
    const T = tl(0.4, [['@stair'], [1.6], ['@top'], [2.4], ['@wall'], [2.2], ['@group'], [0.8], ['js54f1', 0.4], ['rs54f1', 0.4], ['bn54f1', 0.35], ['js54f4', 0.65], ['bn54f2', 0.25], ['@laugh'], [2.1],
                       ['ml54f1', 0.5], ['ml54f2', 0.35], ['ds54f2', 0.3], ['@panes'], [2.3], ['ml54f3', 0.55], ['zv54f1', 0.6], ['js54f2', 0.3], ['ly54f1', 0.3], ['zv54f2', 0.45], ['js54f5', 0.35], ['zv54f8', 0.9],
                       ['zv54f3', 0.9], ['zv54f9', 0.8], ['ry54f1', 0.9], ['@nobody'], [4.0], ['ly54f2', 0.35], ['ry54f2', 0.85], ['bn54f3', 1.3], ['js54f3', 0.3], ['ds54f1', 0.5], ['zv54f4', 0.8],
                       ['@back'], [0.9], ['zv54f5', 0.2], ['@vision'], [1.2], ['zv54f6', 0.6], ['@home'], [1.3], ['zv54f7', 0.7], ['@stop']]);
    /* (the plan's order: Jason, Auntie Rose, Uncle Benny, Mei Ling, his "We stop here", Jason's call, Auntie Lily, his answer,
       his thought, Jason, Desmond, his last line; then R101's premonition: he looks back at the buildings alone, "Something made
       me look back. I opened my sight.", his sight opens on them (T.vision), "Red smoke, all over the building...", it shuts
       as he turns to the road (T.home), "Walk faster. Don't stop for anything.": the way back's game begins where it ends) */
    /* (28 Dec 2026, two strangers: "they have just set off that way, so why is the pavement empty?": a second more, for one picture of the nine who have stopped and wait for him; `past`: he is at their head, and the picture becomes his own eyes) */
    T.past = T.zv54f7 + 0.95;
    T.end = T.stop + 0.3;
    return T;
  })();
  function filmFence(c, s, api) {
    const { tr, step, rawK, stage } = api, T = FN54, F = stage.films.films.fence(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.fence) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
//@@CUE fence
    }
    /* THE MUSIC (M4 "nothing"): the motif with most of it taken out, under the whole film; it goes down over the last
       seconds as play takes him at the stair's foot, where the way back's score comes in under its own instructions */
    api.sfx(0.1, 'u54mfence', 0.9);
    api.sfxFade(T.end - 1.8, T.end, 'u54mfence');
    /* (R101) his sight opening on the buildings and shutting as he turns away (Spirit Vision's own sounds, as in play; its bed and
       music come up with it by themselves), and the far thing's hit landing as the wave reaches the hospital (0.9 s into its 1.6) */
    api.sfx(T.vision, 'u54vison', 0.85);
    api.sfx(T.vision + 0.9 - 0.53, 'u54far', 0.9);
    api.sfx(T.home, 'u54visoff', 0.75);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F2 · THE TURN (the plan's 8): from play, not skippable the first time (c_zgame.js, the road's end: kit.film's noSkip): his eyes
     turn back down the path; Ryan at the lamp's edge, his face lifted; his line; the one cut, from above; back to his eyes;
     his thought; the question opens (c_play.js turnBegin) */
  const TN54 = (() => {
    /* (28 Dec 2026, the talk written again whole, R300: nearly home, everybody talking; one of them has stopped. `fell`: his torch falls and rolls, and they turn round) */
    const T = tl(0.4, [['bn54t1', 0.35], ['rs54t1', 0.6], ['ly54t1', 1.5], ['@fell'], [1.9], ['@look'], [0.5], ['ry54t1', 1.3], ['js54t1', 0.9], ['@above'], [0.5], ['ry54t2', 1.5], ['@back'], [0.6], ['zv54t1', 0.8], ['@stop']]);
    T.end = T.stop + 0.3;
    return T;
  })();
  function filmTurn(c, s, api) {
    const { tr, step, rawK, stage } = api, T = TN54, F = stage.films.films.turn(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.turn) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
//@@CUE turn
    }
    /* THE MUSIC (the plan's F2: "M3's single tone, held, alone"): the tree's one held note from the first frame; under the
       end of his thought it gives way to a swell that lands as the fight opens (the fight's own piece comes in there) */
    api.sfx(0, 'u54mheld', 1);
    api.sfxFade(T.zv54t1 + 2.6, T.zv54t1 + 3.8, 'u54mheld');
    api.sfx(T.end - 4.45, 'u54mswell', 0.8);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E5C4.md 2): the engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it). Laid on the lens only while a picture is drawn: every shot, turn, line and second of these films is as it was. A little of it at the table, more at the fence, NONE while Ryan stands on the path with his back to us (that picture is
     frightening because it is still), the most after it; then each answer its own: the walk that is right is the steadiest, the torches the least steady, and the mornings are calm. Small where he walks (his own steps are in those shots already).
     The four close pictures of the opening lie over his long shot, which goes on underneath (R112's turning heads and all): whoever says what matters has a face. They stand on the clock's own marks, so a line said again moves its picture with it */
  const LIFE54 = (() => {
    const night = { name: 'night', k: 0.5 }, N = (hand) => ({ hand, float: 1, focus: true, place: 9, look: night }), day = { hand: 0.8, look: 'film' }, O = OP54, E = END54;
    return {
      intro: { hand: 1, float: 1, focus: true, torch: 0, look: { name: 'night', k: 0.4 }, shots: SHOTS54.open(O), cut: [
        [O.ry54o1 - 0.1, O.ry54o1 + 2.95, { on: 'ryan', size: [0.28, 0.34] }],                    // "Enough, Auntie. Very full.": the first we see of the boy
        [O.ds54o1 - 0.1, O.ds54o1 + 4, { on: 'desmond', size: [0.27, 0.33], side: ['left', 12] }], // "No. No, no. After that hotel?"
        [O.ly54o3 + 1.7, O.ly54o3 + 6.3, { on: 'lily', size: [0.27, 0.33] }],                     // "don't anyhow point, don't anyhow say"
        [O.ly54o4 + 0.5, O.ly54o4 + 3.2, { on: 'ryan', size: [0.3, 0.36], side: 'left' }]         // "What are you looking at?" (over before his eyes go to the road)
      ] },
      fence: Object.assign(N(1.1), { shots: SHOTS54.fence(FN54) }),
      turn: { hand: 1.5, focus: true, look: night, still: [[-1, TN54.above - 0.02]], shots: SHOTS54.turn(TN54) },
      endA: Object.assign(N(1.1), { at: [[3, { hand: 0.5 }], [9, {}], [E.A.morning, day]], shots: SHOTS54.A(E.A) }),
      endB: Object.assign(N(1.2), { at: [[1.4, { hand: 0.5 }], [8, {}], [E.B.morning, day]], shots: SHOTS54.B(E.B) }),
      endC: Object.assign(N(1.3), { at: [[0, { hand: 0.5 }], [5.6, {}], [E.C.morning, day]], shots: SHOTS54.C(E.C) }),
      endD: Object.assign(N(1.4), { at: [[21, { hand: 0.6 }], [30, {}], [E.D.morning, day]], shots: SHOTS54.D(E.D) })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c4 = Object.assign(DATA, {
    build,
    intro,
    films: { fence: filmFence, turn: filmTurn },
    filmLife: LIFE54,
    filmSound: SOUND54(OP54, FN54, TN54, END54),      // (what each of their pictures is heard as: z_sound.js)
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
