  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v29.0/parts/z_tail.js:
     FILMS-1's, M7: the opening, the keepsake, the cord and home; their pictures are the stage's, c_yfilm.js FILMS1, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl() and by marks laid after each measured line, so a
     measured take moves everything after it (v5.15). Every cue is a literal call of the film language's sound verb in the
     film's own source, so the engine's reading of a scene warms it and chaptertest checks it (v10.2), none is written past the
     film's last track (v12.3), and each lands on its second: an effect is cued its own hit early (masters/v29.0/sound/
     picks.json: `hit`, the moment in its file the sound's event lands). The voices are the lines' own takes, each on its
     measured start, one at a time. THE BEDS: the street's, the stair's and the corridor's are these films' own cues; her
     flat's, his flat's and the two music beds of the room (M2, M3) are the play's loops, each film writing how loud it wants
     them every frame (stage.beds.film: PLAY.md 5). THE CHANT (Grandmaster Pho's Ratana, from the keepsake's 32 s to the cord's
     8 s) is the play's world sound (stage.chant: PLAY.md 1): the keepsake begins it by a step and cues no copy of it, and lays
     none of its captions. masters/v29.0/FILMS.md is the record. */
  const STUB = { open: 4.0, film: 3.4, ending: 4.0 };          // (the endings' stubs, y_endings.js, FILMS-2's until theirs land)
  /* an ending, as a stub: the picture held, then its black, which the outcome card lies over */
  function stubEnding(c, s, api) {
    const { tr, step, fade, rawK } = api, T = STUB.ending;
    tr(0, T, () => {}, rawK);
    fade(T - 1.0, T - 0.2, 0, 1);
    step(T, () => {});
    c.endFade = 1; c.keepFade = true;
  }

  /* THE OPENING · "Blue hour" (the plan's 9.1). The plan's seconds where its lines allow them; where a measured line runs
     longer than the plan's gap, what follows waits for it (Marcus's first line is 3.91 s: his teacher answers at 21.3 s, not
     20.0; the stair from 24.6 s) */
  const OP51 = (() => {
    const T = { moto: 0.0, o1: 1.0, up: 2.0, o2: 2.6, m1: 3.5, bus: 8.0, fan: 12.5, taxi: 13.0, stop: 14.85, out: 15.5, door: 15.6, mk1: 17.0 };
    T.ph1 = T.mk1 + SECS.mk51o1 + 0.35;                        // "Show us the way." (R21: his "Thank you." cut from the take)
    T.look = T.ph1 + 0.75;                                      // Marcus looks up at her windows (M3's first breath)
    T.turn = T.ph1 + SECS.ph51o1 + 0.05;                        // Marcus to the stair door
    T.stair = T.turn + 0.85;                                    // the cut to the stair
    T.climb = T.stair + 0.3;
    T.tube = T.stair + 5.0;                                     // the tube flickers twice; Marcus stops and looks back down
    T.land = T.stair + 10.0;                                    // the cut to the landing
    T.knock = T.land + 0.6;                                     // the first knock (the second 0.29 s after)
    T.mk2 = T.land + 1.5;                                       // "Grace? They're here."
    T.lock = T.mk2 + SECS.mk51o2 - 0.9;                         // the lock, the door's old hinge (under his line's end)
    T.gr1 = Math.max(T.mk2 + SECS.mk51o2 + 0.3, T.lock + 1.4);  // "Come in. Sorry about the mess."
    T.ph2 = T.gr1 + SECS.gr51o1 + 0.2;                          // her eyes past them, down the stairs (R21: his teacher no longer thanks her)
    T.inn = Math.max(T.land + 8.5, T.ph2 + 1.7);                // the cut inside
    T.cloth = T.inn + 0.5;                                      // the cloth shaken out
    T.o3 = T.inn + 1.0;                                         // "She had let us in. But something kept turning her back to the door."
    T.gecko = T.inn + 2.5;
    T.kneel = T.inn + 3.35;                                     // he kneels at his place (eased over 1.2 s)
    T.m3b = T.inn + 4.0;                                        // M3: a low cello note bending down
    T.turnG = T.kneel + 1.2;                                    // his look to the glass, over 1.8 s
    T.narrow = T.turnG + 1.8;                                   // the lens narrows on the glass over 7 s
    T.sofa = T.inn + 9.3;                                       // she comes to the sofa; her reflection follows a beat late
    /* (her walk from the door round the sofa's end, 4.15 m at a metre a second with its easing, and her sitting by her rise
       played backward: she is seated on the sofa, as the play keeps her, before the picture goes: PLAY.md 2, v5.25) */
    /* (R42, 1 Dec 2026: her walk's end turn to the seat's facing takes 0.6 s and is let finish before she sits; her rise is
       played backward at its own pace from its standing moment, 3.45 s into it, to her settled seat at 1.15, the first
       0.35 s eased in from her rest: c_yfilm.js, her sit) */
    /* (R74: her turn to the seat 1.3 s, not 0.6, before she sits; her sitting eased to its stop over its last 0.35 s of take,
       which takes 0.7 s: c_yfilm.js, her sit) */
    T.sofaWalk = 4.6; T.sitTurn = 1.3; T.sofaSit = T.sofa + T.sofaWalk + T.sitTurn + 0.1; T.sitFrom = 3.45; T.sitTo = 1.15; T.sitBlend = 0.35; T.sitEase = 0.35;
    T.seated = T.sofaSit + (T.sitFrom - T.sitTo) + T.sitEase;
    /* (her weight lands as the take passes 2.2 s on its way back, 1.25 s after the sit begins; the sound's own peak 0.43 s in) */
    T.sofaGive = T.sofaSit + (T.sitFrom - 2.2) - 0.43;
    T.black = Math.max(T.inn + 14.0, T.seated + 0.7);          // black: the title over it
    T.end = T.black + 1.7;
    /* (M1's last sound is 57.9 s into it, its held unresolved chord: it comes in a little later than the plan's 3.5 s so the
       chord is still sounding as the picture goes, and goes down with it: v15.3) */
    T.m1 = Math.max(T.m1, T.black - 58.2);
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = OP51, F = stage.films.films.open;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(T.up, T.up + 1.2, 1, 0);                                              // (2.0: the picture comes up over 1.2 s)
    /* THE STREET: the coffee shop closing, a motorbike, the case over black; the row at blue hour; a bus; the fan above */
    sfx(0.0, 'u51bstreet', 0.55); sfx(19.4, 'u51bstreet', 0.5);               // (two of its 20 s, the second under the five-foot way's end)
    sfxFade(T.stair - 0.4, T.stair + 0.3, 'u51bstreet');
    sfx(T.moto, 'u51moto', 0.75);                                              // a motorbike passing, left to right (its pass at 1.4 s)
    sfx(T.o1, 'zv51o1', 1);                                                    // "Case four."
    sfx(T.o2, 'zv51o2', 1);                                                    // "A man asked us to come and see his colleague. He said she was not herself."
    sfx(T.m1, 'u51m1blue', 0.7);                                               // M1 "Blue Hour": solo khim, slow; strings from 8 s
    sfx(T.bus, 'u51busaway', 0.6);                                             // a bus pulling away, the air-brake's hiss
    sfx(T.fan - 0.76, 'u51fantick', 0.5);                                      // the fan's tick from her window above
    sfx(T.taxi - 0.29, 'u51taxiin', 0.8);                                      // the taxi's tyres on wet tarmac, its indicator
    /* HIS EYES ON THE FIVE-FOOT WAY: the taxi's door shut behind him and away; his steps; Marcus's line, his teacher's */
    sfx(T.door - 0.58, 'u51taxiout', 0.75);                                    // its door shut, and away up the street
    sfx(T.out - 0.25, 'u51walk', 0.55); sfxFade(T.mk1 - 0.4, T.mk1 + 0.2, 'u51walk');   // his steps out onto the tiles
    sfx(T.mk1 - 1.3, 'u51shoe', 0.32); sfx(T.mk1 - 0.75, 'u51shoe', 0.36);    // Marcus's two steps to meet them
    sfx(T.mk1, 'mk51o1', 1);                                                   // "Thank you for coming, Grandmaster. She said you can come up."
    sfx(T.ph1, 'ph51o1', 1);                                                   // "Show us the way."
    sfx(T.turn + 0.1, 'u51shoe', 0.34); sfx(T.turn + 0.45, 'u51shoe', 0.36);  // Marcus to the stair door
    sfx(T.turn + 0.3, 'u51shoe', 0.4); sfx(T.turn + 0.85, 'u51shoe', 0.44);   // and his own, after his teacher
    /* THE STAIR: the tube's hum, their steps on terrazzo, the flicker */
    sfx(T.stair - 0.1, 'u51bstair', 0.55);
    sfx(T.stair + 0.15, 'u51stair', 0.6); sfx(T.tube + 1.3, 'u51stair', 0.55);   // the climb (6 s each, the second after the stop)
    sfxFade(T.tube - 0.1, T.tube + 0.3, 'u51stair');                          // (they stop as the tube flickers: the first steps end)
    sfxFade(T.land - 0.35, T.land + 0.15, 'u51stair');                        // (the steps end as they stand at her door)
    sfx(T.tube, 'u51tube', 0.7);                                               // the tube flickers twice, its hum dropping out
    /* THE LANDING: two knocks, Marcus's line, the lock and the old hinge, Grace's line (his teacher says nothing: R21) */
    /* (R20, 30 Nov: no knock: a knock is a fist, so it is neither shown nor heard; Marcus calls her through her door) */
    sfx(T.mk2, 'mk51o2', 1);                                                   // "Grace? They're here."
    sfx(T.lock - 1.31, 'u51unlock', 0.7); sfx(T.lock + 0.1, 'u51hinge', 0.6);  // the lock; the door's old hinge as it opens
    sfx(T.gr1, 'gr51o1', 1);                                                   // "Come in. Sorry about the mess."
    sfxFade(T.inn - 0.6, T.inn + 0.2, 'u51bstair');
    /* INSIDE: her room's bed (the play's: the fan, the street below, a neighbour's TV) from the cut; the cloth shaken out;
       his thought; a gecko; M3's low note; her steps and the sofa's give, heard; the silence as her reflection turns */
    sfx(T.cloth - 0.61, 'u51cloth', 0.7);                                      // the cloth shaken out over the table
    sfx(T.o3, 'zv51o3', 1);                                                    // "She had let us in. But something kept turning her back to the door."
    sfx(T.gecko, 'u51gecko', 0.45);                                            // a gecko's chirp
    for (let i = 0; i < 7; i++) sfx(T.sofa + 0.45 + i * 0.6, 'u51tile', i ? 0.2 : 0.22);   // her steps, soft, to the sofa
    sfx(T.sofaGive, 'u51sofa', 0.55);                                         // the sofa's give as her weight lands
    fade(T.black, T.end - 0.25, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u51m1blue');                                // (the music goes down with the picture: v15.3)
    step(T.end, () => F.end());
    c.keepFade = true; c.endFade = 1;
  }

  /* THE KEEPSAKE (the plan's 9.2): from the room, into the breaking's brief */
  const KS51 = (() => {
    /* (R65, 1 Dec 2026: "When pho asks to see the item, no need to show grace trying to unzip her bag etc wasting time, just
       cut to the item being placed on the table after the zip sound." So: he asks; as he finishes, her eyes go to her bag
       and its zip is heard (u51zip: 1.76 s, its sound over by 1.3 and gone under -40 dB at 1.72, measured); the cut to the
       packet on the plate comes as it ends. The rest of the film is as it was, 8.1 s sooner: the old clock had 6 s for her
       hand to her bag and 5 more to the cut) */
    const ZIP = 1.72;
    const T = { hand: 0.0, k1: 0.8 };
    T.bag = T.k1 + SECS.ph51k1 + 0.15;                          // her eyes to her bag as his question ends
    T.pull = T.bag + 0.2;                                       // its zip from T.pull - 0.1
    T.place = T.pull - 0.1 + ZIP + 0.1;                         // the cut to the packet on the plate, the zip just done
    T.give = T.place - 0.3;
    T.onPlate = T.place + 1.35;                                 // the packet lies on the plate, slid off his fingers (c_yfilm.js KEEPSET1)
    /* (R76, 1 Dec 2026: "When the object from her bag is placed on the table, why is there such a long silence for that part as
       the camera looks at the object". The plate's insert kept its old 8 s after R65's cut, and the music under it, the room's
       two beds, sat too low to be heard: eight seconds of a still packet and nothing. Now the insert holds 2.4 s past the
       packet's landing, the pull (M3) beats under it from the cut and a low swell lands with the packet; the beats after it
       keep their own spacing (his teacher's turn, his word, the bowl lifted, the wax) but for the 1.5 s taken out before the
       wax: the film is 5.75 s shorter) */
    T.turn = T.onPlate + 2.4;
    Object.assign(T, { k2: T.turn + 1.0, lift: T.turn + 4.0 });
    T.k2 = Math.max(T.k2, T.k1 + SECS.ph51k1 + 0.4);
    /* (R88, 2 Dec 2026: "Before the see saw mini game starts, why was there 3 drop of water into the holy water bowl? Was that
       necessary? I think that part can be removed and go straight into the minigame". The three drops of wax let fall into
       the water from his teacher's candle, 7 s of the film before the seesaw, are cut: the bowl lifted into his hands as his
       teacher asks him to hold the water, his look down into it as the words end, and the seesaw's brief on that view. The
       film is 10.3 s shorter) */
    T.down = Math.max(T.lift + 2.4, T.k2 + SECS.ph51k2 + 0.8);    // his look down into the bowl in his hands
    T.end = T.down + 1.8;
    return T;
  })();
  function filmKeepsake(c, s, api) {
    const { tr, step, sfx, sfxFade, rawK, stage } = api, T = KS51, F = stage.films.films.keepsake;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    sfx(T.k1, 'ph51k1', 1);                                                    // "May I hold it? Only for a while."
    sfx(T.pull - 0.1, 'u51zip', 0.6);                                          // her bag's zip
    sfx(T.place - 0.05, 'u51plate', 0.6);                                     // the packet on the porcelain, at the cut to it (R35: no hand carries it in)
    sfx(T.place + 0.1, 'u51swell', 0.42);                                      // (R76) a low swell as it lies there: the thing she was given
    sfx(T.k2, 'ph51k2', 1);                                                    // "Hold the water. Whatever happens, keep it still."
    sfx(T.lift - 0.18, 'u51bowlup', 0.7);                                      // brass lifted off the cloth, the water's small slap
    /* (R77: the chant no longer begins in this film: it is the seesaw's, from its first surge's start: c_play.js RATANA.stanza) */
    /* (R88: no drops of wax, and so no hiss of them: u51wax retired) */
    /* (R81: M4 comes in from its loop, the breaking's own, which the play then carries: the 103 s piece decoded 40 MB for these
       4 s and was never heard again) */
    /* (R77/R73, R88: M4 rises under the bowl lifted into his hands as M2 goes, and hands over to the breaking's own) */
    sfx(T.lift + 0.2, 'u51m4loop', 0.45); sfxFade(T.end - 1.4, T.end - 0.1, 'u51m4loop');
    step(T.end, () => F.end());
    /* (it ends on its own view, the lens down into the bowl in his hands: the breaking begins there, PLAY.md 2) */
    c.keep.view = true;
  }

  /* THE CORD (the plan's 9.3): from the breaking, straight into home. Where a measured line runs past the plan's next
     second, the next waits for it (his teacher's two lines to Grace and Marcus are 5.37 and 4.41 s: the bottle at 47 s) */
  const CD51 = (() => {
    /* (R92, 2 Dec 2026: "After finishing the mini game there is a long delay of silence before the red cord from the object
       goes to the holy water bowl". The film opened on 8.6 s of the packet before its strand snapped, held there by the
       chant's last verse until R77 made the chant the seesaw's, ending with it: 8.6 s of a still packet and quiet music.
       The strand now snaps at 2.4 s and every moment after it comes 6.2 s sooner (the slow with it: c_yfilm.js CORD_SLOW1);
       M4's end, cut 6.2 s later (u51m4cord from 68.5 s), still lands its full stop on the snap) */
    const D = 6.2;
    /* (R94: the packet smoking is held a second longer than the wisp was, so the smoke is seen rising before the cut to
       Grace: every moment from her crying on is 5.2 s sooner than the old film's, the snap 6.2) */
    const D2 = D - 1.0;
    const T = { snap: 8.6 - D, cry: 12.0 - D2, c1: 15.0 - D2, phone: 24.0 - D2, z1: 29.0 - D2, wrap: 32.0 - D2, c2: 33.0 - D2 };
    /* (R93: "After pho says its alright its finished, the camera looks at grace for a long period of silence. Have grace say
       something during this period of silence." Her line in the quiet after his, as she cries, before her phone buzzes) */
    T.gr2 = T.c1 + SECS.ph51c1 + 1.2;                           // "It's quiet now. I feel like myself again."
    T.phone = Math.max(T.phone, T.gr2 + SECS.gr51c2 + 1.0);
    T.c3 = Math.max(37.5 - D2, T.c2 + SECS.ph51c2 + 0.35);      // "Don't let her meet him alone. A friend is medicine too."
    T.m1 = Math.max(41.0 - D2, T.c3 + SECS.ph51c3 + 0.3);       // "I won't. Thank you, Grandmaster."
    T.g1 = Math.max(43.0 - D2, T.m1 + SECS.mk51c1 + 0.25);      // "Thank you."
    /* (R89, 2 Dec 2026: "The part after pho says it is finished, his arms is contorted trying to pour the water or something,
       remove the animation. The filled jar can just float up in the user's view while pho looks at the player." No pour and
       no cork now: at T.pour the bowl goes down out of his view onto the cloth; the jar, filled, floats up into it while his
       teacher looks at him) */
    T.pour = Math.max(44.0 - D2, T.g1 + SECS.gr51c1 + 0.3);     // the bowl set down out of his view
    T.give = T.pour + 1.4;                                      // the filled jar floats up into his view
    T.c4 = T.give + 0.4;                                        // "For your altar."
    T.take = T.give + 1.3;                                      // the jar held before him
    T.c5 = T.c4 + SECS.ph51c4 + 0.45;                           // "You held it well."
    T.wrist = T.c5 + SECS.ph51c5 + 0.3;                         // his look drops to his wrist for 1.5 s
    T.z2 = T.wrist;                                             // "My part was small. I only held the water."
    T.black = Math.max(T.z2 + SECS.zv51c2 + 0.5, T.wrist + 3.45);   // (after his look is back on his teacher: 1.2 s down, 1.0 held, 1.2 back)
    T.end = T.black + 1.1;
    return T;
  })();
  function filmCord(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = CD51, F = stage.films.films.cord;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    /* (the chant's last verse is the play's, let go before this film began: its last word at about 8 s) */
    /* (R66: and whatever of it is left is stopped as the strand snaps, long before his first word at T.c1: it never sounds
       over his voice) */
    step(T.snap, () => { const ch = stage && stage.chant; if (ch && ch.state && ch.state().on && ch.stop) ch.stop(); });
    sfx(T.snap - 0.6, 'u51vison', 0.55);                                     // Spirit Vision forced open as the strand goes
    sfx(T.snap - 0.86, 'u51snap', 0.85);                                       // a taut string snapping (its reverse swell before it)
    /* (R94, 2 Dec 2026: "Instead of showing the red cord from the object going to the holy water bowl, why not show the
       object sizzling up with smoke rising up from it, to illustrate it being neutralized, with screaming sounds coming from
       the object". No wisp, so no whoosh toward him and no glassy ring at his wrist (u51wrist retired): the packet sizzles
       as the strand goes (u51sizzle, its hit at 0.15 s) and a thin scream comes out of it (u51scream, its hit at 0.92 s,
       its peak a second after the snap), the smoke rising from it: c_yfilm.js cordSmoke1) */
    sfx(T.snap + 0.05 - 0.15, 'u51sizzle', 0.75);                              // the packet sizzling
    sfx(T.snap + 1.0 - 0.92, 'u51scream', 0.62);                               // a thin scream out of it
    sfx(T.snap + 2.7, 'u51visoff', 0.45);
    /* (R68: M4's end, as the plan's 9.3 has it and it never sounded: its third surge under the last of the chant, the snap's full
       stop on the strand's (8.6 s), 1.5 s of silence, the warm chord at 10.2 s and its resolution under the words after; it
       takes over from the breaking's loop of M4, which the film lets go, fading in over its first 2 s) */
    sfx(0, 'u51m4cord', 0.5); sfxFade(T.black, T.end - 0.15, 'u51m4cord');
    sfx(T.c1, 'ph51c1', 1);                                                    // "It's alright. It's finished."
    sfx(T.gr2, 'gr51c2', 1);                                                   // (R93) "It's quiet now. I feel like myself again."
    sfx(T.phone, 'u51buzz', 0.55); sfx(T.phone + 0.85, 'u51buzz', 0.55); sfx(T.phone + 1.7, 'u51buzz', 0.5);   // her phone's vibration
    sfx(T.phone + 3.0 - 0.07, 'u51facedown', 0.6);                             // face down
    sfx(T.z1, 'zv51c1', 1);                                                    // "For the first time all evening, she let it ring."
    sfx(T.wrap + 0.6 - 0.4, 'u51fold', 0.55);                                  // cloth folded
    sfx(T.c2, 'ph51c2', 1);                                                    // "Rest tonight. Tomorrow, stay close to people who listen to you."
    sfx(T.c3, 'ph51c3', 1);                                                    // "Don't let her meet him alone. A friend is medicine too."
    sfx(T.m1 - 1.6, 'u51knot', 0.45);                                          // the thread wound and knotted
    sfx(T.m1, 'mk51c1', 1);                                                    // "I won't. Thank you, Grandmaster."
    sfx(T.g1, 'gr51c1', 1);                                                    // "Thank you."
    /* (R89: no pour and no cork, so no trickle and no cork's pop: u51cork retired) */
    sfx(T.c4, 'ph51c4', 1);                                                    // "For your altar."
    sfx(T.c5, 'ph51c5', 1);                                                    // "You held it well."
    sfx(T.z2, 'zv51c2', 1);                                                    // "My part was small. I only held the water."
    fade(T.black, T.end - 0.15, 0, 1);
    step(T.end, () => F.end());
    c.keepFade = true; c.endFade = 1; c.keep.view = true;
  }

  /* HOME (the plan's 9.4; 11:52 PM): from the cord's black, into three o'clock in bed */
  const HM51 = (() => {
    /* (27 Nov, measured: the walk in from his door to his altar takes 3.9 s at a walk, so the altar's moments are a little
       after the plan's; the altar to the table is a cut, and waking a slow roll of his head on the pillow: the clock, then
       the room where he will get up) */
    const T = { m5: 0.5, card: 6.2, lock: 6.6, door: 7.0, walkIn: 7.9, altar: 11.8, setb: 12.9, palms: 14.5, table0: 17.2, phone: 18.1, charge: 19.2, keys: 21.0,
                bed: 24.0, shower: 24.0, showerOff: 30.0, sit: 30.4, lie: 33.0, clock: 36.0, close: 42.0, h1: 43.0, tick: 47.0, press: 48.0, open: 51.5 };
    /* (R103: the shower seen from under it, 6.4 s where the bathroom's door was seen for 4.4: everything after it 2 s later) */
    T.h1 = Math.max(T.h1, T.close + 0.8);
    T.cut = T.open;
    T.end = T.open + 6.9;                                       // the ceiling held, the clock read (3:00), the ceiling again, and the room: where play begins
    return T;
  })();
  function filmHome(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = HM51, F = stage.films.films.home;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, 0.9, 1, 0);                                                        // (from the cord's black)
    sfx(0.0, 'u51bcorr', 0.55);                                                // the corridor's hush, the air vents
    sfx(0.1, 'u51tilestep', 0.6); sfx(3.9, 'u51tilestep', 0.5); sfxFade(5.3, 5.9, 'u51tilestep');   // his steps on the corridor's tiles, to his door (R98)
    sfx(T.m5, 'u51m5city', 0.7);                                               // M5 "Night City": an electric piano, two chords, a pad
    sfx(2.6, 'u51liftfar', 0.3);                                               // a lift's motor far off
    sfx(T.card - 0.36, 'u51keycard', 0.7);                                     // the reader's beep
    sfx(T.lock - 0.49, 'u51clunk', 0.7);                                       // the lock's clunk
    sfx(T.door - 0.31, 'u51door', 0.6);                                        // the door
    sfxFade(T.door + 1.0, T.door + 2.6, 'u51bcorr');
    for (let i = 0; i < 7; i++) sfx(T.walkIn + 0.2 + i * 0.55, 'u51tile', 0.2);   // his steps in, soft on his floor (shoes left at the door)
    sfx(T.setb - 0.05, 'u51setglass', 0.6);                                    // glass on wood
    sfx(T.palms - 0.38, 'u51palms', 0.55);                                     // his palms meeting
    sfx(T.table0 + 0.1, 'u51tile', 0.2); sfx(T.table0 + 0.65, 'u51tile', 0.18);   // the last two steps to his table
    sfx(T.charge - 0.18, 'u51charger', 0.55);                                  // the charger's chirp
    sfx(T.keys - 0.05, 'u51keys', 0.5);                                        // the keys in a bowl
    sfx(T.shower, 'u51showerin', 0.62); sfxFade(T.showerOff - 0.1, T.showerOff + 0.3, 'u51showerin');   // (R103: the water on him, from under it)
    sfx(T.shower, 'u51shower', 0.3); sfxFade(T.showerOff - 0.1, T.showerOff + 0.25, 'u51shower');        // (and the room's running water under it)
    sfx(T.showerOff, 'u51showeroff', 0.6);                                     // the shower off
    sfx(T.lie + 0.6 - 0.17, 'u51liedown', 0.6);                                // the bed
    sfx(T.clock, 'u51clock', 0.55);                                            // the clock's soft tick
    sfx(T.h1, 'zv51h1', 1);                                                    // "Everyone thought that was the end of it."
    sfx(T.tick, 'u51clock', 0.5);                                              // a clock ticking
    sfx(T.press, 'u51press', 0.55);                                            // the pressure's tone, rising very low
    sfxFade(T.open - 0.05, T.open + 0.05, 'u51press'); sfxFade(T.open - 0.05, T.open + 0.05, 'u51clock');   // cut to silence as his eyes open
    sfx(T.open + 1.0, 'u51clock', 0.45);                                       // the clock again, in the silence
    step(T.end, () => F.end());
    /* (it ends on its own view, lying in bed: three o'clock begins there, PLAY.md 2) */
    c.keep.view = true;
  }

  /* THE MODELS ONLY THESE FILMS USE (declared, v17.4), asked for with the chapter's own: Grandmaster Pho standing (episode 4
     chapter 5's copy of his body with finger bones). The taxi's driver (p5collector) was the second until R96 (8 Dec 2026):
     the taxi is no longer seen in the opening, so he is neither loaded nor declared */
  for (const k of ['p5pho']) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, {
    p5pho: "Grandmaster Pho STANDING, episode 4 chapter 5's copy of his body with finger bones on his right hand (R26), his own takes and look D: on the five-foot way, the stair and her landing in the opening (FILMS-2 stands him at the dawn with it)" });

  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; and his R109 of this chapter: "Im not talking about
     changing things but improving whats there"; docs/V35.0-E5C1.md 2): the engine's hundred-and-eleventh seam (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. NO COLOUR IS LAID WHERE GRANDMASTER PHO STANDS ('plain': the
     soft focus alone): his look is Chad's own. Small under the opening; in her room smaller; his own flat freer, until he lies down; the call at three the least steady, and as his teacher speaks it steadies with him; in the circle, with the chant, NOTHING moves; the dawn is calm.
     TWO PICTURES ARE ADDED to the evening on the sofa (twelve seconds and twelve of one still picture, her face in it as small as a thumbnail): her face as she says "It's quiet now. I feel like myself again."; and, the nearest picture of the evening, her face as the telephone she has turned down goes on ringing in her and she lets it */
  const LIFE51 = (() => {
    const O = OP51, K = KS51, C = CD51, H = HM51, none = { hand: 0, float: 0, place: 0, focus: null }, room = (hand) => ({ hand, float: 1, focus: true, place: 6, look: 'plain' });
    /* an ending: his own call (it is at its least steady before his teacher answers), the walk, the circle, the dawn. Its pictures at the door and across the table stand a hand's breadth over his teacher's hands (R17), so no lens there turns to place a face */
    const end = (E) => ({ hand: 1, float: 1, focus: true, place: 0, look: 'plain', at: [[E.connect, { hand: 0.8 }], [E.b0, { hand: 0.6 }], [E.bar.sit0, none], [E.dawn.d0, { hand: 0.4 }]] });
    return {
      intro: Object.assign(room(0.6), { place: 0, at: [[0, { hand: 0.25, float: 0, place: 0, focus: null }], [O.out, {}], [O.inn, { hand: 0.45, focus: null }], [O.turnG, { hand: 0.3, focus: null }]] }),
      keepsake: Object.assign(room(0.5), { at: [[K.place - 0.1, { hand: 0.3, place: 0, focus: null }], [K.turn, { place: 0 }], [K.lift, { hand: 0.3, place: 0 }], [K.down, none]] }),
      cord: Object.assign(room(0.4), { cut: [[C.gr2 - 0.2, C.gr2 + SECS.gr51c2 + 0.5, { on: 'grace', size: [0.27, 0.32], side: [62, -42], up: 0.15, at: ['right', 'left'] }], [C.z1 + 0.15, C.z1 + SECS.zv51c1 + 0.35, { on: 'grace', size: [0.33, 0.39] }]],
        at: [[0, { hand: 0.25, float: 0, place: 0, focus: null }], [C.cry, {}], [C.phone, { hand: 0.25, place: 0, focus: null }], [C.phone + 2.45, {}], [C.pour, { hand: 0.35, place: 0 }]].concat([[C.gr2 - 0.2, C.gr2 + SECS.gr51c2 + 0.5], [C.z1 + 0.15, C.z1 + SECS.zv51c1 + 0.35]].flatMap(([a, b]) => [[a, { focus: [[0, { on: 'grace', k: 1, blur: 2.4 }]] }], [b, {}]])).sort((a, b) => a[0] - b[0]) }),      // (in her two pictures the room behind her is a little softer than in his own eyes')
      home: { hand: 0.8, float: 1, look: 'film', at: [[H.table0, { hand: 0.5 }], [H.sit, { hand: 0.45 }], [H.lie, { hand: 0.3 }], [H.clock, { hand: 0.2, float: 0 }], [H.clock + 6, { hand: 0, float: 0 }]] },
      endA: end(EN2.A), endB: end(EN2.B), endC: end(EN2.C), endD: end(EN2.D)
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c1 = Object.assign(DATA, {
    build,
    intro,
    films: { keepsake: filmKeepsake, cord: filmCord, home: filmHome },
    filmLife: LIFE51,
    scenes: [scCall, scWait, scPill, scSeek]
  });
})();
