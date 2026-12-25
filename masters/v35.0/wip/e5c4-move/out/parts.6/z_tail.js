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
    fade(0.4, 2.2, 1, 0);                                               // (black, the hawker centre's noise, then the picture on his eyes)
    for (const n of SAID.open) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
//@@CUE open
    }
    /* THE MUSIC (M1 "makan", 15 Dec 2026: there is always music): warm and small under the after-dinner talk, thinning to one
       low held note as his eyes turn to the road (the piece's own end); in with the picture, down with it into the black */
    api.sfx(0.4, 'u54mopen', 0.9);
    api.sfxFade(T.black, T.end - 0.2, 'u54mopen');
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* F1 · THE FENCE (the plan's 8): from play, as he reaches the hill's foot: the stair by his torch, the fence at its top,
     the wall; round to the group; their lines; "We go back the same way. Stay together."; play takes it at the stair's
     foot, turned back toward the village */
  const FN54 = (() => {
    const T = tl(0.4, [['@stair'], [1.6], ['@top'], [2.4], ['@wall'], [2.2], ['@group'], [0.8], ['js54f1', 0.4], ['rs54f1', 0.4], ['bn54f1', 0.5], ['ml54f1', 0.4],
                       ['zv54f1', 0.6], ['js54f2', 0.3], ['ly54f1', 0.3], ['zv54f2', 0.8], ['zv54f3', 0.8], ['js54f3', 0.3], ['ds54f1', 0.5], ['zv54f4', 0.8],
                       ['@back'], [0.9], ['zv54f5', 0.2], ['@vision'], [1.2], ['zv54f6', 0.6], ['@home'], [0.5], ['zv54f7', 0.5], ['@stop']]);
    /* (the plan's order: Jason, Auntie Rose, Uncle Benny, Mei Ling, his "We stop here", Jason's call, Auntie Lily, his answer,
       his thought, Jason, Desmond, his last line; then R101's premonition: he looks back at the buildings alone, "Something made
       me look back. I opened my sight.", his sight opens on them (T.vision), "Red smoke, all over the building...", it shuts
       as he turns to the road (T.home), "Walk faster. Don't stop for anything.": the way back's game begins where it ends) */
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
    const T = tl(0.3, [['@look'], [2.2], ['ry54t1', 1.2], ['@above'], [3.0], ['@back'], [0.6], ['zv54t1', 0.8], ['@stop']]);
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

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c4 = Object.assign(DATA, {
    build,
    intro,
    films: { fence: filmFence, turn: filmTurn },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
