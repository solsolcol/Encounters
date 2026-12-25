  /* ============================================================ THE ENDINGS (CP9, docs/V22.0-E3C4-PLAN.md §4.6)
     Each scene holds its cues, its fades and the one track that draws it: every picture is stage.endT's frame for the
     scene's clock (endFrame — the merit film's shape), so a skip lands on the frame the clock says. The lines run as
     voiced at CP2 (the plan's "As voiced" order), each started after the one before has finished — the gaps are held
     by a sound with a reason (v21.30: no stretch in silence). The owner is kind in all four (no practitioner is ever
     the villain): he wraps it, he gives water, he takes it back, he writes the card. The card lies over the black the
     scene ends on (keep.view, endFade). */
  function endScene(c, api, k, cues) {
    const { tr, step, rawK, stage } = api;
    const E = stage.endT, T = E.T[k];
    step(0, () => E.begin(k, api));
    tr(0, T, (kk, t) => E.frame(k, t, api), rawK);
    // the hands back for whatever plays next (restart() gives the arm back, never the hands' root — a Retry or the
    // next run was played with none); under the card keep.view keeps the walking hand off
    step(T, () => { api.handsRoot.visible = true; });
    cues(E, T);
    c.endFade = 1;
    c.keep.view = true;
  }
  function scOpen(c, s, api) {
    const { step, sfx, sfxFade, fade } = api;
    endScene(c, api, 'A', (E, T) => {
      const A = E.EA;
      sfx(0.5, 'x4pick', 0.5);
      sfx(0.9, 'z4A1', 1);                                // "I wanted to know. So I opened myself... all the way."  → 7.09
      sfx(2.4, 'x4pressure', 0.4);
      sfx(7.3, 'y4heart', 0.55); sfx(8.0, 'y4heart', 0.6);
      sfx(8.2, 'x4rush', 0.85);                           // the three, rushing in out of the dark
      sfx(10.4, 'x4whispers', 0.8);                       // the thing that is not one of them
      sfx(11.3, 'z4A1b', 1);                              // "No... this isn't one of them... this isn't—"  → 14.85
      for (const at of [13.0, 13.55, 14.0, 14.35, 14.65, 14.9]) sfx(at, 'y4heart', 0.62);
      sfx(15.0, 'x4wrong', 0.9);                          // its scream, rising, cut
      fade(A.cut, A.cut + 0.02, 0, 1);
      sfxFade(A.cut, A.cut + 0.15, 'x4whispers');
      sfx(17.25, 'x4fall', 0.85);                         // the stool, his body, the cup
      sfx(19.9, 'x4wake', 0.9);                           // coming round: muffled, then clearing, a ring in the ears
      fade(A.open0, A.open0 + 0.4, 1, 0);
      sfx(20.8, 'to4A1', 1); step(20.8, () => E.talk(SECS.to4A1));     // "Boy! Boy! Wake up! Can you hear me or not?"  → 23.6
      sfx(24.0, 'z4A2b', 1);                              // "What... what happened?"  → 25.96
      sfx(26.3, 'to4A3', 1); step(26.3, () => E.talk(SECS.to4A3));     // "You fell down. Shaking... Twenty minutes, you know!"  → 32.67
      sfx(32.9, 'z4A2', 1);                               // "Twenty minutes. I couldn't remember any of it."  → 37.03
      sfx(37.3, 'to4A2', 1); step(37.3, () => E.talk(SECS.to4A2));     // "...Here, drink some water. Rest first."  → 42.37
      sfx(37.6, 'x4glass', 0.6);                          // poured, and set down by him (40.6)
      fade(A.out, A.out + 0.8, 0, 1);
      sfx(42.9, 'x4passers', 0.32);                       // the five-foot way at dusk, coming up out of the black
      fade(A.dusk, A.dusk + 1.1, 1, 0);
      sfx(44.8, 'z4A3', 1);                               // "I invited it in, to prove it was there. It came..."  → 55.07
      sfx(47.0, 'x4close', 0.5);
      sfx(51.1, 'y4breath', 0.4);                         // the shape in the glass: his breath catching
      sfx(52.0, 'x4turn', 0.45);                          // he whips round
      sfx(52.5, 'x4flicker', 0.35);                       // the tube over him stuttering; nobody there
      sfx(55.6, 'z4A4', 1);                               // "For weeks after, I didn't feel alone. Not once."  → 61.24
      fade(61.6, 64.4, 0, 1);
      sfxFade(61.6, 64.5, 'x4close');
      step(T, () => {});
    });
  }
  function scHome(c, s, api) {
    const { step, sfx, sfxFade, fade } = api;
    endScene(c, api, 'B', (E, T) => {
      const B = E.EB;
      sfx(0.5, 'z4B1', 1);                                // "How much, Uncle? I'll try it at home."  → 3.01
      sfx(3.6, 'to4B1', 1); step(3.6, () => E.talk(SECS.to4B1));       // "Okay... but treat it with respect, ah..."  → 9.03
      sfx(4.3, 'x4unwrap', 0.4);                          // the cloth folded back over it
      sfx(6.6, 'x4bag', 0.6);                             // into a paper bag, folded over
      sfx(9.8, 'x4bag', 0.4);                             // the bag taken off the glass
      fade(B.out, B.out + 0.8, 0, 1);
      fade(B.room, B.room + 1.2, 1, 0);
      sfx(12.4, 'x4unwrap', 0.55);                        // on his desk at night, the cloth opened
      sfx(14.0, 'z4B1b', 1);                              // "Okay... let's see what you are."  → 16.43
      for (const at of [17.0, 18.0, 19.0, 20.0]) sfx(at, 'x4tick', 0.32);   // nothing; the clock on the desk
      sfx(20.5, 'x4flicker', 0.55);                       // the lamp
      sfx(21.0, 'y4shiver', 0.5);                         // the cold
      sfx(21.6, 'y4hum', 0.22);                           // a woman humming the old song, very faint
      sfx(22.6, 'z4B2', 1);                               // "I had told her I wouldn't bring her home..."  → 29.99
      sfx(23.4, 'y4breath', 0.35);
      sfxFade(30.0, 30.6, 'y4hum');
      sfx(30.2, 'x4unwrap', 0.6);                         // wrapped fast
      sfx(31.0, 'x4drawer', 0.8);                         // shut in the drawer
      fade(B.dark, B.dark + 0.8, 0, 1);
      sfx(33.5, 'y4creak', 0.25);                         // the bed, as he lies down in the dark
      fade(B.bed, B.bed + 1.2, 1, 0);
      sfx(34.0, 'z4B3', 1);                               // "I didn't sleep that night. Every sound in the room was it... or me."  → 41.03
      sfx(36.2, 'y4creak', 0.3);
      sfx(38.0, 'x4drawer', 0.12);                        // a knock, very small, from the drawer
      fade(B.night1, B.night1 + 0.8, 0, 1);
      sfx(42.6, 'x4scooter', 0.35);                       // the street in the morning
      sfx(43.4, 'x4tick', 0.4);                           // and the shop's clock, going
      fade(B.morning, B.morning + 1.0, 1, 0);
      sfx(44.2, 'z4B5', 1);                               // "Uncle... I'm bringing it back."  → 47.67
      sfx(47.9, 'to4B2', 1); step(47.9, () => E.talk(SECS.to4B2));     // "Never mind. Better like that. Don't worry about the money."  → 51.87
      sfx(48.4, 'x4bag', 0.35); sfx(48.9, 'x4set', 0.35);
      sfx(49.0, 'x4close', 0.5);
      sfx(52.2, 'z4B4', 1);                               // "I brought it back the next morning. Some things are not for testing alone."  → 57.76
      fade(57.8, 60.4, 0, 1);
      sfxFade(57.8, 60.5, 'x4close');
      step(T, () => {});
    });
  }
  function scDown(c, s, api) {
    const { step, sfx, sfxFade, fade } = api;
    endScene(c, api, 'C', (E, T) => {
      sfx(0.2, 'x4pick', 0.45);                           // taken up off its cloth
      sfx(0.7, 'z4C1', 1);                                // "Thank you, Uncle... but I think that's enough for today."  → 4.41
      sfx(1.5, 'x4set', 0.4);                             // and put down
      sfx(4.7, 'to4C1', 1); step(4.7, () => E.talk(SECS.to4C1));       // "Yes, yes. Don't force..."  → 8.49
      sfx(5.3, 'x4unwrap', 0.4);                          // wrapped
      sfx(7.2, 'x4tick', 0.55);                           // the clock, going again
      sfx(9.6, 'to4C2', 1); step(9.6, () => E.talk(SECS.to4C2));       // "Come again anytime, ah. Tea is always here."  → 12.45
      sfx(13.0, 'x4turn', 0.32); sfx(14.0, 'x4shimmer', 0.25);         // the three going, one by one
      sfx(14.8, 'z4C2', 1);                               // "I put it down and walked away. That much, I got right."  → 19.71
      sfx(18.9, 'x4drawer', 0.28);                        // the owner puts it away under the counter
      sfx(19.5, 'x4tea', 0.32);                           // and pours himself tea
      sfx(21.0, 'x4scooter', 0.45);
      sfx(21.2, 'z4C3', 1);                               // "But I still didn't understand what I had been doing..."  → 28.28
      sfx(22.6, 'x4passers', 0.35);
      sfx(25.0, 'x4close', 0.5);
      sfx(28.6, 'z4C4', 1);                               // "And I knew... sooner or later, I would pick something up again."  → 36.49
      sfx(31.0, 'x4bicycle', 0.3);
      fade(37.0, 40.0, 0, 1);
      sfxFade(37.0, 40.1, 'x4close');
      step(T, () => {});
    });
  }
  function scTeacher(c, s, api) {
    const { step, sfx, sfxFade, fade } = api;
    endScene(c, api, 'D', (E, T) => {
      const D = E.ED;
      sfx(1.2, 'x4set', 0.3);                             // pushed back on the glass
      sfx(1.0, 'z4D1', 1);                                // "Uncle... I don't want to test them anymore..."  → 9.2
      sfx(10.0, 'to4D1', 1); step(10.0, () => E.talk(SECS.to4D1));     // "You know... you're right. I only collect them..."  → 16.9
      sfx(11.0, 'x4unwrap', 0.4);
      sfx(17.2, 'z4D2', 1);                               // "Do you know anyone who can teach me properly?..."  → 21.72
      sfx(22.0, 'to4D2', 1); step(22.0, () => E.talk(SECS.to4D2));     // "Go and see this temple. There's a monk there..."  → 29.05
      sfx(25.9, 'x4pen', 0.6);                            // written on the back of his card, and slid across
      sfx(29.6, 'z4D5', 1);                               // "Thank you, Uncle. Really."  → 31.48
      sfx(31.7, 'to4D3', 1); step(31.7, () => E.talk(SECS.to4D3));     // "Go. And this one... I'll keep it wrapped."  → 35.59
      sfx(33.6, 'x4shimmer', 0.28);                       // the three going
      sfx(34.0, 'x4tick', 0.55);                          // the clock, going again
      sfx(34.2, 'x4drawer', 0.3);                         // the piece put away
      fade(D.out, D.out + 0.9, 0, 1);
      sfx(36.4, 'x4passers', 0.3);                        // the evening street, coming up out of the black
      fade(D.street, D.street + 1.2, 1, 0);
      sfx(37.6, 'z4D3', 1);                               // "Discernment. Respect. Proper guidance..."  → 45.96
      sfx(41.8, 'x4flicker', 0.22);                       // the lamps coming on down the street
      sfx(43.0, 'x4close', 0.5);
      sfx(46.3, 'z4D4', 1);                               // "You don't need to invite something in... just to prove that something is there."  → 52.49
      fade(53.2, 56.0, 0, 1);
      sfxFade(53.2, 56.1, 'x4close');
      step(T, () => {});
    });
  }

  /* THE OPENING FILM (CP10, §4.0): "Seeking" — every picture from stage.filmO's frame(t) (the merit film's shape); this
     holds only its cues and its fades. It opens on black (the v4.6 law) and ends on it: the chapter card lies over the
     black, and play begins where the film leaves him, inside her door. The office's hum, his keys and the click; the
     Golden Mile shop's own air (its beds, World H's); the old mall's (World Y's: the empty floor, the drone, her song from
     the far end, louder as he comes); the tube, the beads, the bell. Its own score under all of it, and its own wheel,
     siren, escalator and tray (v22.4 — World Y's drone carried the film until the account had credits again;
     masters/v22.0/cp10/make.sh) */
