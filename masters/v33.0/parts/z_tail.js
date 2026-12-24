  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v33.0/parts/z_tail.js:
     the plan's 8 and 13): the arrival, the knock and the mirror; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Until a take lands each line is SHOWN as a caption (y_endings.js capAt); once voiced, its literal cue (v10.2).
     THE M1 SKELETON: the lines and their order; the music, the sounds and the direction are M7's and M8's */

  /* F0 · ARRIVAL (the plan's 8): the taxi's talk, the porch, the desk, the lift, the corridor and its carpet, their two
     doors; his door opening; play begins in his room, on its light */
  const TITLES55 = 4.6;
  const OP55 = (() => {
    /* (R33's E1) THE TITLES first: the street at night under "Encounters · Season 1 Finale" (R163: "Remove master z's") on the finale's theme, TITLES55 seconds before he begins.
       (R14: the talk of sleeping, snoring and the carpet is out; R55 to R57: nothing made up of who they were before tonight.)
       (R68 to R97, 21 and 22 Dec 2026: "Overall the dialogues seem too cut and short. In real life people dont speak like that, and it seems to jump through alot of missing
       context"; "You can vary between wide shots, close ups ... showing both characters from a distance") THE ARRIVAL, said whole and shot as a film (c_yfilm.js picOpen):
       the cab in the jam, the talk of two tired people; @porch, the cab's own turn in; he thanks the driver; @out, the hotel over them as the taxi goes; @in, in through the
       doors; @desk, two rooms asked for, two keys, breakfast; @lift; @ride; @hall, out on nine and down the long corridor; @doors, their goodnights, each at their own door;
       @shut, both doors shut and the wall between them */
    /* (R108, R110, R114 and R115, 22 Dec 2026: "Do not say we should be asleep ... keep some formality and distance between the two"; "not both rooms under zavier. Each
       should have booked their own rooms"; "its so quiet up here makes absolutely no fucking sense. Its a hotel corridor"; "Increase the distance between zavier and
       cheryl") two bookings, his and then hers; the ninth floor's corridor walked without a word; he ahead, she well behind him everywhere */
    const T = tl(1.2 + TITLES55, [['zv55o1', 0.5], ['ch55o7', 0.35], ['zv55o7', 0.6], ['ch55o8', 0.35], ['zv55o8', 0.75], ['@porch'], [3.9], ['dr55o1', 0.3], ['zv55o10', 0.6],
                       ['@out'], [5.0], ['@in'], [4.4], ['@desk'], [0.35], ['zv55o12', 0.4], ['ck55o1', 0.5], ['ch55o14', 0.35], ['ck55o3', 0.35], ['ch55o12', 0.25], ['ck55o2', 0.3], ['ch55o11', 0.3],
                       ['@lift'], [3.2], ['@ride'], [2.9], ['@hall'], [7.2], ['@doors'], [0.35], ['ch55o6', 0.3], ['zv55o4', 0.25], ['ch55o10', 0.35], ['zv55o9', 1.5],
                       ['@shut'], [2.7], ['zv55o5', 0.9], ['@stop']]);
    T.end = T.stop + 0.6;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = OP55, F = stage.films.films.open(T);
    stage.films.OP = T;                                                 // (its clock, for the probes that photograph it: e5c5open.mjs)
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0.2, 1.5, 1, 0);                                               // (black, the city under it, then the picture: R33's crane seen from its first second)
    /* (R33's E1) the titles over the crane, gone before his first line (the engine's hundred-and-second seam) */
    api.title(0.9, 1.1 + TITLES55, { lines: [{ text: DATA.words.titleSeries, cls: 'main' }, { text: DATA.words.titleSeason, cls: 'sub' }], inS: 1.3, outS: 1.1 });
    for (const n of SAID.open) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
//@@CUE open
    }
    /* (M8) THE ARRIVAL'S SOUND: its music from the first second (taken down with the picture at its end); the train over the
       street as the porch comes; the taxi's door once it has stopped; the bell on the desk; the lift's bell and doors on nine;
       her card and her door, his card and his door (the places' beds: c_yfilm.js picOpen) */
    { const sfx = api.sfx;
      /* (R33's E1) the finale's theme under the titles, giving way to the arrival's own music as he begins */
      sfx(0.0, 'u55theme', 0.8);
      sfx(0.02, 'u55carby', 0.95);                                      // (R72: it passes at 1.27 s, as the picture shows it)
      api.sfxFade(T.zv55o1 - 0.8, T.zv55o1 + 2.6, 'u55theme');
      sfx(T.zv55o1 - 1.4, 'u55marrive', 0.8);
      sfx(T.zv55o8 + 0.9, 'u55trainnear', 0.6);                          // (over them as he names it, the picture gone out to the road under it)
      /* (R68, R85) the two doors of the taxi as the picture goes out to the drive, and the taxi away; the glass doors sliding apart; the bell on the desk; the lift's bell across
         the lobby and its doors; on nine the bell and its doors; her card, her door, and it shutting; his card, his door, and it shutting */
      /* (R153 and R159, 23 Dec 2026) THE STREET HEARD as it is now seen: what goes by close is heard going by, on its own side, at the second it does (masters/v33.0/sound/street/
         make.py: each file made to its own pass, worked out from the traffic's rows and the lens's track). The noodle tables on the left as the film opens, their low talk and their
         spoons, the next set nearer as the lens goes over it; the grill's sizzle behind the lens as the cab creeps past it, left to right; the red car and the pale one the other
         way under her two lines; as they pull off, the bus down his side of the cab and the tuk-tuk after it; and the dark car behind the lens as they stand before the hotel.
         (each cue its file's own pass before that moment: 6.95, 2.55, 1.25, 1.9, 2.4, 2.2 and 1.9 s) */
      sfx(T.zv55o1 - 5.75, 'u55stall', 0.6);                            // (passed at T.zv55o1 + 1.2)
      sfx(T.zv55o1 + 1.9, 'u55grill', 0.95);                              // (at + 4.45, 2.1 m off)
      sfx(T.ch55o7 + 0.08, 'u55carby', 0.55);                            // (the red car, at + 1.33, 14 m off)
      sfx(T.ch55o8 - 1.3, 'u55carfar', 0.7);                             // (the pale car, at + 0.6, 16 m off)
      sfx(T.porch - 0.8, 'u55buspass', 0.7);                            // (the bus, at + 1.6, 12 m off to the right)
      sfx(T.porch + 0.76, 'u55tukpass', 0.7);                           // (the tuk-tuk, at + 2.96, 17 m off to the right)
      sfx(T.out + 1.99, 'u55carfar', 0.55);                              // (the dark car, at + 3.89, 8.5 m behind the lens)
      sfx(T.out - 0.25, 'u55taxidoor', 0.6);
      sfx(T.out + 0.2, 'u55taxidoor', 0.38);
      sfx(T.out + 0.35, 'u55carby', 0.34);
      /* (R108, R113, 22 Dec 2026) HER SUITCASE HEARD wherever she pulls it: its wheels on the porch's stone, across the lobby to the desk, to the lift, and softer on the ninth floor's carpet
         (u55case, 3.5 s of a steady roll: one a walk, two where the walk is longer) */
      sfx(T.out + 2.1, 'u55case', 0.26);
      sfx(T.in - 0.35, 'u55case', 0.28); sfx(T.in + 2.4, 'u55case', 0.22);
      sfx(T.lift - 0.9, 'u55case', 0.26);
      sfx(T.hall + 2.5, 'u55case', 0.15); sfx(T.hall + 4.0, 'u55case', 0.15);
      sfx(T.in - 0.35, 'u55liftdoor', 0.24);
      sfx(T.in + 3.7, 'u55liftdoor', 0.18);
      sfx(T.desk + 0.1, 'u55deskbell', 0.42);
      sfx(T.lift + 0.45, 'u55ding', 0.5);
      sfx(T.lift + 0.75, 'u55liftdoor', 0.45);
      sfx(T.hall - 0.35, 'u55ding', 0.55);
      sfx(T.hall + 0.0, 'u55liftdoor', 0.6);
      sfx(T.ch55o10 + 3.25, 'u55card', 0.5);
      sfx(T.zv55o9 - 0.65, 'u55door', 0.42);
      sfx(T.shut - 1.4, 'u55card', 0.55);
      sfx(T.shut - 1.1, 'u55door', 0.55);
      sfx(T.shut + 1.35, 'u55doorshut', 0.42);
      sfx(T.shut + 3.2, 'u55doorshut', 0.6);
      sfx(T.end - 3.0, 'u55creak', 0.3);
      api.sfxFade(T.ride - 1.2, T.ride + 3.6, 'u55marrive'); }
    /* (R92) down to black with the last of the music on the wall between their two doors, and held there for the title, as every chapter's */
    fade(T.end - 1.5, T.end - 0.15, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* F1 · THE KNOCK (the plan's 8, 9.3), in two films with the night's second CHOOSE between them, made in play as she
     waits at his door (c_play.js doorChoice). THE FIRST: from play, as he answers his door: her two questions (and first,
     if he called out to the wall, "It was right behind my bed!"), his answer, "Then who's knocking?", and she waits */
  /* (R54 and R57: the film is one take from where the knock found him; `lead` the time his walk to the door and its opening
     take before her first line, c_yfilm.js knockLead) */
  function knockClock(L, lead = 0.6) {
    /* (R83, R96 and R97, 22 Dec 2026: the talk itself, in the order it would be had: is it you? (and you called my name, if he had: H); no, I never left my room; then who, there was
       nobody outside; I heard it too, I thought it was you; it was not me. So who was it?) */
    const list = [['@her'], [0.15], ['ch55k1', 0.3]].concat(L.has('H') ? [['ch55k0', 0.35]] : [], [['zv55k1', 0.3], ['ch55k7', 0.4], ['zv55k5', 0.3], ['ch55k2', 0.4], ['@hold'], [1.9], ['@stop']]);
    const T = tl(lead, list); T.end = T.stop + 0.2; return T;
  }
  /* THE SECOND: his answer (the truth, or the pipes: the ledger's P) and hers to it, a blow through her open door, and he
     follows her into her room */
  function knockClockB(L) {
    /* (R95: after the blow through her door, "It's strange.. come and listen for yourself.", and she goes; he follows, his thought over it, into her room: c_yfilm.js picKnockB) */
    const list = (L.has('P') ? [['zv55k3', 0.35], ['ch55k4', 0.7]] : [['zv55k2', 0.35], ['ch55k3', 0.7]]).concat([['@turn'], [1.25],
                  ['ch55k6', 0.3], ['@follow'], [2.0], ['zv55k4', 2.2], ['@stop']]);        // (R93, 23 Dec 2026: her way through her room at her own pace: his thought comes as the picture finds the room, and she reaches the glass before play begins)
    const T = tl(0.3, list); T.end = T.stop + 0.4; return T;
  }
  function filmKnockB(c, s, api) {
    const { tr, step, rawK, stage } = api, T = knockClockB(ledgerOf(api)), F = stage.films.films.knockB(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.knockB) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE knockB
    }
    /* (M8) a blow through her open door as she turns to look; her room's air as he follows her in (c_yfilm.js) */
    { const sfx = api.sfx; sfx(T.turn - 0.35, 'u55bang2', 0.95); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }
  function filmKnock(c, s, api) {
    const { tr, step, rawK, stage } = api, T = knockClock(ledgerOf(api), stage.films.films.knockLead ? stage.films.films.knockLead() : 0.6), F = stage.films.films.knock(T);
    stage.films.KN = T;                                                 // (its clock, for the probe that photographs it: e5c5knock.mjs)
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.knock) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE knock
    }
    /* (M8) his door opening on her; the knock's own music under her questions, taken down as the film hands to the choice */
    { const sfx = api.sfx, op = Math.max(0.05, T.her - 1.25); sfx(op, 'u55door', 0.65); sfx(0.0, 'u55mknock', 0.75); api.sfxFade(T.end - 1.2, T.end - 0.05, 'u55mknock'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F2 · THE MIRROR (the plan's 8): from play, not skippable the first time (c_play.js mirrorSoon: kit.film's noSkip): one
     side of her mirror shaking, neither of them near it; her hand on his sleeve; the familiar feeling; her face; the
     question opens (c_play.js askBegin). (M6: QUICK, "Catch her", as her heel catches her suitcase) */
  const MR55 = (() => {
    /* (R52) the trip's tail long enough for the whole fall in the same take: held, pulled up and turned to him; not held, to
       the floor (c_yfilm.js fallAt) */
    /* (R55 to R57: it begins on their talk, "Okay. So what do we do? Call the front desk?" / "Wait. Listen.", and the wall
       answers; as it shakes she says what she sees, he tells her to stay back, and she steps back into the fall) */
    /* (R87: her shriek as her heel catches; the fall itself runs on into the second film, all at one slow pace: c_yfilm.js FALL55) */
    const T = tl(0.4, [['ch55m7', 0.35], ['zv55m5', 1.0], ['@b1'], [1.35], ['@b2'], [1.25], ['@b3'], [1.0], ['ch55m1', 0.4], ['zv55m1', 0.3],
                       ['ch55m5', 0.25], ['zv55m3', 0.1], ['@back'], [1.05], ['@trip'], [1.5], ['@stop']]);
    T.end = T.stop; T.ch55m8 = T.trip + 0.02;      // (R125's debug: a moment after the trip, where the film stands still under the QUICK instructions until START: she shrieked over the window, and fell without a sound)
    return T;
  })();
  /* THE NIGHT'S FIRST QUICK MOMENT (the plan's 9.2, 9.3): "Catch her", the timed kind's ring closing on her head in 1.2 s
     as her heel catches her suitcase; the film's clock waits on it (eventWait); missed books the ledger's X (her wrist) */
  const QUICK55 = { close: 1.2, fall: 2.4 };
  function filmMirror(c, s, api) {
    const { tr, step, rawK, stage } = api, T = MR55, F = stage.films.films.mirror(T);
    stage.films.MR = T;                                                 // (its clock, for the probe that photographs her fall: e5c5fall.mjs)
    const finePtr = typeof document !== 'undefined' && !!(document.body && document.body.classList.contains('finePtr'));   // (a film walked outside a page, by chaptertest, has no document)
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.mirror) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE mirror
    }
    /* (M8) three blows, one side of her mirror shaking in its frame with each, the glass buzzing; the mark as her heel catches */
    { const sfx = api.sfx;
      /* (23 Dec 2026: each blow set so that its HIT falls as the glass shakes: two of the three takes hold their hit back 0.67 and 0.76 s (sound/picks.json `hit`; play has done so since R48) and were heard that
         long after the mirror had moved; and with each the mirror's own rattle, its hit 0.1 s in: R50, "with a mirror shaking sound") */
      sfx(T.b1 - 1.6, 'u55rattle', 0.14);      // (the first sign: c_yfilm.js `omen`)
      sfx(T.b1 - 0.07, 'u55bang2', 0.95); sfx(T.b1 - 0.1, 'u55rattle', 0.7); sfx(T.b1 + 0.05, 'u55bulge', 0.45);
      sfx(T.b2 - 0.67, 'u55bang', 0.9); sfx(T.b2 - 0.1, 'u55rattle', 0.75); sfx(T.b3 - 0.76, 'u55bang3', 0.95); sfx(T.b3 - 0.1, 'u55rattle', 0.8); sfx(T.b3 + 0.05, 'u55bulge', 0.5);
      sfx(T.trip + 0.02, 'u55quick', 0.8); }
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) her trip, the night's first quick moment, made big and taught where it comes */
    { const oq = { kind: 'timed', ring: true, demo: 'quick', at: stage.films.films.tripAt(), word: finePtr ? DATA.words.quickHerKey : DATA.words.quickHer,
                   open: 0, close: QUICK55.fall, guard: 0.15, slow: stage.films.FALLSLOW || stage.films.QUICKSLOW };
      step(T.trip, () => { if (!c.skipped) stage.films.quickOpen(api.kit, oq); });
      /* (23 Dec 2026, R125's debug: SKIP, on a replay, was booked as a catch missed: she had fallen, the endings and the night's map said so, for a moment he was never given. Skipped, she was caught) */
      api.eventWait(T.trip, oq, (r) => { const got = !!(r && (r.ok || r.skipped)); stage.films.quickShut(api.kit); if (!got) stage.night('X');
        /* (R52) the answer to the fall: held, it unwinds; not held, it goes on to the floor (c_yfilm.js fallAt) */
        if (stage.films.FALL55) stage.films.FALL55.res = got; }); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }
  /* THE SECOND: what followed the catch (caught: "Sorry. Sorry."; missed: "Ah! My wrist..."), the blows settling into a
     rhythm, the familiar feeling, her face; the question opens */
  function mirrorClockB(L) {
    /* (not held: what is left of the fall first, and a breath on the floor after the thud) */
    const list = (L.has('X') ? [['ch55m3', 0.35], ['zv55m4', 0.9]] : [['ch55m2', 0.25], ['zv55m6', 0.25], ['ch55m6', 0.6]]).concat([['@rhythm'], [3.0], ['@close'], [0.5], ['zv55m2', 0.7], ['@face'], [0.3], ['ch55m4', 1.3], ['@stop']]);
    const T = tl(L.has('X') ? 1.9 : 0.35, list); T.end = T.stop + 0.3; return T;
  }
  function filmMirrorB(c, s, api) {
    const { tr, step, rawK, stage } = api, L = ledgerOf(api), T = mirrorClockB(L), F = stage.films.films.mirrorB(T, L.has('X'));
    stage.films.MB = T;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.mirrorB) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE mirrorB
    }
    /* (M8) the blows settled into a rhythm, on the shake's own beats (c_yfilm.js picMirrorB: a beat every 1.43 s from 0.36 s
       after it begins), the banging's three voices in turn; the mirror's music rising under the familiar feeling into its high
       white tone, the thin high tone at the feeling itself; taken down as the question opens */
    { const sfx = api.sfx;
      /* (CP8.4: the first of them 6.1 dB under the music at 0.8, past the 6 dB an effect may sit under the music it lands on;
         the three at the first film's own levels) */
      for (let i = 0, t = T.rhythm + 0.36; t < T.end - 0.4; i++, t += 1.43) {
        if (i % 3 === 0) sfx(t - 0.67, 'u55bang', 0.95); else if (i % 3 === 1) sfx(t - 0.07, 'u55bang2', 0.9); else sfx(t - 0.76, 'u55bang3', 0.95);      // (each take's hit on the shake: 23 Dec 2026)
        sfx(t - 0.1, 'u55rattle', i % 2 ? 0.5 : 0.62); }
      sfx(T.rhythm - 0.4, 'u55mmirror', 0.8);
      sfx(T.close, 'u55tone', 0.6);
      api.sfxFade(T.end - 1.6, T.end - 0.05, 'u55mmirror'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* THE GLIMPSES (the plan's 9.1, 9.3): pressed in Spirit Vision, his sight goes white, a few seconds of what may come
     play through it bleached and cold (the chill, asked of the film), and the white clears on his own view */
  /* (R54 and R57: 1.25 s of his eyes drawn to the thing before the white, 0.35 s before) */
  /* (23 Dec 2026: three pictures a vision, 1.5, 1.4 and 1.4 s, cut at @m1 and @m2) */
  const GL55 = (() => { const T = tl(0, [['@in'], [1.25], ['@vis'], [1.5], ['@m1'], [1.4], ['@m2'], [1.4], ['@out'], [0.45], ['@back'], [0.55], ['@stop']]); T.end = T.stop; return T; })();
  function filmGlimpse(n) {
    return function (c, s, api) {
      const { tr, step, fade, rawK, stage } = api, T = GL55, F = stage.films.films.glimpse(n, T), K = api.kit;
      step(0, () => F.begin(api, s));
      tr(0, T.end, (k, t) => {
        F.frame(t);
        /* (R33's C4: the vision's own look is laid by its picture, GRADES.VISION; the cold at the edges lighter than build
           129's 0.85, which with a white veil left over it read as "a foggy picture of a corridor") */
        const v = t < T.vis ? 0 : t < T.out ? 0.5 : t < T.back ? 0.5 * (1 - (t - T.out) / (T.back - T.out)) : 0;
        if (K && K.chill) K.chill(v, { secs: 0, cine: true });
      }, rawK);
      /* (R33, the AAA pass's C4: "play as visions (a flicker, a shutter, a sound of their own)"): his sight goes white; the
         vision snaps in CLEAR (no veil left over it), a shutter's black blink and a white flicker as it settles, another
         shutter and flicker as it runs, a flash as it is torn away, and the white back to his room. Each blink lasts three
         drawn frames on a phone (v13.1: what must be seen lasts frames as well as time). In time order: a film applies every
         passed track every frame in the order given, so the latest given is the one standing */
      const V = T.vis, M1 = T.m1, M2 = T.m2;                       // (each cut falls under its own blink: black to the first, white to the second)
      fade(V - 0.5, V, 0, 1, '#fff');
      fade(V, V + 0.07, 1, 0, '#fff');
      fade(V + 0.1, V + 0.13, 0, 0.92);
      fade(V + 0.13, V + 0.21, 0.92, 0);
      fade(V + 0.3, V + 0.33, 0, 0.6, '#fff');
      fade(V + 0.33, V + 0.46, 0.6, 0, '#fff');
      fade(M1 - 0.05, M1 - 0.01, 0, 1);
      fade(M1 - 0.01, M1 + 0.04, 1, 1);
      fade(M1 + 0.04, M1 + 0.13, 1, 0);
      fade(M2 - 0.05, M2 - 0.01, 0, 1, '#fff');
      fade(M2 - 0.01, M2 + 0.03, 1, 1, '#fff');
      fade(M2 + 0.03, M2 + 0.16, 1, 0, '#fff');
      fade(T.out, T.out + 0.05, 0, 0.9, '#fff');
      fade(T.out + 0.05, T.out + 0.11, 0.9, 0.2, '#fff');
      fade(T.out + 0.11, T.back, 0.2, 1, '#fff');
      fade(T.back, T.end, 1, 0, '#fff');
      /* (R33's C4) the vision's own sound as his sight goes white, and the same, quieter, as it is torn away (in place of
         M8's thin high tone, which is the connection's own: a glimpse is not the Thevada) */
      { const sfx = api.sfx; sfx(T.in, 'u55glim', 0.85); sfx(T.out - 0.05, 'u55glim', 0.4);
        /* (what each picture shows is heard, far off: his door; the bell on the desk; the hook straining until it gives, the mirror sliding, the suitcase) */
        if (n === 1) { sfx(T.vis + 0.1, 'u55zbreath', 0.5); sfx(T.m1 + 0.02, 'u55door', 0.7); }
        if (n === 2) sfx(T.m1 + 0.05, 'u55deskbell', 0.22);
        if (n === 3) { sfx(T.m1 - 1.91, 'u55creak', 0.8); sfx(T.m1 - 0.1, 'u55rattle', 0.55); sfx(T.m2 - 1.22, 'u55slide', 0.5); }
        if (n !== 1) {      // (R198: his breath as he comes back; in the first of them his own breath is heard all through already)
//@@CUE glimpse
        }
      }
      step(T.end, () => { if (K && K.chill) K.chill(0, { secs: 0 }); F.end(); });
    };
  }

  /* (R33, the AAA pass's F4) THE SEASON'S CLOSE: the engine's hundredth seam plays this after the season's last card (its
     picture c_yfilm.js picClose): the street at first light, his last thought (the case file's own lesson, word for word), and
     the season's credits rolling over the picture to the theme's end: the season's five episodes by the game's own names for
     them, the people he met, the case files it is drawn from, and everyone else's work in the game as its credits panel
     names it. Its words are the sheet's (the finale's own and the game's own, read as the page holds them) */
  const CL55 = (() => {
    const T = tl(1.6, [['zv55e1', 0.9], ['zv55e2', 1.2], ['@roll'], [74], ['@rollEnd'], [0.2], ['@stop']]);
    T.end = T.stop + 4.8; return T;
  })();
  function creditRows() {
    const W = DATA.words, TX = (typeof window !== 'undefined' && window.__TEXT__) || {}, rows = [];
    const plain = (v) => String(v == null ? '' : v).replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&middot;/g, '·').replace(/\s+/g, ' ').trim();
    rows.push({ title: W.titleSeries }, { head: W.credSeason }, { gap: true }, { head: W.credEpisodes });
    for (let n = 1; n <= 5; n++) { const lab = plain(TX['ep' + n + '.label']), tit = plain(TX['ep' + n + '.title']); if (tit) rows.push({ text: (lab ? lab + ' · ' : '') + tit }); }
    rows.push({ gap: true }, { head: W.credPeople });
    for (const nm of String(W.credNames || '').split('\n')) if (nm.trim()) rows.push({ text: nm.trim() });
    rows.push({ gap: true }, { head: W.credBased }, { text: W.credSource }, { text: W.credSourceBy });
    const keys = Object.keys(TX).filter(k => /^credits\.[A-Za-z0-9]+Who$/.test(k));
    if (keys.length) { rows.push({ gap: true }, { head: W.credThanks });
      for (const k of keys) { const lab = plain(TX[k.slice(0, -3)]), who = plain(TX[k]); if (who) rows.push({ text: (lab ? lab + ' · ' : '') + who }); } }
    rows.push({ gap: true }, { gap: true }, { title: W.credEnd });
    return rows;
  }
  function closing(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = CL55, F = stage.films.films.close(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, 2.4, 1, 0);                                  // (out of the episode card's black onto the street at first light)
    fade(T.roll - 1.5, T.roll + 2.5, 0, 0.62);           // (the picture held dim under the credits, never black: v7.7)
    fade(T.rollEnd - 1.0, T.end - 0.4, 0.62, 1);         // (to black with the theme's last notes)
    for (const n of SAID.close) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE close
    }
    api.roll(T.roll, T.rollEnd, creditRows());
    { const sfx = api.sfx; sfx(0.0, 'u55theme', 0.85); api.sfxFade(T.end - 4.0, T.end - 0.2, 'u55theme'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c5 = Object.assign(DATA, {
    build,
    intro,
    /* (22 Dec 2026, R121: "The ending credits scene, i think take that out and keep it safe somewhere first. I want the player to go straight into season 2.") THE SEASON'S CLOSE IS
       OUT OF THE GAME AND KEPT: the line `closing,` stood here until build 157 and is all it takes to put the film back. Everything of it stays where it was, whole and still
       checked (CL55, creditRows and closing above; its picture, c_yfilm.js picClose; its two lines, zv55e1 and zv55e2; its words, a_head.js cred*; its theme is the opening's), and a
       copy of it as it last played is in masters/v33.0/kept/closing with how to put it back. Without it the season's last card ends the run as a last chapter always did, until
       the bridge into season 2 is built */
    films: { knock: filmKnock, knockB: filmKnockB, mirror: filmMirror, mirrorB: filmMirrorB, glimpse1: filmGlimpse(1), glimpse2: filmGlimpse(2), glimpse3: filmGlimpse(3) },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
