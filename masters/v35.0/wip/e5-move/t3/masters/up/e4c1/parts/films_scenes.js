  /* ====================================================== THE FILMS (CP9 · §4.0, §4.7, §4.8)
     Each film holds only its cues and its fades; one track hands its clock to the stage (films.frame), which draws every
     picture from it — so a seek, a skip and a slow phone land on the same frame (v19.5's law). A line is cued after the one
     before has ended (their SECS are estimates until CP11 records them; CP12 re-times by the takes); every stretch between
     lines is held by a sound with a reason (v21.30). The coda's cues are written out in each ending, because the engine
     warms what a scene's own source cues. */
  function introFilm(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage, phone } = api;
    const O = OPEN;
    c.keepFade = true;                         // it ends on black: the chapter card comes up over it (v14.1's law)
    /* (v24.21) AND SAYS SO: the engine's cineEnd sets the black to `endFade` on the film's last frame before it looks at
       keepFade — left at its 0, the black went off the instant the film ended and the yard showed through, already snapped
       to where play begins, until the card's 0.9 s fade covered it (Chad: "the intro cutscene when transition to the
       chapter title is not smooth and very abrupt and glitchy"). Every other film that hands to a card says both */
    c.endFade = 1;
    step(0, () => stage.films.begin('open', c, api));
    tr(0, O.end, (k, t) => stage.films.frame('open', t, api), rawK);
    /* O1 · THE SHUTTER: black, then the morning coming in under the shutter */
    fade(0, 1.2, 1, 1); fade(1.2, 2.8, 1, 0);
    sfx(0.2, 'w4mallair', 0.5);                // the mall's air, a far broom
    sfx(0.3, 'w4mallpeople', 0.7);             // (v24.37) and the mall open: people passing on the terrazzo, talk at a counter
    sfxFade(O.o5 - 0.45, O.o5 + 0.05, 'w4mallpeople');   // gone with the shop at the cut to the rice country
    sfx(0.9, 'w4shutter', 0.9);                // the roller shutter hauled up from outside the frame
    sfx(2.5, 'q1pro1', 1);                     // "Not long after, my interest in amulets became more than curiosity..."  (→ ~9.7)
    sfx(6.25, 'w4switch', 0.6);                // the lights
    sfx(6.4, 'w4ledhum', 0.35);
    sfx(0.4, 'w4open', 0.8);                   // the opening's own music, under the whole film
    /* O2 · THE SHOP */
    sfx(10.3, 'q1pro2', 1);                    // "Eventually I opened an amulet shop of my own..."  (→ ~19.1)
    sfx(8.4, 'w4carton', 0.4);                 // a carton's flap settling as he comes in (v24.22: the stock still being unpacked)
    /* O3 · THE LAPTOP (v24.22: his sales typed in — Chad, "It should be on laptop") */
    sfx(O.o3 + 0.55, 'w4keys', 0.55);          // the keys: Wednesday's one sale
    sfx(20.4, 'q1pro3', 1);                    // "Business was slow. I wanted guidance about the fortune... and the future of my shop."  (→ ~27.5)
    /* O4 · THE MESSAGE */
    sfx(O.buzz, 'w4buzz', 0.7); sfx(O.buzz + 0.9, 'w4buzz', 0.6);
    sfx(30.2, 'q1pro4', 1);                    // "A dealer I bought from said he knew a very strong master in Thailand."  (→ ~36.0)
    /* his reply typed — as the bar fills (2.2–3.2 s: the phone's 'me' message is typed over its `typing` before it is
       sent) and stopped as it sends (v24.5, L3-7: begun 0.4 s into the typing, its 2.2 s ran on 1.6 s past "Who is he?") */
    sfx(O.o4b + 2.2, 'w4type', 0.45);
    sfxFade(O.o4b + 3.05, O.o4b + 3.25, 'w4type');
    const Wd = DATA.words;                     // (the chat's words are the sheet's)
    phone(O.o4b, O.o5, { name: Wd.phonePong, sub: Wd.phonePongSub, ava: { text: String(Wd.phonePong || 'P').charAt(0), color: '#2f7a5a' }, typingWord: Wd.phoneTyping,
      msgs: [{ at: 1.0, who: 'them', typing: 0.8, text: Wd.chat1 },
             { at: 3.2, who: 'me', typing: 1.0, text: Wd.chat2 },
             { at: 4.8, who: 'them', typing: 0.8, text: Wd.chat3 }] });
    /* O5 · THE RICE COUNTRY: a hard cut; the picture breathes; the wind */
    sfx(O.o5, 'w4wind', 0.6);
    sfx(O.o5b, 'w4drivepass', 0.55);           // the pickup going by the lens, the palms
    /* O6 · THE PICKUP */
    sfx(O.o6, 'w4diesel', 0.5);                // the diesel, from inside
    sfx(O.o6 + 9.2, 'w4diesel', 0.5);          // and on under the first's tail to the stop (CP13: the cab drove six seconds with no engine)
    sfxFade(O.stop - 0.5, O.stop + 0.1, 'w4diesel');
    sfx(O.o6 + 0.6, 'w4radio', 0.22);          // the radio low (luk thung)
    /* (v24.24, L2-1 and Chad: "the music still cuts off too abruptly when going from the intro cutscene to the title" — the
       radio's song played on alone under the black, the loudest thing left, and the film's end cut it in 0.3 s: it goes
       off with the ignition) */
    /* (v29.1, R113: "From the outside the creepy music should already start") it goes down as the pickup turns off the
       road onto the samnak's lane, with the gravel: no Thai music from where the samnak is first seen. It had gone off with
       the ignition, at the stop (v24.24) */
    sfxFade(O.o7 + 1.0, O.o7 + 3.6, 'w4radio');
    sfx(51.6, 'pg1car', 1);                    // "This Ajahn very strong one, brother. Business, family, everything... you will see!"  (→ ~57.6)
    sfx(O.o6 + 1.1, 'w4drops', 0.4);           // the first fat drops on the windscreen
    sfx(58.2, 'q1pro5', 1);                    // "A Thai master... I did not know very well."  (→ ~62.8)
    /* O7 · THE TURN */
    sfx(O.o7 + 1.0, 'w4gravel', 0.55);         // off the road onto the red earth
    sfx(66.0, 'w4thunder', 0.8);
    sfx(O.stop - 0.3, 'w4engoff', 0.16);       // the engine dying, from the idle's own level (CP13: at 0.5 it came back 10 dB louder to die)
    sfx(68.6, 'pg1here', 1);                   // "Here, here! This is Ajahn's samnak."  (→ ~71.6)
    fade(O.black, O.end, 0, 1);
    /* (v24.21) the opening's music (75 s, from 0.4) goes down WITH the picture — at the film's end the engine stops every
       cue but speech in 0.3 s, which cut it off at full under the black, the abrupt half of the hand-over */
    /* (v24.24: over four seconds from the engine's stop, not the last 1.85 — and the thunder's tail and the engine's dying,
       still sounding at the film's last frame, go down with the picture too, so nothing is left for the end to cut) */
    /* (v29.1, R113) the score's khaen goes down on the samnak's lane (63.4 to 66.4), as the dark music the yard keeps in
       play comes up under it: `w4arrive`, ten seconds of the yard's own take (masters/v29.1/make.sh), its swell on the
       thunder at 66.0, its tail under "Here, here! This is Ajahn's samnak.", down with the picture. Until then the score
       ran on to the black (v24.21, faded from the stop) */
    sfxFade(O.o7 + 2.0, O.o7 + 5.0, 'w4open');
    sfx(63.0, 'w4arrive', 0.7);
    sfxFade(O.black - 0.6, O.end - 0.05, 'w4arrive');
    sfxFade(O.black - 0.6, O.end - 0.05, 'w4thunder');
    sfxFade(O.black - 0.6, O.end - 0.05, 'w4engoff');
    step(O.end, () => stage.films.end());
  }

  /* THE STORM, WATCHED (v24.12, kit.film from play): the stage draws it (films 'storm'); here only its thunder, one clap a
     flash over the rain and the drone the stage keeps — a far roll on the first, cracks after, the loudest on the fifth */
  function stormFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, rawK, stage } = api;
    const S = STORM;
    step(0, () => stage.films.begin('storm', c, api));
    tr(0, S.end, (k, t) => stage.films.frame('storm', t, api), rawK);
    /* (v24.34) its music: strings rising under the five flashes, thinned as his eyes come back to the master (the storm's
       drone takes over in play) */
    sfx(0.2, 'w4stormmus', 0.85);
    sfxFade(S.back, S.end - 0.05, 'w4stormmus');
    sfx(S.f1 + 0.15, 'w4thunder', 0.75);       // flash 1: the room, a long roll
    sfx(S.f2 + 0.1, 'w4crack', 0.7);           // flash 2: the cup
    sfx(S.f3 + 0.1, 'w4crack', 0.8);           // flash 3: the cloth, the clock
    sfx(S.f4 + 0.1, 'w4crack', 0.9);           // flash 4: her
    sfx(S.f5 + 0.05, 'w4crack', 1);            // flash 5: the loudest, and nothing
    sfx(S.f5 + 0.6, 'w4thunder', 0.9);         // and its roll on under the dark
    step(S.end, () => stage.films.end());
  }

  /* the ending's own frame and its end: the stage draws it; the card lies over the coda's last black */
