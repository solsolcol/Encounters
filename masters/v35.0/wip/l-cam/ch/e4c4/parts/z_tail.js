  /* ====================================================== THIS CHAPTER'S DRAWN SURFACES' HELPERS (chapter 3's own) */
//@@COPY 9015-9015 :: function rng(seed)
//@@COPY 9059-9063 :: function done(THREE, c, rep) {
//@@COPY 9097-9097 :: function noMip(THREE, t)

  /* THE FILMS' CLOCKS (c_ufilm.js draws to them): the trance's, each ending's, and the close's, every one from its start */
  const TR = { ml1: 2.6, ml2: 5.7, open: 7.6, claw: 7.6, cry: 10.6, rush: 12.7, rv: 13.05, back: 15.2, end: 17.6 };
  /* the loss's (her life run out: c_ufilm.js FILMS.lost): her cry, his teacher's hand lifted, Mala's gasp, Ravi's word, her
     eyes to him, his sight shut, black */
  const LO = { cry: 0.35, lift: 1.4, gasp: 2.2, rv: 3.0, turn: 3.1, shut: 5.0, black: 6.1, end: 7.0 };
  /* the close's own clock, from its start: Pho's dedication; the green shapes go; she rises (if she has not), walks;
     the ash; her palms; his sight closing; her family before her altar (fam); Pho's word; black */
  const CL = { z0: 0.6, see: 0.25, seeFor: 1.4, go: 2.0, unsee: 5.4, unseeFor: 1.0, steps: 11.6, slow: 12.0, ash: 15.0, palms: 17.2, thank: 17.3, bell: 18.7, shut: 20.2, fam: 21.3, z1: 23.0, black: 30.4, end: 32.6 };
  /* each ending's clock: its lines and beats, and where its close begins. `sight` and `sightFor` (R65, Chad, 18 Nov
     evening: "when auntie is about to stand up from her wheelchair, the vision should be turned off for that special
     moment"): his sight going home to him once the light has cleared, shut before her rise begins */
  /* (R55, Chad, 18 Nov 2026: at her rise, in every ending, he says "Oh my god, she's standing!" (R1) and her son (Rv)
     and her daughter (Rm; D's is its old `ml`) each say a line of amazement, one voice at a time; everything after them
     moved on by the time they take, each ending's own order of who speaks first kept to its story) */
  const EN = {
    A: { grab: 0.0, rv: 0.3, cry: 0.9, scream: 2.95, torn: 6.1, white: 6.3, open: 7.6, sight: 7.75, sightFor: 1.0, rise: 9.0, R1: 9.7, Rm: 12.2, call: 16.05, still: 13.2, go: 17.85, rv2: 18.15, ph: 23.25, q: 30.41, close: 34.41 },
    /* (R112, Chad, 19 Nov: ending B told plainly: the water seen striking the thing; its frenzy and its wail; his teacher's
       "Go away, now!" BEFORE his light strikes it; it flung away and gone. No white-out, no second tearing: 2.5 s shorter) */
    B: { throw: 0.15, ml1: 0.25, splash: 0.62, wild: 0.65, wail: 1.95, comes: 2.35, floor: 3.05, push: 3.55, falter: 3.55, go: 3.9, fire: 4.95, hit: 5.35, ml2: 5.85, back: 6.6, open: 8.9, sight: 8.7, sightFor: 0.65, rise: 9.5, R1: 10.2, Rm: 12.7, Rv: 16.55, ok: 21.45, ph: 23.05, q: 32.77, close: 36.57 },
    C: { step: 0.0, say: 0.7, kneel: 5.4, mala: 6.4, rv: 7.3, cry: 8.6, torn: 12.2, white: 12.4, open: 13.8, look: 14.6, my: 14.9, sight: 14.1, sightFor: 1.0, rise: 15.4, R1: 16.45, Rv: 20.0, Rm: 24.9, ph: 28.75, q: 34.55, close: 38.65 },
    D: { reach: 1.0, ph0: 1.9, kneel: 4.6, rv: 4.7, cry: 7.8, torn: 11.2, white: 11.4, open: 12.8, sight: 12.8, sightFor: 0.6, rise: 13.6, R1: 15.1, Rv: 18.2, ml: 23.1, ph: 26.95, q: 38.79, close: 43.39 }
  };

  /* THE OPENING FILM's clock (c_ufilm.js FILMS.open draws to it) */
  const OP = { q1: 0.8, est: 2.6, q2: 8.4, turn: 13.6, walk: 14.6, at: 20.2, latch: 20.6, cut1: 21.3, rv: 22.2, cut2: 25.0, inside: 27.4, drop: 28.6, look: 29.0, flick: 31.6, flickEnd: 32.9, black: 33.4, end: 34.6 };
  /* (R104, Chad, 19 Nov: "when the camera switches to ravi for him to say come in, it is not a smooth transition, it sorts
     of jumps") the middle of each dip's WHOLE black, where everything that changes across it changes: the lens, Ravi's
     step and look, the gate, the room. The first is whole from cut1 + 0.25 to cut1 + 0.35, the second from cut2 to
     cut2 + 0.1 (intro below). The lens had been switched at cut1 + 0.6 and cut2 + 0.5, after each black had lifted: the
     old shot seen again with the gate gone and Ravi a step on, then the new one in a single frame */
  OP.blk1 = OP.cut1 + 0.3; OP.blk2 = OP.cut2 + 0.05;
  /* THE OPENING FILM (the plan's §4.0): its pictures are the stage's; here its clock's one track, its fades and its cues.
     It begins on black (v4.6) and ends on black, the title over it */
  function intro(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films.open, T = OP;
    step(0, () => F.begin(api));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    sfx(0.3, 'u4openmus', 0.55);                        // the opening's own music, from the black
    sfx(T.q1, 'q4o1', 1);                               // "Training began the next morning. Open. Close. Every day, for months."
    fade(T.est, T.est + 1.4, 1, 0);
    sfx(T.q2, 'q4o2', 1);                               // "When Grandmaster Pho came to Singapore, a family asked him to see their mother."
    sfx(T.turn + 0.1, 'u4os1', 0.45);                   // a lift's chime, far down the corridor
    sfx(T.walk + 0.2, 'u4sandals', 0.6);                // his own steps along it
    sfx(T.latch, 'u4gate', 0.7);                        // Ravi at the grille: the latch
    fade(T.cut1, T.cut1 + 0.25, 0, 1); fade(T.cut1 + 0.35, T.cut1 + 0.65, 1, 0);
    sfx(T.rv, 'rv4o1', 1);                              // "Grandmaster. Thank you for coming. Please, come in."
    fade(T.cut2 - 0.25, T.cut2, 0, 1); fade(T.cut2 + 0.1, T.cut2 + 0.45, 1, 0);
    sfx(T.cut2 + 0.6, 'u4tile', 0.45); sfx(T.cut2 + 1.25, 'u4tile2', 0.45); sfx(T.cut2 + 1.9, 'u4tile', 0.45); sfx(T.cut2 + 2.6, 'u4tile2', 0.4);   // his bare feet on her tiles
    sfx(T.drop + 0.4, 'u4heart', 0.7); sfx(T.drop + 1.2, 'u4heart', 0.8);         // the room's sound drops; his heart, twice
    sfx(T.flick, 'u4vison', 0.45); sfx(T.flickEnd - 0.5, 'u4visoff', 0.45);       // his sight, open for a held breath by itself
    fade(T.black, T.black + 0.6, 0, 1);
    sfxFade(T.black - 0.6, T.end - 0.05, 'u4openmus');
    step(T.end, () => F.end());
    c.keepFade = true; c.endFade = 1;
  }

  /* THE TRANCE (the plan's §4.4), a film from play at the turning point; the decision opens where it ends (c_story.js
     trance()). Its pictures are the stage's (c_ufilm.js FILMS.trance); here are its clock's one track and its cues */
  function filmTrance(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films, T = TR;
    step(0, () => F.trance.begin(api));
    tr(0, T.end, (k, t) => F.trance.frame(t), rawK);
    fade(0, 0.7, 1, 0);
    sfx(0.2, 'u4trancemus', 0.6);                       // her goddess's drums and her bell: hers and her people's, never the spirit's
    sfx(T.ml1, 'ml4t1', 1);                             // "Amma?"
    sfx(T.ml2, 'ml4t2', 1);                             // "It's Amman."
    sfx(T.open, 'u4vison', 0.85);                       // his sight forced open: the wave out from him
    sfx(T.open + 0.35, 'u4heart', 0.7); sfx(T.open + 0.95, 'u4heart', 0.75); sfx(T.open + 1.5, 'u4heart', 0.8);
    sfx(T.cry, 'u4cry', 0.8);                           // the thing on her back cries out, and holds on
    sfx(T.rush + 0.15, 'u4tile', 0.5); sfx(T.rush + 0.6, 'u4tile2', 0.55); sfx(T.rush + 1.05, 'u4tile', 0.6);   // Ravi's bare feet
    sfx(T.rv, 'rv4t1', 1);                              // "Stop it! You're hurting her!"
    sfxFade(T.end - 1.5, T.end - 0.05, 'u4trancemus');
    step(T.end, () => F.trance.end());
  }

  /* HER LIFE RUNS OUT (Chad, 18 Nov): the film the loss plays before its card (c_story.js ammaLost, kit.lose). Its pictures
     are the stage's (c_ufilm.js FILMS.lost); here its clock's one track, its fades and its cues. It ends on its black (the
     card lies over it) */
  function filmLost(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films, T = LO;
    step(0, () => F.lost.begin(api));
    tr(0, T.end, (k, t) => F.lost.frame(t), rawK);
    fade(0, 0.5, 1, 0);
    sfx(0.05, 'u4vison', 0.8);                          // his sight forced open: the wave out from him
    sfx(0.25, 'u4sting', 0.8);                          // the low sting under what he sees
    sfx(T.cry, 'u4ascream2', 1);                        // her last cry
    sfx(T.gasp, 'u4gaspf', 0.75);                       // Mala at the lamp
    sfx(T.rv, 'rv4A2', 1);                              // Ravi: "Amma..."
    sfx(T.rv + 0.95, 'u4heart', 0.75); sfx(T.rv + 1.55, 'u4heart', 0.7);   // his own heart, under her eyes on him
    sfx(T.shut, 'u4visoff', 0.85);                      // his sight shut: the wave home to him
    sfx(T.shut + 0.6, 'u4whisper', 0.45);               // and in the dark, theirs
    fade(T.black, T.end - 0.1, 0, 1);
    sfxFade(T.black, T.end - 0.05, 'u4whisper');
    c.keepFade = true; c.endFade = 1;
    step(T.end, () => F.lost.end());
  }

  /* THE FOUR ENDINGS (the plan's §4.5), each a whole story, each with THE CLOSE: their pictures are the stage's
     (c_ufilm.js FILMS.ending, ENDS and closeFrame); here are each one's clock's track, its fades and its cues. Each ends
     on its black (the card lies over it) */
  function endingScene(c, s, api, k, cues) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films, E = EN[k], C = CL, t0 = E.close, total = t0 + C.end;
    step(0, () => F.begin(k, c, api));
    tr(0, total, (kk, t) => F.frame(k, t, api), rawK);
    cues(E, { sfx, sfxFade, fade });
    /* THE CLOSE: the merit dedicated, his sight opened again to see the lingering shapes go and shut once they are gone
       (R65); her first steps; the bell at her altar; his teacher's word to the family; black */
    sfx(t0 - 1.6, 'u4closemus', 0.5);
    sfx(t0 + C.see, 'u4vison', 0.8);                    // his sight opened again for the merit: the wave out from him
    sfx(t0 + C.z0, 'ph4z0', 1);                         // "May all beings, without limit, without end, have a share in the merit just now made..."
    sfx(t0 + C.go, 'u4release', 0.45); sfx(t0 + C.go + 1.5, 'u4release', 0.35);
    sfx(t0 + C.unsee, 'u4visoff', 0.8);                 // they are gone: his sight home to him
    sfx(t0 + C.steps + 0.1, 'u4steps', 0.75);           // her first steps, to her altar
    sfx(t0 + C.slow, 'ml4z1', 1);                       // her daughter beside her: "Slowly, Amma. Slowly."
    sfx(t0 + C.thank, 'am4z1', 1);                      // her palms joined at her lamp: "Thank you, Mother."
    sfx(t0 + C.bell, 'u4bell', 0.55);                   // at her altar
    sfx(t0 + C.z1, 'ph4z1', 1);                         // "Keep seeing her doctors. What happened tonight is what happened tonight. It is not a promise."
    fade(t0 + C.black, t0 + C.end - 0.2, 0, 1);
    sfxFade(t0 + C.black - 0.5, t0 + C.end - 0.05, 'u4closemus');
    step(total, () => F.end());
    c.endFade = 1; c.keepFade = true;
  }
  const flash = (a, t, d = 1.2, top = 1) => { a.fade(t, t + 0.18, 0, top, '#ffffff'); a.fade(t + 0.18, t + 0.18 + d, top, 0, '#ffffff'); };
  /* A · GRAB HIM AND HOLD HIM BACK (worst) */
  function scHold(c, s, api) { endingScene(c, s, api, 'A', (E, a) => {
    a.sfx(0.05, 'u4scuffle', 0.85);                     // his arms round him; Ravi fighting toward his mother
    a.sfx(E.rv, 'rv4A1', 1);                            // "Let go of me! Amma! Amma!"
    a.sfx(E.cry, 'u4cry', 0.85);                        // the cry peaks
    a.sfx(E.scream, 'ml4A1', 1);                        // Mala, at them both: "Stop it! Both of you, stop!"
    a.sfx(E.torn - 0.1, 'u4torn', 0.85);                // torn from her
    flash(a, E.white); a.sfxFade(E.white, E.white + 1.2, 'u4cry');
    a.sfx(E.open - 0.4, 'u4endA', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);               // she stands, and her son is not beside her
    a.sfx(E.R1, 'q4R1', 1);                             // "Oh my god, she's standing!" (R55)
    a.sfx(E.Rm, 'ml4R1', 1);                            // Mala: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.call, 'am4A1', 1);                          // she looks back for him: "Ravi?"
    a.sfx(E.rv2, 'rv4R1', 1);                           // let go, he goes to her: "Amma... you're standing. After all these years!"
    a.sfx(E.ph, 'ph4A1', 1);                            // "You protected the blessing. You forgot her son. His fear was only love."
    a.sfx(E.q, 'q4A1', 1);                              // "I saw a man in the way. He was her son."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endA');
  }); }
  /* B · THROW THE HOLY WATER AT THE SPIRIT ON HER BACK (bad). (R112: in this order, each seen: the water flies and strikes
     the thing, it burns; it tears up off her back thrashing and wails "NOOOOO!"; it comes at him and he goes down; his
     teacher turns from her, "Go away, now!", and as the words end his light leaves his hands and strikes it; it is flung
     away up out of the room, its cry going with it; her trance falters without his hand, and settles as it returns) */
  function scThrow(c, s, api) { endingScene(c, s, api, 'B', (E, a) => {
    a.sfx(E.throw, 'u4flick', 1);                       // the water thrown from his hands, a spray of drops
    a.sfx(E.ml1, 'ml4B1', 1);                           // Mala, as it goes at her mother: "What are you doing?"
    a.sfx(E.splash, 'u4hiss', 1); a.sfx(E.splash + 0.05, 'u4patter', 0.6);   // the drops strike it: it burns (R112)
    a.sfx(E.wail, 'u4nooo', 1);                         // it tears up off her back and wails: "NOOOOO!" (R112)
    a.sfx(E.comes, 'u4chill', 0.95);                    // it comes at him
    a.sfx(E.comes + 0.35, 'u4heart', 0.9); a.sfx(E.comes + 0.95, 'u4heart', 0.7);   // his heart, and then it stalls
    a.sfx(E.floor + 0.15, 'u4fall', 0.85);              // he is on the floor, it over him
    a.sfx(E.go, 'ph4B0', 1);                            // his teacher: "Go away, now!" (R112)
    a.sfx(E.fire, 'u4goldpower', 0.9);                  // his gold leaves his hands as the words end (R67, R112)
    a.sfx(E.hit, 'u4goldclear', 0.95);                  // and strikes it (R67)
    a.sfx(E.hit + 0.05, 'u4torn', 0.85);                // flung up and away out of the room (R112)
    a.sfx(E.hit + 0.1, 'u4cry', 0.75); a.sfxFade(E.hit + 0.4, E.hit + 1.9, 'u4cry');   // its cry going with it
    a.sfx(E.ml2, 'ml4B2', 1);                           // his hand off her head, her trance falters: "Amma!"
    a.sfx(E.open - 0.6, 'u4endB', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);
    a.sfx(E.R1, 'q4R1', 1);                             // from the floor: "Oh my god, she's standing!" (R55)
    a.sfx(E.Rm, 'ml4R1', 1);                            // Mala: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.Rv, 'rv4R1', 1);                            // Ravi: "Amma... you're standing. After all these years!" (R55)
    a.sfx(E.ok, 'ml4B3', 1);                            // Mala, down to him on the floor: "Are you alright?"
    a.sfx(E.ph, 'ph4B1', 1);                            // "Your part was the holy water, and keeping the spirits away from her. The work was mine..."
    a.sfx(E.q, 'q4B1', 1);                              // "I saw it, and thought it was mine to fight."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endB');
  }); }
  /* C · GO TO HIM: TELL HIM SHE IS SAFE, AND STAY WITH HIM (best) */
  function scGo(c, s, api) { endingScene(c, s, api, 'C', (E, a) => {
    a.sfx(0.05, 'u4tile', 0.6);                         // he steps between them
    a.sfx(E.say, 'q4C0', 1);                            // "She's not being hurt. It's leaving her. Stay with her. Hold her hand."
    a.sfx(E.kneel + 0.5, 'u4tile2', 0.5);               // Ravi kneels by her
    a.sfx(E.rv, 'rv4C1', 1);                            // her hand in his: "I'm here, Amma. I'm right here."
    a.sfx(E.cry, 'u4cry', 0.85);
    a.sfx(E.torn - 0.1, 'u4torn', 0.85);
    flash(a, E.white); a.sfxFade(E.white, E.white + 1.2, 'u4cry');
    a.sfx(E.open - 0.8, 'u4endC', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.my, 'am4C1', 1);                            // her eyes open on her son: "My boy."
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);               // she stands, holding his hand
    a.sfx(E.R1, 'q4R1', 1);                             // "Oh my god, she's standing!" (R55)
    a.sfx(E.Rv, 'rv4R1', 1);                            // Ravi, up beside her: "Amma... you're standing. After all these years!" (R55)
    a.sfx(E.Rm, 'ml4R1', 1);                            // Mala: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.ph, 'ph4C1', 1);                            // "You saw what was there, and you told him only what you knew. Nothing more."
    a.sfx(E.q, 'q4C1', 1);                              // "I didn't promise him anything. I told him what I saw."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endC');
  }); }
  /* D · KEEP YOUR PLACE: HOLD THE HOLY WATER, TRUST YOUR TEACHER (good). His sight open through the cry and the light
     since R59 (it shut at 0.2 s, and the thing torn from her back was never seen): the cry, the tearing and the light at
     the others' strength, seen now; home to him before she stands, as in every ending (R65) */
  function scKeep(c, s, api) { endingScene(c, s, api, 'D', (E, a) => {
    a.sfx(E.ph0, 'ph4D0', 1);                           // "Ravi. Hold her hand."
    a.sfx(E.kneel + 0.5, 'u4tile2', 0.5);
    a.sfx(E.rv, 'rv4D1', 1);                            // he does: "Okay. Okay. I've got you, Amma."
    a.sfx(E.cry, 'u4cry', 0.85);
    a.sfx(E.torn - 0.1, 'u4torn', 0.85);
    flash(a, E.white); a.sfxFade(E.white, E.white + 1.2, 'u4cry');
    a.sfx(E.open - 0.8, 'u4endD', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);
    a.sfx(E.R1, 'q4R1', 1);                             // "Oh my god, she's standing!" (R55)
    a.sfx(E.Rv, 'rv4R1', 1);                            // Ravi, up with her: "Amma... you're standing. After all these years!" (R55)
    a.sfx(E.ml, 'ml4R1', 1);                            // Mala, at the lamp: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.ph, 'ph4D1', 1);                            // "You kept your place. That is where it starts. But there were two people afraid in this room..."
    a.sfx(E.q, 'q4D1', 1);                              // "I kept to my part. Next time I'll see the people too."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endD');
  }); }

  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E4C4.md 2): the engine's hundred-and-eleventh seam
     (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. NO COLOUR IS LAID WHERE GRANDMASTER PHO STANDS ('plain': the soft focus alone), and no soft focus while his pupil's sight is open: that sight is its own picture. Nothing on the estate;
     small in the flat; the least steady in the trance and in the struggle; as she rises it goes quiet, and at her lamp it all but stands.
     PICTURES ADDED, all of them of whoever is speaking and could not be seen: HER SON, his own face, as he says "Amma... you're standing. After all these years!" where the flat leaves a place for a lens (A; and B, seen from the floor, on a phone alone: a desktop's picture has him); and her as her eyes open on him, everybody round her: "My boy." */
  const LIFE44 = (() => {
    const O = OP, T = TR, none = { hand: 0, float: 0, place: 0, focus: null }, own = (hand, o) => Object.assign({ hand, float: 1, focus: true, place: 6, look: 'plain' }, o), son = (E, from, how) => [from, E + SECS.rv4R1 + 0.1, Object.assign({ on: 'ravi', size: [0.32, 0.36] }, how)];
    const end = (E, hand, after, cut) => own(after, { cut, at: [[0, { hand, place: 0, focus: null }], [E.sight + E.sightFor, { hand, place: 0 }], [E.R1, {}], [E.close - 0.05, { hand: 0.3, place: 0, focus: null }], [E.close + CL.unsee + CL.unseeFor, { hand: 0.3, place: 0 }]] });
    return {
      intro: own(0.4, { place: 0, at: [[0, none], [O.walk, { hand: 0.3, float: 0, focus: null }], [O.blk1, {}], [O.flick - 0.1, { focus: null }]] }),
      trance: own(1, { place: 0, at: [[T.open, { focus: null }]] }), lost: own(1, { place: 0, focus: null }),
      endA: end(EN.A, 1, 0.3, [son(EN.A.rv2, EN.A.rv2 + 2, { size: [0.32, 0.44], eye: [null, [0.12, 1.5, 4.96]] })]), endB: end(EN.B, 0.8, 0.8, [son(EN.B.Rv, EN.B.Rv + 0.5, { eye: [0.62, 0.55, 4.5], only: 'phone' })]),
      endC: end(EN.C, 0.3, 0.3, [[EN.C.my + 0.2, EN.C.R1 - 0.05, { on: 'amma', size: [0.25, 0.25], eye: [-0.1, 1.0, 4.98] }]]), endD: end(EN.D, 0.5, 0.5)
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c4 = Object.assign(DATA, {
    build,
    intro,
    films: { trance: filmTrance, lost: filmLost },
    filmLife: LIFE44,
    scenes: [scHold, scThrow, scGo, scKeep]
  });
})();
