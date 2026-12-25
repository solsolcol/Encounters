  /* ============================================================ THE ENDINGS (CP8, §4.8) AND THE EPILOGUE (§4.9)
     Each scene holds its cues and its fades; the one track that draws it is the stage's ending controller at the
     scene's clock (stage.endT — chapter 4's shape), so a skip lands on the frame the clock says. The lines run in the
     plan's order, each after the one before has ended (their SECS are estimates until CP11 records them); every gap is
     held by a sound with a reason (v21.30). The epilogue is the same in every ending, from END[k].epi. The card lies
     over the counter the epilogue began on, the black clearing under it (keep.view, endFade). */
  function endScene(c, api, k, cues) {
    const { tr, step, rawK, stage } = api;
    const T = END[k];
    step(0, () => stage.endT.begin(k, api));
    tr(0, T.end, (kk, t) => stage.endT.frame(k, t, api), rawK);
    cues(T);
    epiCues(api, T.epi);
    step(T.end, () => { api.handsRoot.visible = true; });
    c.endFade = 1;
    c.keep.view = true;
  }
  /* THE EPILOGUE's sound and its blacks: the counter fades up as the lullaby rises; his first line over the three; the
     case file's own last words over his shop, drawn back from and left behind (v24.7: they were said over black); the
     black at the very end */
  function epiCues(api, e) {
    const { sfx, fade } = api;
    fade(e, e + 1.4, 1, 0);
    sfx(e + 0.2, 'k5epi', 0.7);                              // the lullaby, in full (the episode's closing music)
    sfx(e + 1.5, 'z5epi0', 1);                               // "They were never something to fear..."  (→ ~10.5)
    sfx(e + 14.5, 'z5epi1', 1);                              // "Looking back today, I can see clearly how dangerous..."  (→ 22.7)
    sfx(e + 23.4, 'z5epi2', 1);                              // "Some lessons are only learned by living them."  (→ 25.7)
    sfx(e + 26.6, 'z5epi3', 1);                              // "This is the one experiment I would tell everybody never to repeat."  (→ 30.5)
    fade(e + EPI.fade0, e + EPI.fade1, 0, 1);                // (v24.7: the black at the very end — it was at 12.8, under all three lines)
  }
  /* A · STAY WITH THEM (worst): pity without a boundary, told in his body */
  function scStay(c, s, api) {
    const { sfx, sfxFade, fade } = api;
    endScene(c, api, 'A', (T) => {
      sfx(0.3, 'z5A1', 1);                                   // "He asked me to stay... Tomorrow night, I will."  (→ ~3.7)
      sfx(T.a1, 'k5driftA', 0.27);                           // (v24.3: time slipping away — a slow phrase and a thinning drone, never scary;
      sfxFade(T.a6d + 0.5, T.a7, 'k5driftA');                //  50.8 s of this ending had no music; it hands over to the box)
      fade(T.a1 - 0.25, T.a1, 0, 1); fade(T.a1, T.a1 + 0.35, 1, 0);          // (a cut through black: night two)
      sfx(T.a1 + 0.15, 'k5flick', 0.35);                     // the lighter
      sfx(T.a1 + 0.9, 'k5enter', 0.45);                      // the blue, from the edges of sight
      fade(T.a2 - 0.3, T.a2, 0, 1); fade(T.a2, T.a2 + 0.6, 1, 0);
      sfx(T.a2 + 1.0, 'k5koel', 0.35);                       // a koel outside, the first bird
      sfx(9.0, 'z5A2', 1);                                   // "Every night, it was easier to go..."  (→ ~11.8)
      sfx(T.a3 + 0.5, 'k5doorbell', 0.32);                   // the flat's doorbell, far off through the door; nobody answers
      sfx(T.a3 + 1.6, 'k5doorbell', 0.28);
      fade(T.a4 - 0.3, T.a4, 0, 1); fade(T.a4, T.a4 + 0.4, 1, 0);
      sfx(T.a4 + 0.1, 'k5enter2', 0.4);                      // the amber, the shy one's
      sfx(T.a4 + 0.6, 'k5buzz', 0.45);                       // his phone on the boards
      sfx(T.a4 + 1.7, 'k5buzz', 0.4);                        // (v24.3, L3-11: both before her voicemail — the second buzzed on her first word)
      sfx(T.vm, 'ma5vm', 1);                                 // "Boy... why you never pick up?..."  (→ ~25.5)
      sfx(25.8, 'z5A3', 1);                                  // "...and harder to come back."  (→ ~28.0)
      fade(T.a5 - 0.4, T.a5, 0, 1); fade(T.a5, T.a5 + 0.8, 1, 0);
      sfx(T.gig, 'z5Agig', 1);                               // a giggle — out of HIS mouth
      sfx(37.0, 'z5A4', 1);                                  // "That... wasn't me."  (→ ~39.0)
      sfx(T.a6, 'k5fly', 0.47);                              // (v24.3: a fly at the old drinks)
      sfx(43.0, 'z5A5', 1);                                  // "I stopped being sure where they ended... and where I began."  (→ ~47.8)
      sfx(T.a7 + 1.85, 'k5endA', 0.6);                       // the key turned once: the box running down (v24.3, L3-2: as the key has turned —
      sfxFade(T.fade, T.epi - 0.15, 'k5endA');               //  it stops at 56.85, heard, and its last tine rings into the black)
      sfx(48.6, 'z5A6', 1);                                  // "They needed someone to look after them... and I couldn't do it any more."  (→ ~53.9: before the box stops)
      fade(T.fade, T.epi - 0.15, 0, 1);
    });
  }
  /* B · TELL THE WORLD (bad): he gives the experiment to strangers, and they make it the horror the chapter clears */
  function scTell(c, s, api) {
    const { sfx, sfxFade, fade } = api;
    endScene(c, api, 'B', (T) => {
      sfx(0.5, 'z5B1', 1);                                   // "Nobody would believe this... unless I told them."  (→ ~3.5)
      sfx(T.b1 + 1.0, 'k5wake', 0.45);                       // the laptop wakes
      sfx(T.b2 + 0.4, 'k5type', 0.5);                        // his keys: the title, the body
      sfx(T.b2 + 1.5, 'z5B2', 1);                            // "I wrote it all down. Every child... every voice."  (→ ~11.4)
      sfx(T.b2 + 5.6, 'k5type', 0.45);
      sfxFade(T.b3 - 0.3, T.b3, 'k5type');                   // (CP13: his keys stop where he posts — the take ran on to 17.6)
      sfx(T.b3, 'k5post', 0.5);                              // POST
      sfx(T.b3, 'k5screens', 0.22);                          // (v24.3: an uneasy khim tremolo thickening as the thread spreads — 56.7 s had no music)
      sfxFade(T.b10 + 1.5, T.b11, 'k5screens');
      fade(T.b5 - 0.5, T.b5, 0, 1); fade(T.b5, T.b5 + 0.9, 1, 0);           // (a dissolve through black: the dawn)
      sfx(T.b5 + 1.0, 'k5buzz', 0.45); sfx(T.b5 + 1.4, 'k5ping', 0.35);
      sfx(T.b5 + 2.2, 'k5buzz', 0.45); sfx(T.b5 + 2.6, 'k5ping', 0.35);
      sfx(T.b6 + 0.4, 'k5scroll', 0.4);
      sfx(T.b6 + 1.5, 'z5B3', 1);                            // "Two hundred replies... by morning."  (→ ~27.1)
      sfx(T.b7 + 0.3, 'k5ping', 0.4); sfx(T.b7 + 0.9, 'k5ping', 0.35); sfx(T.b7 + 1.5, 'k5ping', 0.3);   // the repost, its count climbing
      sfx(T.b8 + 0.3, 'k5scroll', 0.4);                      // the old member's reply
      sfx(T.b9, 'k5dm', 0.5);                                // a stranger's message
      sfx(T.b9 + 0.6, 'k5shake', 0.77);                      // (v24.3: a hollow swell as he reads it)
      sfx(T.b9 + 5.0, 'z5B4', 1);                            // "Someone had tried it... because of me. And I didn't know what to tell them."  (→ ~45.0)
      sfx(T.b10 + 1.5, 'k5delete', 0.45);                    // Delete thread? → Thread deleted.
      sfx(T.b11 + 0.5, 'z5B5', 1);                           // "The shy one hid from everyone... and I showed him to everyone."  (→ ~54.8)
      sfx(T.b12 + 0.1, 'k5endB', 0.6);                       // the lullaby scattered into echoes
      sfxFade(T.fade, T.epi - 0.15, 'k5endB');               // (CP13: gone with the black — it sounded on to 69.6, under the epilogue)
      sfx(T.b12 + 0.5, 'z5B6', 1);                           // "I wanted someone to believe me. Instead I made them a horror story..."  (→ ~62.8)
      sfx(T.b12 + 1.0, 'k5flick', 0.3); sfx(T.b12 + 1.8, 'k5catch', 0.3);
      fade(T.fade, T.epi - 0.15, 0, 1);
    });
  }
  /* C · WISH FOR IT ALL (bad — Chad's option): he stops giving and starts asking, and nothing answers the wrong he asks */
  function scWish(c, s, api) {
    const { sfx, sfxFade, fade } = api;
    endScene(c, api, 'C', (T) => {
      sfx(0.5, 'z5C1', 1);                                   // "If they're real... then they can help me."  (→ ~3.3)
      sfx(T.c1 + 0.6, 'z5C2', 1);                            // "Bring me luck. Bring me orders... please."  (→ ~7.6)
      fade(T.c2 - 0.3, T.c2, 0, 1); fade(T.c2, T.c2 + 0.4, 1, 0);           // (cut under black: the next days)
      sfx(T.c2, 'k5greed', 0.27);                            // (v24.3: the wishing — an insistent khim, faster and more crowded, cut dead
                                                             //  at 31.0 into the overwound box)
      sfx(T.c2 + 0.6, 'k5tape', 0.45);
      sfx(T.c2 + 1.0, 'z5C3', 1);                            // "The orders came. Maybe it was them... maybe it wasn't..."  (→ ~15.6)
      sfx(T.c2 + 1.8, 'k5tape', 0.4);
      sfx(T.c2b + 0.3, 'k5pin', 0.4);
      sfx(T.c3 + 0.3, 'k5set', 0.4); sfx(T.c3 + 0.8, 'k5slip', 0.35);       // night by night: more drinks, a wish under each
      sfx(T.c3 + 2.0, 'k5set', 0.4); sfx(T.c3 + 2.5, 'k5slip', 0.35);
      sfx(T.c3 + 3.6, 'k5set', 0.4);
      sfx(T.c4 + 0.5, 'z5C4', 1);                            // "More orders. More money. A bigger place..."  (→ ~27.9)
      sfx(T.c5 + 0.2, 'k5wind', 0.45); sfx(T.c5 + 0.9, 'k5wind', 0.45); sfx(T.c5 + 1.6, 'k5wind', 0.5);   // wound too far
      sfx(T.c5 + 2.0, 'k5boxfast', 0.45);                    // and it plays too fast
      sfx(T.c6 + 0.1, 'k5wake', 0.4);                        // the laptop: the lottery's next draw (v24.7)
      sfx(T.c6 + 1.0, 'z5Clotto', 1);                        // "And the lottery... just give me the numbers. Just this once."  (→ 40.0; v24.7)
      sfxFade(T.c7 + 0.1, T.c7 + 0.3, 'k5boxfast');          // (CP13: the overwound tune ends where the slip begins — two tunes in two keys)
      sfx(T.c7 + 0.2, 'k5boxstop', 0.5);                     // nothing answers: the box slips and stops mid-phrase
      sfx(T.c7 + 1.9, 'k5void', 0.33);                       // (v24.3: and the room's air drops out — a ringing in the ears)
      sfx(T.c8, 'z5Claugh', 1);                              // his laugh, alone, too long  (→ ~42.5)
      sfx(T.c9 + 0.3, 'z5C5', 1);                            // "If I stop asking... will it all go away?"  (→ ~48.0)
      sfx(T.c10 + 0.4, 'k5endC', 0.55);                      // the lullaby OVERWOUND
      sfx(T.c10 + 0.6, 'k5crumple', 0.45);                   // the crushed pinwheel
      sfx(T.c11, 'z5C6', 1);                                 // "They were only children... and I had turned them into a wishing well."  (→ ~58.6)
      sfx(T.c11 + 5.5, 'z5C7', 1);                           // "Nothing answered. They would never feed my greed... no matter how much I asked."  (→ 69.1)
      fade(T.fade, T.epi - 0.15, 0, 1);
    });
  }
  /* D · CARE FOR THEM (best): loving kindness with a boundary, for life */
  function scCare(c, s, api) {
    const { sfx, sfxFade, fade, step, stage } = api;
    endScene(c, api, 'D', (T) => {
      sfx(0.5, 'z5D1', 1);                                   // "I'm sorry. That was my mistake... not yours."  (→ ~3.9)
      sfx(T.d1, 'k5care', 0.3);                              // (v24.3: the offerings' khim again as he rebuilds the care, into the box's tune)
      sfxFade(T.d3 + 1.5, T.d3 + 2.5, 'k5care');
      sfx(T.d1 + 0.6, 'k5sand', 0.35); sfx(T.d1 + 1.2, 'k5sand', 0.35); sfx(T.d1 + 1.8, 'k5sand', 0.35);   // the stubs lifted out
      sfx(T.d1b + 0.5, 'k5flick', 0.45);                     // the lighter
      sfx(T.d1b + 2.3, 'k5catch', 0.4);                      // the tips catch
      sfx(T.d1b + 4.1, 'k5wave', 0.4);                       // waved out
      sfx(T.d2 + 0.5, 'k5sand', 0.4); sfx(T.d2 + 1.2, 'k5sand', 0.4); sfx(T.d2 + 1.9, 'k5sand', 0.4);       // one in each bowl
      sfx(T.d2b + 0.2, 'k5pour', 0.4);                       // the cups topped up
      sfxFade(T.d2c, T.d2c + 0.5, 'k5pour');                 // (CP13: a top-up is a second and a half; the take is 14 s)
      sfx(T.d2c + 0.3, 'k5capoff', 0.4); sfx(T.d2c + 0.9, 'k5slide', 0.35);  // the red one's drink, new
      sfx(T.d3 + 0.3, 'k5wind', 0.45);                       // the box wound, gently
      sfx(T.d3 + 2.0, 'k5lullaby', 0.5);                     // and it plays
      sfxFade(T.court - 0.6, T.court + 0.3, 'k5lullaby');    // (CP13: the box is at home — it played on into the temple the next morning)
      sfx(T.d4 + 0.2, 'k5wai', 0.4);
      sfx(T.d4 + 0.5, 'z5D2', 1);                            // "I won't open that door again. But I'm not going anywhere."  (→ ~26.5)
      sfx(T.d5 + 0.2, 'k5calm', 0.5);                        // the smoke straight; the bells still
      fade(T.court - 0.6, T.court, 0, 1); fade(T.court, T.court + 0.8, 1, 0);   // (a slow dissolve to first light)
      /* (v24.7: D's morning is under the oak beside the temple — the hall's bell is heard across its wall, never seen) */
      sfx(DT.bell, 'k5tbell', 0.5);
      sfx(DT.bell, 'k5templebell', 0.8);                     // (v24.3: its ring over chapter 4's bell, which is a thud on a phone)
      sfx(DT.kneel + 1.0, 'k5merit', 0.24);                  // (v24.3, 59 s of this ending had no music; v24.7: in as he kneels, so it
      sfxFade(T.home - 0.4, T.home + 0.2, 'k5merit');        //  runs out at home — its fullest stretch over the lights going up into the oak)
      sfx(T.court + 1.5, 'z5D3', 1);                         // "In the morning, I went to the temple... and made merit in their names."  (→ ~37.9)
      sfx(DT.kneel + 0.5, 'z5D4', 1);                        // "For the three children in my care... may this merit reach you..."  (→ ~53.3)
      sfx(DT.teach + 0.3, 'mk5teach', 1);                    // the monk: "Give without bargaining..."  (→ ~64.1)
      /* (v24.7, Chad: "Is there a different prayer or chant that can be used?") the Karaṇīya Mettā Sutta's verse for beings
         seen and unseen, born and seeking birth, as the water is poured (→ ~82.5); its four lines captioned */
      sfx(DT.pour0 - 0.6, 'mk5metta', 1);
      step(DT.pour0 - 0.6, () => stage.endT.metta());
      sfx(DT.pour0 + 0.1, 'k5pour', 0.45);
      sfxFade(DT.pour1 - 0.7, DT.pour1 + 0.7, 'k5pour');     // (CP13: the sound stops with the stream, as chapter 4's does)
      /* (v24.7, Chad: "some sound effects when pouring the water? Like the kumanthongs laughing in joy in the background?")
         the pour's own trickle into the bowl, rising as it fills; and when the water is given to the earth, the three, far
         off, laughing for joy (after the verse, so no voice ducks them) */
      sfx(DT.pour0 + 0.2, 'k5trickle', 0.6);
      sfxFade(DT.pour1 - 0.5, DT.pour1 + 0.5, 'k5trickle');
      sfx(DT.earth0, 'k5ground', 0.45);                      // the water given to the earth
      sfx(DT.earth0 + 0.5, 'k5joy', 0.42);
      sfx(DT.lights, 'k5lights', 0.8);                       // and three lights rising (CP8: louder, its swell given 2.5 s more)
      sfx(DT.lights + 1.6, 'k5canopy', 0.55);                // (v24.7: the breeze up through the leaves as they wind up into the crown)
      fade(T.home - 0.3, T.home, 0, 1); fade(T.home, T.home + 0.7, 1, 0);   // home, the morning
      sfx(T.home + 0.2, 'k5window', 0.4);
      sfx(T.home + 0.8, 'k5koel', 0.35);
      /* (v24.7) and the three lights in at his window, one into each of them (dWinFrame: each goes in at home + 2.15, 2.70,
         3.25 s) — a shimmer settling into one small bell as each does */
      sfx(T.home + 2.0, 'k5orbin', 0.55); sfx(T.home + 2.55, 'k5orbin', 0.5); sfx(T.home + 3.1, 'k5orbin', 0.5);
      sfx(T.morn + 2.5, 'k5pin', 0.4);                       // the morning's receipt pinned
      sfx(T.years + 0.5, 'k5endD', 0.6);                     // the lullaby resolved, warm, with strings
      sfx(T.years + 1.0, 'z5D5', 1);                         // "I kept caring for them every day... for years..."  (→ ~114.6)
      sfx(T.y2 + 0.1, 'k5tbell', 0.35); sfx(T.y4 + 0.1, 'k5tbell', 0.35); sfx(T.y6 + 0.1, 'k5tbell', 0.35);
      sfx(T.env + 0.4, 'k5pen', 0.4);                        // the envelope, in his own capitals
      sfx(T.env + 1.0, 'z5D6', 1);                           // "If one day I can't look after them... someone will. I made sure of it."  (→ ~123.2)
      sfx(T.envBox + 0.2, 'k5slip', 0.4);                    // slipped under the music box
      fade(T.fade, T.epi - 0.15, 0, 1);
    });
  }

