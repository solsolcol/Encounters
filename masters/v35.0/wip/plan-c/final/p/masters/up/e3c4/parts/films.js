  /* ============================================================ THE FILMS FROM PLAY
     CP6 and CP7 build them; until then each is its black and its hand-off. */
  /* THE MERIT FILM (CP6) · S1·09: "Later I went to a temple and made a contribution dedicated to her." From the Yin
     shop's door into a Thai temple at sunset: the courtyard, the donation box (his envelope, its words to the lens, into
     the slot), kneeling before the monk with his hands joined while he dedicates it, the kruat nam — the water poured
     into the silver bowl while the monk chants the Yathā vārivahā (its four lines captioned, the Pali over what it
     means), the bowl filling — and the water given to the earth at the bodhi's roots: the breeze, the petals, and a pale
     light rising from the wet earth into the dusk. Every picture is a function of the film's clock (stage.merit.frame:
     a seek, a skip, a replay and a one-frame-a-second phone land on the same frame); this holds its cues, its words, its
     fades and the one track that calls it. Every cue is literal, so the engine warms it before the film can start. */
  function meritFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, stage } = api;
    const MC = stage.merit, W = DATA.words, K = api.kit;
    c.keepFade = true;                                   // its last black is handed to the kit's fade: World H lifts it
    c.endFade = 1;                                       // and stays black from the frame it ends (CP11: it fell to 0 for a frame)
    fade(0, 0.8, 0, 1);                                  // out of the Yin shop, into black
    step(0.85, () => MC.begin());
    tr(0.85, 50.9, (k, t) => MC.frame(t, api));          // (v23.1: 48.4 → 50.9, the stage's MF.end — this function cannot see MF)
    fade(1.2, 2.6, 1, 0);                                // S1 · the courtyard at sunset
    sfx(1.4, 'm4music', 0.55);
    sfx(1.9, 'z4tem1', 1);                               // "Later I went to a temple..."
    sfx(4.6, 'm4bell', 0.75);                            // the bell in its pavilion, struck
    sfx(12.2, 'm4envelope', 0.8);                        // S2b · the envelope into the slot
    sfx(14.6, 'z4dedicate', 1);                          // S3 · kneeling, his hands joined: the dedication
    sfxFade(18.5, 22.5, 'm4music');
    sfx(22.4, 'mk4yatha', 1);                            // S4 · the monk chants as the water is poured
    step(22.4, () => {
      // the verse's four lines, timed on the take's own breaths (masters/v22.0/cp6: 0, 3.56, 6.71, 9.73 s)
      if (K && K.captions) K.captions([
        { at: 0.0, end: 3.3, text: W.yatha1, sub: W.yatha1en },
        { at: 3.45, end: 6.45, text: W.yatha2, sub: W.yatha2en },
        { at: 6.6, end: 9.5, text: W.yatha3, sub: W.yatha3en },
        { at: 9.6, end: 12.6, text: W.yatha4, sub: W.yatha4en }
      ]);
    });
    sfx(22.6, 'm4pour', 0.55);
    sfxFade(33.8, 35.2, 'm4pour');
    fade(35.0, 35.7, 0, 1);                              // the bowl full: black
    fade(36.0, 37.2, 1, 0);                              // S6 · the bodhi's roots in the dusk
    sfx(36.2, 'm4coda', 0.9);                            // (v23.1, Chad: "have that emotional music play louder" — +3.5 dB)
    sfx(36.6, 'm4ground', 0.7);                          // the water given to the earth
    sfx(39.4, 'm4leaves', 0.6);                          // the breeze, the petals
    sfx(40.4, 'm4rise', 0.55);                           // the light rising from the wet earth
    sfx(43.0, 'z4tem2', 1);
    fade(48.5, 50.5, 0, 1);                              // (v23.1: the climb held 2.5 s longer, the music given its swell)
    sfxFade(48.5, 51.1, 'm4coda');
    step(50.9, () => MC.end());
  }
  /* THE RUN-OUT (CP7): out of the shop and down the corridor to its end — every picture from stage.runout's frame(t);
     the film holds only its cues, its one fade and the track that draws it (the merit film's shape) */
  function runoutFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, stage } = api;
    const RC = stage.runout;
    c.keepFade = true;                                   // its last black is handed to the kit's fade: World T lifts it
    c.endFade = 1;
    step(0.0, () => RC.begin());
    tr(0.0, 23.2, (k, t) => RC.frame(t, api));
    sfx(0.8, 'h4feet', 0.55);                            // R1 · the whip-turn, and running for the door
    sfxFade(3.0, 3.5, 'h4feet');
    sfx(2.3, 'y4bell', 0.55);                            // the door's bell as the leaves swing out
    step(4.3, () => RC.staffSays());                     // R2 · the staff man, at the door's glass
    sfx(4.3, 'sm4what', 1);                              // "Boss... what happened to him?"
    sfx(7.9, 'h4feet', 0.8);                             // R3 · down the corridor
    sfx(9.3, 'h4crowd', 0.6);                            // the shoppers, startled, as he goes past
    sfxFade(12.2, 12.9, 'h4feet');
    sfx(12.9, 'h4pant', 0.85);                           // R4 · the corridor's end: his breath
    sfx(14.6, 'z4hide', 1);                              // "I couldn't let anyone see me like that..."
    fade(21.6, 22.9, 0, 1);
    step(23.2, () => {});
  }

