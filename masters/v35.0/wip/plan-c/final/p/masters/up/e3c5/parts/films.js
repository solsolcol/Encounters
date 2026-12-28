  /* ============================================================== THE FILMS
     Stubs until CP9 (the opening film and the home film), CP5 (the counter's films M and K) and CP7 (the three
     possessions). Each begins and ends as it will: the opening film on black and back to it (the v4.6 law, the card
     over its black); a film from play out of the picture into black, its black handed to the kit's fade (v21.0). */
  /* THE OPENING FILM · "Closing Time" (§4.0a, CP9): every picture from stage.introF's frame(t); this holds its cues, its
     fades and the one track that calls it. It begins on black and ends on it, the chapter card over that black (the v4.6
     law: keepFade). Every cue literal (the CUE_RE law), its times at file scope (CP7's law) */
  function introFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api;
    const F = stage.introF;
    c.keepFade = true;
    c.endFade = 1;
    fade(0, 0, 1, 1);
    tr(0, OFT.end, (k, t) => F.frame(t, api), rawK);
    sfx(0.2, 'k5mall', 0.5);                             // the mall's hush after hours
    sfx(0.9, 'k5shutter', 0.22);                         // a shutter rolling down, far off
    fade(OFT.o1, OFT.o1 + 1.4, 1, 0);                    // O1 · up on the corridor
    sfx(OFT.o1, 'k5open', 0.34);                         // (v24.3: the corridor at closing — sparse khim and strings, warming as the door opens)
    sfxFade(OFT.black0, OFT.end - 0.05, 'k5open');
    sfx(OFT.o1, 'k5steps', 0.4);                         // his own steps on the corridor's tiles, out of the lift lobby to the light
    sfx(OFT.o1 + 3.9, 'k5steps', 0.4);                   // (CP13: the take's footfalls are its first 3.75 s of 6.0, and the walk
    sfx(OFT.o1 + 7.8, 'k5steps', 0.4);                   //  is 11 — a fresh take every 3.9 s carries him to the glass)
    sfx(OFT.line, 'z5pro1', 1);                          // "While I was still searching for answers... I began keeping Kumanthong."
    sfx(OFT.sh0, 'k5shutter', 0.5);                      // the grocer's, rolling down as he passes
    sfxFade(OFT.o2 - 1.6, OFT.o2 + 0.1, 'k5steps');      // and they go as he slows, and stop where he stops (CP13: he eases to a stop now)
    /* (CP13: the owner beckons him in — his hand and a nod, posed by the film's clock in stage.introF's frame) */
    sfx(OFT.open, 'k5shopbell', 0.6);                    // the door's bell as it opens
    fade(OFT.black0, OFT.black1, 0, 1);
    step(OFT.end, () => F.end());
  }
  function playFilm(c, api) {                  // the shape every film from play keeps (CP5, CP7, CP9 fill each)
    const { step, fade } = api;
    c.keepFade = true;                         // its last black is handed to the kit's fade: the next world lifts it
    c.endFade = 1;
    fade(0, 0.6, 0, 1);
    step(1.2, () => {});
  }
  /* FILM M · "Where They Came From" (§4.0b, CP5): from his glass to the temple hall where the three were given a home, and
     back — every picture from stage.madeF's frame(t); this holds only its cues, its fades and the one track that calls it.
     ow5monk runs under all of it; the monk's chant low under the hall; its last black is handed to the kit's fade and the
     counter lifts it. Every cue is literal (the CUE_RE law), so the engine warms it before the film can start. */
  function madeFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api;
    const MF = stage.madeF, T = MFT;
    c.keepFade = true;
    c.endFade = 1;
    tr(0, T.end, (k, t) => MF.frame(t, api), rawK);
    sfx(0.8, 'ow5monk', 1);                              // "Small ones who passed on young, with nowhere to go yet..."
    step(0.8, () => stage.ownerTalk(2.2));               // (his first words at the counter, before the lens leaves it)
    fade(T.b1, T.m2 - 0.1, 0, 1);                        // into black
    fade(T.m2 + 0.1, T.m2 + 1.3, 1, 0);                  // M2 · the hall at night
    sfx(T.m2 + 0.2, 'k5chantlow', 0.5);                  // the monk chanting low
    sfxFade(T.b2, T.end - 0.4, 'k5chantlow');
    sfx(T.m2, 'k5madeM', 0.18);                          // (v24.3, L3-8: a reverent pad that HOLDS through the hall and his face — the
    sfxFade(T.b2, T.end - 0.4, 'k5madeM');               //  chant dies 9 s in; the hall's night is World M's bed, mixBeds)
    fade(T.b2, T.b2 + 1.6, 0, 1);                        // and black, which the counter lifts
    step(T.end, () => MF.end());
  }
  /* FILM K · "The Card" (§4.0b, CP5): the card on his glass, read down line by line; then his face, and what he asks of the
     one who takes them home — every picture from stage.cardF's frame(t); its lines on his talking take */
  function cardFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api;
    const KF = stage.cardF, T = KFT;
    c.keepFade = true;
    c.endFade = 1;
    tr(0, T.end, (k, t) => KF.frame(t, api), rawK);
    sfx(T.k2 + 0.3, 'k5pen', 0.45);                      // the last stroke of his pen, as the lens arrives on the card
    /* (CP13, the sound lens: the twelve seconds the card is READ were the shop's room tone and nothing else. The
       lullaby's theme — the home film's, under the weeks the card is about — comes in softly under the reading, and
       goes as he looks up, before the owner speaks) */
    sfx(T.k2 + 0.9, 'k5theme', 0.32);
    sfxFade(T.k3 - 0.4, T.k3 + 0.9, 'k5theme');
    sfx(T.k3 + 0.9, 'k5vowtheme', 0.19);                 // (v24.3: under the three asks — 48 s that had no music under the chapter's purpose)
    sfxFade(T.end - 1.0, T.end - 0.1, 'k5vowtheme');
    sfx(T.k3 + 0.6, 'ow5never', 1);                      // "But listen, ah. Never keep them for greed..."  (10.7 s)
    step(T.k3 + 0.6, () => stage.ownerTalk(10.4));
    sfx(T.k3 + 11.6, 'ow5wrong', 1);                     // "And never ask them to do anything wrong..."  (9.4 s since v24.7's cut)
    step(T.k3 + 11.6, () => stage.ownerTalk(9.1));
    sfx(T.k3 + 21.3, 'ow5promise', 1);                   // "Every day you look after them... Can or not?"  (17.0 s since v24.7's cut)
    step(T.k3 + 21.3, () => stage.ownerTalk(16.7));
    fade(T.end - 1.0, T.end - 0.1, 0, 1);
    step(T.end, () => KF.end());
  }
  /* THE HOME FILM · "Every Day" (§4.0c, CP9): every picture from stage.homeF's frame(t); this holds its cues, its fades and
     the one track. It begins on the counter's black (the kit hands it over) and its last black is handed to the kit's
     fade: PLAY I lifts it. Cues literal, times at file scope */
  function homeFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api;
    const F = stage.homeF;
    c.keepFade = true;
    c.endFade = 1;
    fade(0, 0, 1, 1);
    tr(0, HFT.end, (k, t) => F.frame(t, api), rawK);
    fade(0.2, 1.0, 1, 0);                                // up on the flat's corridor and his door
    sfx(0.3, 'k5home', 0.5);                             // (v24.3: the box's phrase alone, then khim and strings through the weeks, thinning
    sfxFade(HFT.black0, HFT.end - 0.05, 'k5home');       //  back to the box alone — the first 13 s had no music; k5theme stays in film K)
    sfx(HFT.open, 'k5door', 0.45);                       // the door
    sfx(HFT.lamp, 'k5switch', 0.8);                      // the lamp
    fade(HFT.ins - 0.25, HFT.ins, 0, 1); fade(HFT.ins, HFT.ins + 0.3, 1, 0);   // (a cut through black to the inserts)
    sfx(HFT.ins + 0.4, 'z5pro2', 1);                     // "I saw it as another way of making merit... and showing compassion."
    sfx(HFT.ins + 0.5, 'k5unwrap', 0.4);
    sfx(HFT.ins + 0.5, 'k5figset', 0.35); sfx(HFT.ins + 1.1, 'k5figset', 0.35); sfx(HFT.ins + 1.7, 'k5figset', 0.35);
    sfx(HFT.ins2 + 0.3, 'k5set', 0.6);                   // the box set down
    sfx(HFT.ins3 + 0.4, 'k5set', 0.6);                   // the first drink
    sfx(HFT.ins4 + 0.3, 'k5flick', 0.4); sfx(HFT.ins4 + 0.6, 'k5catch', 0.7);
    fade(HFT.h2 - 0.3, HFT.h2, 0, 1); fade(HFT.h2, HFT.h2 + 0.5, 1, 0);       // H2 · the weeks
    sfx(HFT.h2 + 1.0, 'z5pro3', 1);                      // "So I took them home... and made offerings to them, every day."
    sfx(HFT.h2 + 10.0, 'k5rain', 0.8);                   // rain once (v24.3, L3-10: in the gap after his line, where it can be heard —
    sfx(HFT.h2 + 12.5, 'k5koel', 0.35);                  //  under it the duck took the rain to −53 dBFS); a koel at a dawn
    fade(HFT.h3 - 0.3, HFT.h3, 0, 1); fade(HFT.h3, HFT.h3 + 0.6, 1, 0);       // H3 · tonight
    sfx(HFT.h3 + 0.4, 'k5door', 0.45);
    sfx(HFT.h3 + 1.2, 'z5pro4', 1);                      // "Then one night, after everything else I had been through... I wanted to know something."  (CP12: 6.7 s, inside the film)
    sfx(HFT.bag + 0.15, 'k5bag', 0.4);                   // the shop's bag set on the desk (CP13: as it lands, in its insert)
    sfx(HFT.lamp2, 'k5switch', 0.8);                     // the lamp on their faces
    fade(HFT.black0, HFT.black0 + 1.0, 0, 1);            // black, handed to play
    step(HFT.end, () => F.end());
  }
  /* POSSESSION 1 · THE RED ONE (§4.4, CP7): every picture from stage.redF's frame(t); this holds its cues (literal, the
     CUE_RE law), its STAMP (the player's three taps: a craft event the film runs on through; untapped, he stamps by
     himself) and its lines. Begins on the yield's last frame (no black); ends on his own view on the mat, handed back to
     play. */
  function redFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage, event } = api;
    const F = stage.redF, T = RFT, W = stage.W;
    c.keepFade = true;
    c.endFade = 0;
    tr(0, T.end, (k, t) => F.frame(t, api), rawK);
    sfx(0.0, 'k5rise', 0.6);                                 // the double rising off its base
    sfx(T.contact, 'k5enter', 0.7);                          // a soft swell, a child's breath of a laugh
    sfx(T.stand, 'k5red', 0.5);                              // the bossy motif: toy drum, ching, klong yao
    sfx(T.stand + 0.2, 'z5b1', 1);                           // "Mine! These are all MINE!"
    event(T.stamp, { kind: 'craft', label: W.titleStamp, steps: [{ g: 'tap', n: 3, word: W.craftStamp }],
                     at: { sx: 0.5, sy: 0.74 }, onProgress: (si, k) => stage.redStampTo(Math.round(k * 3)) });
    step(T.stamp + 2.5, () => stage.redStampAuto(0));          // untapped for 2.5 s, he stamps by himself
    step(T.stamp + 2.95, () => stage.redStampAuto(1));
    step(T.stamp + 3.4, () => stage.redStampAuto(2));
    step(T.march - 0.05, () => stage.redStampEnd());          // (the march: the stamp's moment is over)
    sfx(T.march, 'z5b2', 1);                                 // "Nobody touches my things! Nobody!"
    sfx(T.desk + 0.6, 'k5thud', 0.6);                        // the carton hits the floor
    sfx(T.grab + 1.0, 'k5slurp', 0.6);
    sfx(T.slam, 'k5slam', 0.7);
    sfx(T.slam + 0.05, 'k5rattle', 0.5);
    sfx(T.slam + 0.3, 'z5b3', 1);                            // "More! I want MORE!"
    sfx(T.flop + 0.5, 'k5bump', 0.6);
    sfxFade(T.flop, T.flop + 1.0, 'k5red');                  // (v24.3, L3-9: the march falls away under his small line, as the plan has it,
    sfx(T.flop + 1.05, 'k5stamp', 0.22);                     //  leaving one small stamp)
    sfx(T.flop + 1.2, 'z5b4', 1);                            // "...They didn't want me any more."
    sfx(T.leave, 'k5leave', 0.6);
    sfx(T.self, 'z5back1', 1);                               // "That wasn't me... That was him."
    sfx(T.self + 3.5, 'z5back1b', 1);                        // "He wasn't angry. He just wanted someone to want him."
    sfx(T.end - 2.6, 'z5again1', 1);                         // "...One more."  (CP12: 0.35 s after the line before, measured)
    step(T.end, () => F.end());
  }
  /* POSSESSION 2 · THE SHY ONE (§4.4, CP7): stage.shyF's pictures; its PEEK (the fingers parting by themselves since
     v24.7 — it was a craft slide the player dragged) and its lines. */
  function shyFilm(c, s, api) {
    const { tr, step, sfx, fade, rawK, stage } = api;
    const F = stage.shyF, T = SFT;
    c.keepFade = true;
    /* (CP13, the films lens: it handed play a different view and eye height with no black between — on the floor by the
       desk, turned to the little one — so it ends on a short black, after his last line, which the kit's fade lifts) */
    c.endFade = 1;
    fade(T.end - 0.55, T.end - 0.05, 0, 1);
    tr(0, T.end, (k, t) => F.frame(t, api), rawK);
    sfx(0.2, 'k5scurry', 0.6);
    sfx(1.3, 'k5giggle', 0.5);                               // behind him, a child who wants to be found
    sfx(T.contact, 'k5enter2', 0.6);
    sfx(T.peek0, 'k5shy', 0.45);                             // the music box and a plucked khim
    sfx(T.peek0 + 0.2, 'z5s1', 1);                           // "Hehe... you can't see me..."
    /* (v24.7: PEEK-A-BOO plays by itself — stage.shyF draws the fingers parting, closing and parting again wider,
       shyGapAt — its peek and its giggle here) */
    sfx(T.peek + 0.35, 'k5peek', 0.4);                       // the first peek through the fingers
    sfx(T.peek + 2.0, 'k5giggle', 0.38);                     // and the second, wider, with a giggle
    sfx(T.scuttle, 'k5scuttle', 0.6);
    sfx(T.scuttle + 0.6, 'z5s2', 1);                         // "Shhh... hide... hide..."
    sfx(T.coin, 'k5coin', 0.5);
    sfx(T.coin + 0.6, 'z5s3', 1);                            // "Mine... my secret..."
    sfx(T.wait - 1.6, 'k5giggle', 0.32);                     // (CP9) under the desk, a smaller giggle: the wait is his game
    sfx(T.wait + 0.4, 'z5s4', 1);                            // "Come and find me... ...Nobody ever comes."
    sfx(T.leave, 'k5leave2', 0.5);
    sfx(T.bonk, 'k5bonk', 0.7);
    sfx(T.bonk + 0.15, 'z5back2', 1);                        // "Ow—!"
    sfx(T.out, 'k5scuttle', 0.35);                           // (CP9) and he crawls out from under it, himself
    sfx(T.out + 1.0, 'z5back2b', 1);                         // "I was hiding under my own desk... waiting for someone to find me."
    sfx(T.little, 'k5bells', 0.35);
    sfx(T.little + 1.4, 'z5again2', 1);                      // "One more. Just one more."  (CP12: 0.3 s after the line before, measured)
    step(T.end, () => F.end());
  }
  /* POSSESSION 3 · THE LITTLE ONE, and COME BACK (§4.4–§4.5, CP7): stage.littleF's pictures to the surface; then COME
     BACK, played on the film's own clock since v24.7 (it was a surface event the film waited on); then the surfacing. */
  function littleFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api;
    const F = stage.littleF, T = LFT;
    c.keepFade = true;
    c.endFade = 1;                                           // (CP13: as the shy one's — the surfacing ends on a short black, the aftermath by the bed lifts out of it)
    tr(0, T.come, (k, t) => F.frame(t, api), rawK);
    sfx(0.0, 'k5bells', 0.45);
    /* (the water under him is a bed now — mixBeds, while his light is the little one's — CP11) */
    sfx(T.rise + 0.4, 'k5hair', 0.35);
    sfx(T.into, 'k5lonely', 0.5);                            // the lullaby on khlui and bowed saw u, tender
    sfx(T.l1, 'z5l1', 1);                                    // "Everyone goes away..."
    sfx(T.l2, 'z5l2', 1);                                    // "You won't go... right?"
    sfx(T.tears, 'z5sob', 1);
    sfx(T.tears + 3.3, 'z5l3', 1);                           // "Stay... stay with me..."  (CP12: after the sob, 3.0 s)
    sfx(T.tick, 'k5tick', 0.8);
    sfx(T.out, 'k5bells', 0.3);
    sfx(T.out + 0.6, 'z5out', 1);                            // "His incense had burnt out... but he held on to me..."
    sfx(T.come - 2.6, 'z5come', 1);                          // "I'm sorry... I have to go back..." (said into the climb: 3.68 s, so it is
                                                             //  done 1.08 s in, before the first pull at 1.5 — v24.7)
    /* (v24.3, L3-1: COME BACK's music is a loop — k5climbloop, following his climb in mixBeds.
       v24.7, Chad: "For the last kumanthong with long hair, there is also no need for that minigame that drags the slider
       up." — COME BACK PLAYS: the water, the light above, his light below and the little one's beside it; twice the bells
       ring and the little one's hold takes him down a little; then he rises, the little one letting go, to the light —
       stage.comeClimb at the film's clock, LFT.climb long, and the surfacing after it as before) */
    step(T.come - 0.1, () => stage.comeBegin());
    tr(T.come, T.come + T.climb, (k, t) => stage.comeClimb(t - T.come), rawK);
    sfx(T.come + T.pull1, 'k5pull', 0.45); sfx(T.come + T.pull1, 'k5bells', 0.3);   // the bells ring, and he is held
    sfx(T.come + T.pull2, 'k5pull', 0.45); sfx(T.come + T.pull2, 'k5bells', 0.3);
    const up = T.come + T.climb;
    step(up + 0.2, () => stage.surfaceStart());
    sfx(up + 0.25, 'k5surface', 0.8);
    sfx(up + 0.5, 'z5gasp', 1);
    tr(up + 0.2, up + 5.8, (k, t) => stage.surfaceFrame(t - up - 0.2, api), rawK);   // (CP12: 4.2 → 5.8, the gasp's 5.07 s inside it)
    fade(up + 5.25, up + 5.75, 0, 1);
    step(up + 5.8, () => F.end());
  }

