  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v33.0/parts/z_tail.js:
     the plan's 8 and 13): the arrival, the knock and the mirror; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Until a take lands each line is SHOWN as a caption (y_endings.js capAt); once voiced, its literal cue (v10.2).
     THE M1 SKELETON: the lines and their order; the music, the sounds and the direction are M7's and M8's */

  /* F0 · ARRIVAL (the plan's 8): the taxi's talk, the porch, the desk, the lift, the corridor and its carpet, their two
     doors; his door opening; play begins in his room, on its light */
  const TITLES55 = 4.6;
  /* (R68) his walk from the taxi through the glass doors to the desk beside her, 11 m at a walker's pace (c_yfilm.js OUTW) */
  const OUTWALK55 = 9.4;
  const OP55 = (() => {
    /* (M7) the back seat's talk, then THE PORCH (@porch): the taxi turning in off the road and stopping, "Hotel, khrap." as it
       stops, then the desk */
    /* (R14, 20 Dec 2026: Chad: "that talk about side by side and snoring is completely unnecessary and disrespectful. Same for
       the carpet mention, totally pointless": the back seat's talk about the carpet, the desk's about snoring and the
       corridor's "Oh. The carpet." are out; the clerk says only the rooms (his take, "side by side" cut out). The cab holds
       on her 2.4 s after his line; the corridor's walk keeps its own length, 4.59 s, now under its music and the corridor) */
    /* (R33, 21 Dec 2026: the AAA pass's E1) THE TITLES first: the crane down onto the street at night under "Master Z's
       Encounters · Season 1 Finale" on the finale's theme, TITLES55 seconds before he begins (the crane takes the same way
       down over the longer time, the taxi coming on from further up the street) */
    /* (R55 to R57, 21 Dec 2026: "There is no need to fabricate those fake background story details." / "Focus on whats really
       happening in that chapter": the two of them talk about the night itself: the traffic at midnight and where the hotel
       is, in the cab; the ninth floor's quiet, out of the lift; good night at their doors) */
    /* (R68, 21 Dec 2026: "You barely improved anything in the intro cutscene") THE ARRIVAL AS ONE FILM (c_yfilm.js picOpen):
       the cab's own turn in under the porch (@porch, 5 s) and its stop; @out, out on the drive, cut on her door: one walk in
       through the glass doors to the desk (OUTWALK55, his walk's own time at a walker's pace); the clerk and the cards; @lift,
       the lift's bell across the lobby and his eyes to it; @ride, cut on the bell to the car going up on nine; @hall, its doors
       open and he walks out behind her; @wipe, his eyes down on the carpet a moment, the walk going on five bays further down; @doors,
       their goodnights (as before), his walk back, his door (@mine) and into his room, the title over it (cardOver) */
    const T = tl(1.2 + TITLES55, [['zv55o1', 0.5], ['ch55o7', 0.35], ['zv55o7', 0.7], ['ch55o8', 0.3], ['zv55o8', 0.9], ['@porch'], [3.6], ['dr55o1', 0.9],
                       ['@out'], [OUTWALK55], ['@desk'], [0.4], ['ck55o1', 0.6], ['ck55o2', 0.5], ['@lift'], [2.0], ['@ride'], [3.2],
                       ['@hall'], [1.1], ['ch55o9', 1.8], ['@wipe'], [4.0], ['@doors'], [0.6], ['ch55o6', 0.3],
                       ['zv55o4', 0.5], ['ch55o10', 0.3], ['zv55o9', 1.6], ['zv55o5', 0.5], ['@mine'], [3.4], ['@stop']]);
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
      sfx(T.porch + 0.4, 'u55trainnear', 0.55);
      /* (R68) her door as she opens it (the cut is on it), then his behind him on the drive; the glass doors sliding apart
         and shut; the bell on the desk; the lift's bell across the lobby and its doors; on nine the bell and its doors */
      sfx(T.out - 0.3, 'u55taxidoor', 0.6);
      sfx(T.out + 0.55, 'u55taxidoor', 0.35);
      sfx(T.out - 0.3, 'u55liftdoor', 0.22);
      sfx(T.out + 6.9, 'u55liftdoor', 0.18);
      sfx(T.desk + 0.5, 'u55deskbell', 0.5);
      sfx(T.lift + 0.15, 'u55ding', 0.5);
      sfx(T.lift + 0.4, 'u55liftdoor', 0.45);
      sfx(T.hall - 0.35, 'u55ding', 0.55);
      sfx(T.hall + 0.0, 'u55liftdoor', 0.6);
      sfx(T.doors + 0.6, 'u55card', 0.55);
      sfx(T.zv55o9 + 2.5, 'u55doorshut', 0.45);                   // (her door shutting behind him as he walks back to his: c_yfilm.js picOpen)
      sfx(T.mine - 0.5, 'u55card', 0.6);
      sfx(T.mine + 0.05, 'u55door', 0.65);
      api.sfxFade(T.end - 3.0, T.end - 0.1, 'u55marrive'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F1 · THE KNOCK (the plan's 8, 9.3), in two films with the night's second CHOOSE between them, made in play as she
     waits at his door (c_play.js doorChoice). THE FIRST: from play, as he answers his door: her two questions (and first,
     if he called out to the wall, "It was right behind my bed!"), his answer, "Then who's knocking?", and she waits */
  /* (R54 and R57: the film is one take from where the knock found him; `lead` the time his walk to the door and its opening
     take before her first line, c_yfilm.js knockLead) */
  function knockClock(L, lead = 0.6) {
    const list = (L.has('H') ? [['ch55k0', 0.4]] : []).concat([['@her'], [0.2], ['ch55k1', 0.5], ['zv55k1', 0.3], ['zv55k5', 0.4], ['ch55k2', 0.5], ['@hold'], [0.9], ['@stop']]);
    const T = tl(lead, list); T.end = T.stop + 0.2; return T;
  }
  /* THE SECOND: his answer (the truth, or the pipes: the ledger's P) and hers to it, a blow through her open door, and he
     follows her into her room */
  function knockClockB(L) {
    /* (R55 to R57: after the blow through her door she turns back to him, "Come and listen. Please.", and goes) */
    const list = (L.has('P') ? [['zv55k3', 0.4], ['ch55k4', 0.6]] : [['zv55k2', 0.4], ['ch55k3', 0.6]]).concat([['@turn'], [1.0],
                  ['ch55k6', 0.3], ['@follow'], [0.6], ['zv55k4', 2.6], ['@stop']]);
    /* (M7: 2.6 s after his line, not 1.0: his walk after her to her door and in, at a walker's pace, c_yfilm.js picKnockB) */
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
    { const sfx = api.sfx; sfx(T.turn - 0.35, 'u55bang2', 0.85); }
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
    { const sfx = api.sfx, op = Math.max(0.05, (T.ch55k0 != null ? T.ch55k0 : T.her) - 1.25); sfx(op, 'u55door', 0.65); sfx(0.0, 'u55mknock', 0.75); api.sfxFade(T.end - 1.2, T.end - 0.05, 'u55mknock'); }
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
    const T = tl(0.4, [['ch55m7', 0.3], ['zv55m5', 1.0], ['@b1'], [1.3], ['@b2'], [1.1], ['@b3'], [0.4], ['ch55m1', 0.6], ['zv55m1', 0.3],
                       ['ch55m5', 0.15], ['zv55m3', 0.1], ['@back'], [1.1], ['@trip'], [2.6], ['@stop']]);
    T.end = T.stop;
    return T;
  })();
  /* THE NIGHT'S FIRST QUICK MOMENT (the plan's 9.2, 9.3): "Catch her", the timed kind's ring closing on her head in 1.2 s
     as her heel catches her suitcase; the film's clock waits on it (eventWait); missed books the ledger's X (her wrist) */
  const QUICK55 = { close: 1.2, fall: 1.5 };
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
      sfx(T.b1, 'u55bang2', 0.95); sfx(T.b1 + 0.05, 'u55bulge', 0.45);
      sfx(T.b2, 'u55bang', 0.9); sfx(T.b3, 'u55bang3', 0.95); sfx(T.b3 + 0.05, 'u55bulge', 0.5);
      sfx(T.trip, 'u55quick', 0.8); }
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) her trip, the night's first quick moment, made big and taught where it comes */
    { const oq = { kind: 'timed', ring: true, demo: 'quick', at: stage.films.films.tripAt(), word: finePtr ? DATA.words.quickHerKey : DATA.words.quickHer,
                   open: 0, close: QUICK55.fall, guard: 0.15, slow: stage.films.FALLSLOW || stage.films.QUICKSLOW };
      step(T.trip, () => { if (!c.skipped) stage.films.quickOpen(api.kit, oq); });
      api.eventWait(T.trip, oq, (r) => { stage.films.quickShut(api.kit); if (!(r && r.ok)) stage.night('X');
        /* (R52) the answer to the fall: held, it unwinds; not held, it goes on to the floor (c_yfilm.js fallAt) */
        if (stage.films.FALL55) stage.films.FALL55.res = !!(r && r.ok); }); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }
  /* THE SECOND: what followed the catch (caught: "Sorry. Sorry."; missed: "Ah! My wrist..."), the blows settling into a
     rhythm, the familiar feeling, her face; the question opens */
  function mirrorClockB(L) {
    const list = (L.has('X') ? [['ch55m3', 0.3], ['zv55m4', 0.6]] : [['ch55m2', 0.3], ['ch55m6', 0.6]]).concat([['@rhythm'], [0.6], ['@close'], [0.4], ['zv55m2', 0.8], ['@face'], [0.4], ['ch55m4', 1.2], ['@stop']]);
    const T = tl(0.3, list); T.end = T.stop + 0.3; return T;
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
        if (i % 3 === 0) sfx(t, 'u55bang', 0.95); else if (i % 3 === 1) sfx(t, 'u55bang2', 0.9); else sfx(t, 'u55bang3', 0.95); }
      sfx(T.rhythm - 0.4, 'u55mmirror', 0.8);
      sfx(T.close, 'u55tone', 0.6);
      api.sfxFade(T.end - 1.6, T.end - 0.05, 'u55mmirror'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* THE GLIMPSES (the plan's 9.1, 9.3): pressed in Spirit Vision, his sight goes white, a few seconds of what may come
     play through it bleached and cold (the chill, asked of the film), and the white clears on his own view */
  /* (R54 and R57: 1.25 s of his eyes drawn to the thing before the white, 0.35 s before) */
  const GL55 = (() => { const T = tl(0, [['@in'], [1.25], ['@vis'], [3.4], ['@out'], [0.45], ['@back'], [0.55], ['@stop']]); T.end = T.stop; return T; })();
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
      const V = T.vis, M1 = V + 1.45, M2 = V + 2.5;
      fade(V - 0.5, V, 0, 1, '#fff');
      fade(V, V + 0.07, 1, 0, '#fff');
      fade(V + 0.1, V + 0.13, 0, 0.92);
      fade(V + 0.13, V + 0.21, 0.92, 0);
      fade(V + 0.3, V + 0.33, 0, 0.6, '#fff');
      fade(V + 0.33, V + 0.46, 0.6, 0, '#fff');
      fade(M1, M1 + 0.03, 0, 0.85);
      fade(M1 + 0.03, M1 + 0.11, 0.85, 0);
      fade(M2, M2 + 0.03, 0, 0.45, '#fff');
      fade(M2 + 0.03, M2 + 0.14, 0.45, 0, '#fff');
      fade(T.out, T.out + 0.05, 0, 0.9, '#fff');
      fade(T.out + 0.05, T.out + 0.11, 0.9, 0.2, '#fff');
      fade(T.out + 0.11, T.back, 0.2, 1, '#fff');
      fade(T.back, T.end, 1, 0, '#fff');
      /* (R33's C4) the vision's own sound as his sight goes white, and the same, quieter, as it is torn away (in place of
         M8's thin high tone, which is the connection's own: a glimpse is not the Thevada) */
      { const sfx = api.sfx; sfx(T.in, 'u55glim', 0.85); sfx(T.out - 0.05, 'u55glim', 0.4); }
      step(T.end, () => { if (K && K.chill) K.chill(0, { secs: 0 }); F.end(); });
    };
  }

  /* (R33, 21 Dec 2026: the AAA pass's F2) HER FIRST MESSAGE, from play once his bag is on the rack (c_play.js putBag; its picture
     c_yfilm.js picText): his phone buzzes; his eyes to the window; her message on his phone's screen as the train crosses the
     city below, in her voice; his reply typed and said; his eyes back. The words are on the phone's screen, so no caption */
  const TX55 = (() => {
    const T = tl(0.3, [['@turn'], [0.6], ['@phone'], [0.5], ['@train'], [0.6], ['@msg'], [0.05], ['ch55t1', 0.8], ['@reply'], [0.05], ['zv55t1', 0.6], ['@back'], [1.7], ['@stop']]);
    T.end = T.stop; return T;
  })();
  function filmText(c, s, api) {
    const { tr, step, rawK, stage } = api, T = TX55, F = stage.films.films.text(T), W = DATA.words;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    { const sfx = api.sfx;
//@@CUE text
    }
    api.phone(T.phone, T.back + 0.5, { name: W.phoneCheryl, sub: W.phoneCherylSub, ava: { text: String(W.phoneCheryl || 'C').charAt(0), color: '#7a4a6a' },
      typingWord: W.phoneTyping, msgs: [{ at: T.msg - T.phone, who: 'them', text: LINES.ch55t1[2], typing: 1.0 },
                                        { at: T.reply - T.phone, who: 'me', text: LINES.zv55t1[2], typing: 1.1 }] });
    { const sfx = api.sfx; sfx(0.05, 'u55phone', 0.6); }
    step(T.end, () => F.end());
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
    closing,
    films: { text: filmText, knock: filmKnock, knockB: filmKnockB, mirror: filmMirror, mirrorB: filmMirrorB, glimpse1: filmGlimpse(1), glimpse2: filmGlimpse(2), glimpse3: filmGlimpse(3) },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
