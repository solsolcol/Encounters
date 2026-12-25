  function endingScene(c, api, k, cues) {
    const { tr, step, rawK, stage } = api;
    const T = END[k], total = T.coda + CODA.end;
    step(0, () => stage.films.begin(k, c, api));
    tr(0, total, (kk, t) => stage.films.frame(k, t, api), rawK);
    cues(T);
    step(total, () => stage.films.end());
    c.endFade = 1;
    c.keep.view = true;
  }

  /* A · STILL (good): he observes, and decides nothing */
  function scStill(c, s, api) {
    const { sfxFade, fade } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'A', (T) => {
      sfx(0.4, 'w4drips', 0.5);                              // the eaves dripping after the storm (the room's only sound)
      sfx(0.8, 'w4breath', 0.35);                            // his breath, slowed
      sfx(T.pao + 2.1, 'w4pao', 0.6); sfx(T.pao + 2.9, 'w4pao', 0.6); sfx(T.pao + 3.7, 'w4pao', 0.6);   // three breaths onto his crown
      sfx(10.2, 'w4drips', 0.45);                            // the eaves still dripping, under the blessing's wait (CP13: 2.8 s of silence)
      sfx(T.bless + 0.3, 'fm1blessA', 1);                    // "May your trade go well..."  (→ ~16.4)
      /* Pong's word for the piece he took (all three written out, so the engine warms each) */
      const it = api.stage && api.stage.play ? api.stage.play.state.item : '';
      if (it === 'nangkwak') sfx(T.bless + 3.5, 'pg1Ank', 1);         // "...And the Phra Ngan, ah — keep him low, away from your Buddha." (v29.1, R112: the piece is a Phra Ngan; 7.08 s, ends T.bless + 10.6, the frogs from + 9.5 hold the wait to the master's)
      else if (it === 'phayant') sfx(T.bless + 3.5, 'pg1Apy', 1);     // "...The pha yant — facing your door, under the Buddha."
      else sfx(T.bless + 3.5, 'pg1Atk', 1);                           // "...Wear the takrut every day, on its cord."
      sfx(T.bless + 12.55, 'fm1Abye', 1);                    // "Go well, come back well."  (→ ~27.9) (v24.5, L3 P1: 0.15 s after the pha yant's line — a frame late on a slow phone and they touched)
      sfx(T.bless + 9.5, 'w4frogs', 0.35);                   // the frogs starting outside now the rain has stopped (they hold the
                                                             // breath between Pong's last word and the master's, whichever piece)
      sfx(T.book + 0.6, 'w4page', 0.5);                      // the book opened on his knee
      sfx(T.book - 0.2, 'w4frogs', 0.3);                     // and the frogs go on outside (CP13: 3.4 s of silence after his line)
      sfx(T.book + 1.0, 'q1A1', 1);                          // "I don't know what I saw."  (→ ~37.8)
      sfx(T.book + 1.0, 'w4pen', 0.4);
      sfx(T.book + 2.7, 'w4pen', 0.4);                       // (v24.5, L3-6: the pen writes on to 38.9 — the scratch is 1.77 s, so a second)
      fade(T.out - 0.6, T.out, 0, 1); fade(T.out, T.out + 0.8, 1, 0);
      sfx(T.out + 0.2, 'w4after', 0.6);                      // the washed yard: drips, frogs, a far motorbike
      sfx(T.out + 0.5, 'w4sandon', 0.55);                    // his sandals, on again at the step
      sfx(T.out + 1.8, 'pn1guava', 1);                       // "Take some guavas with you... from our tree."  (→ ~48.8)
      sfx(T.out + 9.4, 'q1A2', 1);                           // "Khop khun krap."  (→ ~51.0)
      sfx(T.walk + 0.4, 'pg1A1', 1);                         // "See? I tell you. Very good one. My cousin never lie."  (→ ~56.7)
      sfx(T.walk + 0.6, 'w4steps', 0.35);
      sfx(T.cab - 0.3, 'w4door', 0.5);                       // the pickup's door
      sfx(T.cab + 0.2, 'w4diesel', 0.45);
      sfx(T.cab + 0.6, 'pg1A2', 1);                          // "Strong, right?"  (→ ~58.8)
      sfx(T.cab + 2.4, 'q1A3', 1);                           // "...Maybe."  (→ ~60.7)
      sfx(T.cab + 0.1, 'w4endA', 0.58);                      // (v29.1, R115) a lone viola, dark: the khaen let go; 0.58 plays it where the khaen played (-21.4 LUFS)
      /* (v24.34) and the music before it: from the blessing to the cab (the khaen and low strings; it thins as he climbs in,
         and the khaen alone takes over) */
      sfx(4.5, 'w4endA0', 0.78);                             // (v29.1, R115) dark strings, a false calm (-22.6 LUFS, where the khaen's lead-in was)
      sfxFade(T.cab - 0.5, T.cab + 1.5, 'w4endA0');
      sfx(T.wide + 0.4, 'q1A4', 1);                          // "I didn't know what I'd seen in that room. So I let it stay unknown."  (→ ~69.4)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endA');
      /* THE CODA (the same in every ending; the last image is the ending's own) */
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);                      // a Singapore taxi in the rain: the wipers, the indicator
      sfx(T.coda + 0.8, 'tx1where', 1);                      // "Where to, boss?"  (→ ~2.4)
      sfx(T.coda + 2.6, 'q1K1', 1);                          // "It's... the shop's at... sorry, uncle. Give me a second."  (→ 8.85)
      sfx(T.coda + 9.2, 'q1K2', 1);                          // "When I got back to Singapore..."  (→ ~12.5)
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);         // the shutter again, in grey light
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);                         // "...I stopped feeling like myself."  (→ ~16.3)
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);             // his free hand patting his pocket for the keys in the other
      /* (v24.34) the coda's own music, under the taxi and the shop at dawn — a night piano, thinning into the chord */
      sfx(T.coda + 0.2, 'w4codamus', 0.8);
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);                  // the coda's chord
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
    });
  }

  /* B · THE QUESTION (bad): he asks, and is seen */
  function scQuestion(c, s, api) {
    const { sfxFade, fade } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'B', (T) => {
      sfx(0.3, 'w4drips', 0.5);
      sfx(10.0, 'w4drips', 0.45);                            // the eaves, on into the master's long look (CP13: 1.8 s of silence)
      sfx(0.6, 'q1B1', 1);                                   // "Pong... ask him who's standing behind him."  (→ ~4.4)
      sfx(T.ask + 0.1, 'pg1B1', 1);                          // "Behind? ...Okay. I ask."  (→ ~7.9)
      sfx(T.ask + 4.25, 'pg1B2', 1);                         // (Pong asks the master, in Thai)  (→ ~13.5) (v24.5, L3 P1: 0.17 s after his own line)
      sfx(T.look + 0.6, 'w4frogs', 0.35);
      sfx(T.look + 1.2, 'w4endB', 0.88);                     // (v29.1, R115) the questioning motif, dark: low harp and muted piano over strings, the phin let go (-20.5 LUFS)
      /* (v24.34) and before it, under his question and Pong's: a low phin over a hush, settling as the master looks */
      sfx(0.6, 'w4endB0', 0.42);                             // (v29.1, R115) a muted piano note over a dissonant drone (-21.3 LUFS)
      sfxFade(T.look + 0.6, T.look + 2.2, 'w4endB0');
      sfx(T.look + 5.2, 'fm1B1', 1);                         // "That one has been in this house longer than me..."  (→ ~25.4)
      sfx(T.pong + 0.2, 'pg1B3', 1);                         // "He say... that one stay in this house longer than him..."  (→ ~34.1)
      sfx(T.who + 0.2, 'fm1B2', 1);                          // "Who taught him?"  (→ ~36.0)
      sfx(T.who + 2.3, 'pg1B4', 1);                          // "He ask... who teach you?"  (→ ~38.4) (v24.5, L3 P1: 0.11 s after the master's)
      sfx(T.who + 5.9, 'q1B2', 1);                           // "...Nobody."  (→ ~41.6)
      sfx(T.come + 0.2, 'fm1B3', 1);                         // "If he wants to learn, come back. I can teach him."  (→ ~45.7)
      sfx(T.come + 4.0, 'pg1B5', 1);                         // "He say you should come back..."  (→ ~52.0)
      sfx(T.come + 10.6, 'q1B3', 1);                         // "Thank you, Ajahn. Maybe another time."  (→ ~55.6)
      fade(T.door - 0.6, T.door, 0, 1); fade(T.door, T.door + 0.8, 1, 0);
      sfx(T.door + 0.2, 'w4after', 0.6);
      sfx(T.door + 0.4, 'w4sandon', 0.55);
      sfx(T.door + 1.2, 'pn1bye', 1);                        // (v24.32, no card) "Get home safely... go home safe, na kha. Bye bye!"  (→ ~62.0)
      sfx(T.door + 6.6, 'w4steps', 0.35);                    // down the steps, across the yard
      sfx(T.cab - 0.3, 'w4door', 0.5);
      sfx(T.cab + 0.2, 'w4diesel', 0.45);
      sfx(T.cab + 0.4, 'pg1B6', 1);                          // "Brother! You can SEE? Why you never tell me!"  (→ ~67.9)
      sfx(T.cab + 5.2, 'pg1B7', 1);                          // "Next time you bring me, okay? I also want to know my future!"  (→ ~73.7)
      sfx(T.wide + 0.6, 'q1B4', 1);                          // "I'd asked to understand... and shown a man I didn't know what I could see."  (→ ~82.3)
      sfxFade(T.coda - 1.0, T.coda + 0.3, 'w4after');        // (CP13: it ran 2.3 s into the Singapore taxi)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endB');
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);
      sfx(T.coda + 0.8, 'tx1where', 1);
      sfx(T.coda + 2.6, 'q1K1', 1);
      sfx(T.coda + 9.2, 'q1K2', 1);
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);
      sfx(T.coda + CODA.k3 + 0.6, 'w4buzz', 0.7);            // his phone lights: the Ajahn
      sfx(T.coda + 0.2, 'w4codamus', 0.8);                   // (v24.34) the coda's own music, as in A
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
    });
  }

  /* C · CERTAIN (worst): fear decides first */
  function scCertain(c, s, api) {
    const { sfxFade, fade, phone } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'C', (T) => {
      sfx(0.0, 'w4heart', 0.75);                             // his heart taking over
      sfx(0.4, 'q1C0', 1);                                   // "The jar... the shadow... her. It's all him."  (v24.39 → 6.65: "the shadow" 1.64, on the shadow; "her" 3.94, on her; "It's all him" 5.52, on him)
      sfx(0.2, 'w4endC', 0.6);                               // the tight pulse
      sfx(T.said, 'q1C1', 1);                                // "He's doing something to me."  (→ 9.17)
      sfx(T.up + 0.2, 'w4rise', 0.6);                        // up too fast
      sfx(T.up + 0.8, 'w4cup', 0.7);                         // the cup goes over
      sfx(T.calm + 0.2, 'fm1C1', 1);                         // "Oh... it's all right, it's all right."  (→ ~15.5)
      sfx(T.calm + 3.9, 'fm1C2', 1);                         // "It's still slippery outside. Go carefully."  (→ ~18.4)
      sfx(T.pong + 0.2, 'pg1C1', 1);                         // "He say... go carefully. Outside still slippery."  (→ ~23.2)
      sfx(T.out - 1.2, 'w4sandals', 0.6);                    // his feet into his shoes, wrong
      fade(T.out - 0.4, T.out, 0, 1); fade(T.out, T.out + 0.5, 1, 0);
      sfx(T.out + 0.1, 'w4rainl', 0.55);                     // the last of the rain
      sfx(T.out + 0.4, 'w4sandon', 0.55);
      sfx(T.out + 1.0, 'w4dog', 0.6);                        // the dog barks
      sfx(T.out + 3.4, 'pn1C1', 1);                          // "Wait, wait, an umbrella! ... Rain coming again, ka!"  (→ ~28.8)
      sfx(T.out + 0.6, 'w4steps', 0.45);
      sfx(T.car - 0.2, 'w4door', 0.6);
      sfx(T.car + 0.65, 'pg1C2', 1);                         // "Brother, what happen? He is a good man!"  (→ ~36.3) (v24.5, L3 P1: 0.17 s after Pa Noi's)
      sfx(T.car + 4.6, 'q1C2', 1);                           // "Just drive."  (→ ~38.2)
      sfx(T.road, 'w4diesel', 0.45);
      sfx(T.road + 0.4, 'w4drops', 0.4);
      sfx(T.road + 5.6, 'q1C3', 1);                          // "I was certain before I knew anything. And the certainty came home with me."  (→ ~50.0)
      sfxFade(T.coda - 1.0, T.coda + 0.3, 'w4rainl');        // (CP13: it ran a second into the Singapore taxi)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endC');
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);
      sfx(T.coda + 0.8, 'tx1where', 1);
      sfx(T.coda + 2.6, 'q1K1', 1);
      sfx(T.coda + 9.2, 'q1K2', 1);
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);
      sfx(T.coda + 0.2, 'w4codamus', 0.8);                   // (v24.34) the coda's own music, as in A
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
      void phone;
    });
  }

  /* D · ENOUGH (best): he knows when to go */
  function scEnough(c, s, api) {
    const { sfxFade, fade } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'D', (T) => {
      /* the chant he began, let FINISH (v24.5, L3-1: the whole take was cued from its top and faded in the middle of its
         second phrase, under the bell that says it has ended — fm1chant2D is the take's own end, ringing out before the
         bell; whispered since v24.24, wordless since v24.25, 6.31 s — masters/v24.24/make.sh) */
      sfx(0.0, 'fm1chant2D', 0.45);
      sfx(0.3, 'w4drips', 0.45); sfx(10.2, 'w4drips', 0.45);  // the eaves after the storm (CP13: D's room had none — two silences)
      sfx(19.6, 'w4frogs', 0.3);                             // the frogs starting outside as he wais
      sfx(T.ask - 0.2, 'w4bell', 0.4);                       // a small bell: the chant's end
      sfx(T.ask + 0.4, 'q1D1', 1);                           // "Pong... please tell him thank you. This is enough for me today."  (→ ~13.4)
      sfx(T.ask + 6.8, 'pg1D1', 1);                          // (Pong, to the master, in Thai)  (→ ~18.7)
      sfx(T.nod + 0.2, 'fm1D1', 1);                          // "Of course, of course; no matter, as you like."  (→ ~21.8)
      fade(T.out - 0.6, T.out, 0, 1); fade(T.out, T.out + 0.8, 1, 0);
      sfx(T.out + 0.2, 'w4after', 0.6);
      sfx(T.out + 0.5, 'w4sandon', 0.55);
      sfx(T.out + 1.0, 'pg1D2', 1);                          // "Finish already? He haven't even done the full one!"  (→ ~29.1)
      sfx(T.out + 5.6, 'q1D2', 1);                           // "It's okay. Let's sit for a bit. The road's still flooded."  (→ ~34.7)
      sfx(T.out + 0.8, 'w4steps', 0.35);
      sfx(T.shelter + 0.4, 'w4frogs', 0.45);                 // the frogs beginning across the wet paddy
      sfx(T.shelter + 1.6, 'pg1D3', 1);                      // "You know... I also never actually ask who is his teacher."  (→ ~43.0)
      sfx(T.shelter + 7.6, 'q1D3', 1);                       // "Next time... we ask first."  (→ ~46.7)
      sfx(T.shelter + 11.2, 'w4page', 0.5);
      sfx(T.shelter + 11.6, 'q1D4', 1);                      // "Some things I don't need to understand today."  (→ ~51.1)
      sfx(T.shelter + 11.6, 'w4pen', 0.4);
      sfx(T.shelter + 13.2, 'w4pen', 0.4);                   // (v24.5, L3-6: and here, writing on to 50.9)
      sfx(T.shelter + 10.0, 'w4endD', 0.62);                 // (v29.1, R115) a solo viola, grave and calm: the phin let go (-19.1 LUFS)
      /* (v24.34) and the music before it: from his "This is enough for me today", after the bell, through the yard and the
         shelter — warm and unhurried, thinning as the phin comes in */
      sfx(T.ask + 0.6, 'w4endD0', 0.5);                      // (v29.1, R115) low strings, calm and grave (-22.2 LUFS, where the Thai folk was)
      sfxFade(T.shelter + 9.5, T.shelter + 11.0, 'w4endD0');
      sfx(T.dusk + 0.6, 'q1D5', 1);                          // "I didn't need to understand it to know it was time to go."  (→ ~58.1)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endD');
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);
      sfx(T.coda + 0.8, 'tx1where', 1);
      sfx(T.coda + 2.6, 'q1K1', 1);
      sfx(T.coda + 9.2, 'q1K2', 1);
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);
      sfx(T.coda + 0.2, 'w4codamus', 0.8);                   // (v24.34) the coda's own music, as in A
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
    });
  }

