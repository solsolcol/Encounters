  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v33.0/
     parts/y_endings.js: the plan's 11). Their pictures are c_yfilm.js's (stage.films.end). The registration that names scEndA
     to scEndD stays in z_tail.js. Each a whole story (v21.30), none past the next morning:
       A  "Wait outside. Don't come in until I come out."  she goes; the exchange, alone; she on the corridor's carpet; the
          clerk takes the two key cards without a question; the twelfth floor; her message, "You awake?"
       B  "Come on. We're leaving. Now."  it takes him at the door, she pulling at his arm; the exchange from the doorway;
          "What language was that?"; the twelfth floor; her laugh through the wall, too loud
       C  "Stay next to me. If anything goes wrong, shake me."  she shakes him at the fifth answer, as he asked; it breaks the
          exchange halfway; she cries; they wait in the lobby for the light, the night clerk at his desk, she asleep in its
          armchair (R37: strictly platonic; it was his new room)
       D  "It's just the pipes. Swap rooms with me and go to sleep."  she in his room, alone with it on the other side of the
          wall; her knocks, her scream; "It wasn't the pipes. You knew."; a room on another floor; breakfast for one
     Then the engine's line under the card (zv55A to zv55D: the plan's 10) and the lesson card (DATA.core: the plan's 12).
     EVERY CLOCK is built by tl() from SECS (v5.15), at the scene's start, from what the night left (the plan's 9.4: the
     ledger, read off the stage); every line a literal cue the warm scan can read (v10.2), none past the film's last track
     (v12.3). THE M1 SKELETON: the lines in order over their places; THE EXCHANGE (the plan's 9.5) is M6's */
  /* a line shown where its take has not landed: its words at the foot of the screen for its length, from its own start */
  function capAt(api, t, name) {
    const L = LINES[name]; if (!L) { console.warn('e5c5: no line ' + name); return; }
    if (!Number.isFinite(t)) return;
    api.step(t, () => { const K = api.kit; if (K && K.captions) K.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.3, text: L[2], sub: WHO[L[0]] || '' }]); });
  }
  /* WHAT THE NIGHT LEFT (the plan's 9.4), read off the stage as the ending begins */
  const ledgerOf = (api) => new Set((api && api.stage && api.stage.ledger) ? api.stage.ledger() : []);
  const has = (L, c) => L.has(c);
  /* THE EXCHANGE, PLAYED (M6, CP6.2; the plan's 9.5, the case's heart, in all four endings; R28 and R29, 20 Dec 2026: no more
     held breaths). SEVEN ANSWERS: six of them ANSWER IT (the echo kind: the wall knocks a rhythm on the glass and speaks its
     own language; he taps the same rhythm back, a whispered syllable of the voice in his mouth a tap; a round answered
     pushes the shape back, a dot let pass cracks the glass, Sanity -1, a round lost Sanity -4, every round faster: the loop
     below), each answered on by the voice in his mouth for `ans` seconds of the film (the white at the edges of his sight
     brightening). AT THE FIFTH,
     DON'T MOVE (the hold kind's ring, 8 s, the film running on under it while the shape presses out of the glass toward
     him): held, it sinks back; flinched, the glass cracks where it touched, Sanity -10, and it comes again (a second DON'T
     MOVE, 6 s). After the seventh, THE QUIET; then (A, B, D) the hook the night loosened gives: QUICK "Catch it" (caught:
     set down face in; missed: it drops onto the dressing table and the glass breaks); then THE INSTINCT, CHANGE THE ROOM,
     pressed (never a timer). EACH ENDING'S OWN: B, Cheryl pulls his arm and says his name as the second answer begins;
     C, she shakes him at the fifth as he asked: the shape snaps back, the mirror lurches off a hook (QUICK at once), then it
     takes him again with a second DON'T MOVE; D, her knocks through the wall just as he must answer the second and third,
     her scream through the wall at the fifth. "Hello?" (the ledger's H) makes the first two rounds faster; A with the pipes
     (P) has her argue at the door and a QUICK to open it for her (missed: the first round is faster). Sanity at 12 or under:
     he blacks out, and the rest runs without him (the plan's 9.6) */
  const EXCH = { fast: 0.88, ans: 3.4, dm: 8.0, dm2: 6.0, held: 4, miss: 1, flinch: 10, floor: 12, close: 1.15 };
  /* each ending's clock from its ledger: the connection (@link), the seven answers (@a1 to @a7, the fifth DON'T MOVE at
     @dm and @dm2), the quiet (@quiet), the hook and its catch (@hook, @catch), the instinct (@change), the lobby (@lobby)
     and what comes after (@after) */
  /* THE THEVADA'S VOICE (M8, CP8.2; the plan's 4.5 and 14): his own voice in words of no language, never captioned, each
     answer a different take of the pool (POOLS.tv) and never the same twice running; each ending begins the pool at its own
     place, so the four hear different words (the same on a replay). An answer lasts its take and a breath after it, never
     less than EXCH.ans; a take not yet landed passes in EXCH.ans, as before. At DON'T MOVE the voice speaks to the shape,
     close (zv55v11; not in C, where she shakes him out of it at 2.4 s), and the fifth answer, or the second DON'T MOVE, is
     zv55v12 */
  const TV_FROM = { A: 0, B: 2, C: 4, D: 6 };
  function tvTakes(k) { const P = POOLS.tv || [], o = {}; [1, 2, 3, 4, 6, 7].forEach((i, j) => { o[i] = P.length ? P[((TV_FROM[k] || 0) + j) % P.length] : null; }); return o; }
  const tvSecs = (n) => (n && VOICED.has(n) && Number.isFinite(SECS[n])) ? SECS[n] : 0;
  const ansLen = (k, i) => Math.max(EXCH.ans, tvSecs(tvTakes(k)[i]) + 0.3);
  const dm2Len = () => Math.max(EXCH.dm2, tvSecs('zv55v12') + 0.25);
  function endClock(k, L) {
    const P = has(L, 'P'), X = has(L, 'X');
    const link = [['@link'], [0.6], ['zv55l1', 0.5],
      ['@a1'], [ansLen(k, 1)], ['zv55l2', k === 'B' ? 4.75 : 0.4],      // (in B she pleads before the wall knocks again: ch55b3, below)
     
      ['@a2'], [ansLen(k, 2)], ['@a3'], [ansLen(k, 3)], ['@a4'], [ansLen(k, 4)],
      ['zv55l3', 0.3], ['@dm'], [EXCH.dm + 0.8], ['@dm2'], [dm2Len() + 0.8],
      ['@a6'], [ansLen(k, 6)], ['@a7'], [ansLen(k, 7)],
      ['@quiet'], [0.8], ['zv55q1', 0.5]].concat(k === 'C' ? [] : (k === 'B' ? [['@walkin'], [4.4]] : []).concat([['@hook'], [1.3], ['@catch'], [1.5]]), [['zv55q2', 0.4], ['@change'], [0.8]]);
    let list;
    /* (R96 and R97, 22 Dec 2026: "Overall the dialogues seem too cut and short ... it seems to jump through alot of missing context") each conversation whole, in the order it would be had.
       (M7: the gaps are the staging's: her walk out of the room, his to the door and back with the pipes, his across the room to the glass in B, his out to her: c_yfilm.js endPic)
       (R93, 23 Dec 2026: each of her walks at her own pace, 0.92 m/s then, 1.15 since R207 and a hurry in B, whose gap is 2 s shorter for it: 2 s more for her way out in A, 1.5 at the door with the pipes, 1.4 to the door in B, 1.5 out and 0.8 up the corridor in D) */
    if (k === 'A') list = [['zv55a0', 0.3]].concat(P ? [['ch55a9', 0.3], ['zv55a9', 0.35], ['ch55a2', 2.7], ['@door'], [3.7]] : [['ch55a1', 0.3], ['zv55a1', 0.35], ['ch55a2', 5.0]])
      .concat([['zv55a2', 0.9]], P ? [[0.9]] : [], link, [['@out'], [5.0], ['ch55a3', 0.35], ['zv55a3', 0.35], ['ch55a4', 0.25], ['ch55a10', 0.4], ['zv55a7', 0.45], ['zv55a4', 0.35],
                                          ['ch55a11', 0.3], ['zv55a8', 0.9], ['@lobby'], [1.0], ['ck55a1', 0.35]],
              X ? [['ck55a2', 0.3]] : [], [['ch55a5', 1.0], ['@after'], [7.2], ['ch55a6', 0.5], ['zv55a5', 0.6], ['ch55a7', 0.5], ['zv55a6', 2.2], ['@black']]);
    else if (k === 'B') list = [['zv55b0', 0.25], ['ch55b1', 4.0], ['ch55b2', 0.7]].concat(link, [['@out'], [3.6], ['ch55b4', 0.35], ['zv55b1', 0.35], ['ch55b5', 0.4], ['zv55b2', 0.5], ['ch55b7', 0.35], ['zv55b4', 1.0],
                                          ['@lobby'], [1.0], ['ck55b1', 0.35]],
              X ? [['ck55b2', 0.3]] : [], [[4.6], ['@after'], [6.2], ['zv55b3', 1.2], ['ch55b6', 2.0], ['@black']]);
    /* (C: R37, 21 Dec 2026: the two of them in the lobby with the night clerk till the morning, never in his room) */
    else if (k === 'C') list = [['zv55c0', 0.3], ['ch55c1', 0.35], ['zv55c1', 0.9]].concat(link, [[0.6], ['ch55c3', 0.45], ['zv55c2', 1.0], ['@lobby'], [1.0], ['ch55c4', 0.23], ['zv55c5', 0.8], ['ch55c5', 0.5], ['zv55c4', 1.6], ['@after'], [0.8],
              ['zv55c3', 1.6], ['@black']]);
    else list = [['zv55d0', 0.3], ['ch55d1', 0.35], ['zv55d1', 0.4]].concat(has(L, 'P') ? [['ch55d2', 7.3]] : [['ch55d9', 0.4], ['ch55d8', 7.3]], link,
              [['@out'], [6.0], ['ch55d3', 0.45], ['ch55d4', 0.5], ['zv55d2', 0.5], ['ch55d10', 1.6], ['@lobby'], [0.9], ['ch55d5', 0.35], ['ck55d1', 1.2], ['zv55d3', 1.0], ['@after'], [1.6], ['ch55d6', 1.8], ['@black']]);
    const T = tl(0.7, list); T.end = T.black + 1.6; T.musLate = X ? { A: 3.2, B: 1.2, C: 0, D: 0 }[k] : 0;      // (how much later its music comes in, where she FELL, her wrist making the ending longer: scEndA, scEndB)
   
    /* (the voice in his mouth, by its takes' own moments, so his lips say it: c_zface.js) */
    { const TV = tvTakes(k); for (const i of [1, 2, 3, 4, 6, 7]) if (TV[i]) T[TV[i]] = T['a' + i] + 0.05; if (k !== 'C') T.zv55v11 = T.dm + 0.15; T.zv55v12 = T.dm2 + 0.1; }
    /* (the lines said INSIDE the exchange, at its own moments: B's "Zav. Please." as the second turn begins; C's "Zav! Zav,
       wake up!" as she shakes him at the fifth) */
    if (k === 'B') T.ch55b3 = T.a2 - 4.35;      // (24 Dec 2026, found by a reader of the whole run: her plea was two words when it was laid on the round's first instant; four seconds long since R96, it drowned two of the four knocks he is asked to listen for and answer, 18 and 22 dB under her)
    if (k === 'C') T.ch55c2 = T.dm + 2.4;
    return T;
  }
  function exchange(k, c, api, T, L) {
    const { rawK } = api, K = api.kit, S = api.stage, EX = S.films.ex, REC = S.films.rec, D = DATA.words;
    const first = !(S.sealed && S.sealed());
    /* (every moment at a time the clock really has: a time that is not a number is said on the console and left out, never
       run at the film's first frame, which is what an unnamed moment did on its first build) */
    const ok = (t, what) => { if (Number.isFinite(t)) return true; console.warn('e5c5: the exchange has no time for ' + what); return false; };
    const step = (t, fn) => { if (ok(t, 'a step')) api.step(t, fn); };
    const tr = (t0, t1, fn, e) => { if (ok(t0, 'a track') && ok(t1, 'a track')) api.tr(t0, t1, fn, e); };
    const waitAt = (t, o, done) => { if (ok(t, 'a moment')) api.eventWait(t, o, done); };
    const fine = typeof document !== 'undefined' && !!(document.body && document.body.classList.contains('finePtr'));
    /* (23 Dec 2026, R125's debug: SKIP, on a replay, ran the whole exchange in one instant: each round answered `skipped` was taken for a round lost, 24 of his sanity gone, two dozen sounds started
       at once over the outcome card, a rank booked for a night nobody played. A skipped ending is not played: no sound, no price, no record) */
    const snd = (n, v = 0.8, pan = 0, rate = 1) => { if (S.sfx && !c.skipped) S.sfx(n, v, pan, rate); };
    /* (and the voice in his mouth, a world's sound the film's end does not stop, is let down with a skipped ending: it talked on over the outcome card, up to eight seconds, and held back the line said there) */
    let mouth = null;
    const speakTv = (n, v) => { if (!c.skipped && S.tv) mouth = S.tv(n, v) || null; };
    const tvStop = () => { const q = mouth; mouth = null; if (!q || !q.stop || !q.context) return;
      try { const x = q.context.currentTime, g = q.__g && q.__g.gain; if (g) { g.cancelScheduledValues(x); g.setValueAtTime(g.value, x); g.linearRampToValueAtTime(0.0001, x + 0.3); } q.stop(x + 0.32); } catch (e) { /* it has ended */ } };
    const now = () => performance.now() / 1000;
    const sane = () => { const v = K && K.stat ? K.stat('sanity') : 100; if (v != null && v <= EXCH.floor && !EX.black) { EX.black = true; REC.black = true;
      snd('u55blackout', 0.9, 0); if (K && K.edge) K.edge({ color: [255, 255, 255], k: 1, secs: 1.2, cine: true }); } };
    /* the connection: the white comes in at the edges of his sight; the room's own voice will speak through the glass */
    /* (a crack only ever grows: a smaller crackS is a larger crack, 3 a hand's width, 0.66 the whole glass) */
    const crackTo = (sz) => { EX.crackS = EX.crack ? Math.min(EX.crackS, sz) : sz; EX.crack = 1; };
    /* ONE TRACK DRAWS THE EXCHANGE, from the film's own clock and what he has done (a film calls every track it has passed on
       every frame with the clock's time, so a track of its own for each piece kept writing its last value over everything
       after it: the shape stayed full on the glass to the end, build 33). While a round of ANSWER IT is open the film's clock
       stands, and the round's own knocks and taps move the glass on the wall clock (EX.echo, EX.bangAt, EX.tapAt, EX.epT) */
    const TV = tvTakes(k);
    const ANS = [1, 2, 3, 4, 6, 7].filter(i => Number.isFinite(T['a' + i])).map(i => ({ at: T['a' + i], len: ansLen(k, i) }));
    const sm = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
    const voiceAt = (t) => {
      for (const a of ANS) if (t >= a.at && t < a.at + a.len) return Math.sin(Math.PI * (t - a.at) / a.len);
      /* (the fifth answer, where the shape sank back with no flinch: the voice answers it) */
      if (Number.isFinite(T.dm2) && !EX.flinch && t >= T.dm2 && t < T.dm2 + dm2Len()) return Math.sin(Math.PI * (t - T.dm2) / dm2Len());
      return 0;
    };
    /* (the shape sinks back in 0.7 s, inside the 0.8 s before the next moment: a breath stands the film's clock, and a shape
       still half out as it opened stood there all through the answer, build 34) */
    const pressAt = (t) => {
      const DM = T.dm, DM2 = T.dm2, d1 = EXCH.dm, d2 = EXCH.dm2;
      if (!(t >= DM)) return 0;
      if (k === 'C') {
        if (t < DM + 2.4) return 0.6 * sm((t - DM) / 2.4);
        if (t < DM2) return 0;
        if (t < DM2 + d2) { const f = EX.flinch2At; return f != null && t >= f ? Math.max(0.3, 1 - (t - f) * 0.6) : 0.9 * sm((t - DM2) / d2); }
        return Math.max(0, 0.9 * (1 - (t - DM2 - d2) / 0.7));
      }
      const f1 = EX.flinch1At, f2 = EX.flinch2At;
      if (t < DM + d1) return f1 != null && t >= f1 ? Math.max(0.35, 1 - (t - f1) * 0.6) : 0.92 * sm((t - DM) / d1);
      if (t < DM2) return f1 != null ? 0.35 : Math.max(0, 0.92 * (1 - (t - DM - d1) / 0.7));
      if (f1 == null) return 0;
      if (t < DM2 + d2) return f2 != null && t >= f2 ? Math.max(0.3, 1 - (t - f2) * 0.6) : 0.35 + 0.57 * sm((t - DM2) / d2);
      return Math.max(0, 0.92 * (1 - (t - DM2 - d2) / 0.7));
    };
    tr(T.link, T.end, (kk, t) => {
      EX.lastT = t;
      /* (no Skip while a moment of it is up: its panel stands at the foot, where the button is, and a skip there would throw
         the moment away; none at all the first time through) */
      c.noSkip = first || !!(K && K.eventActive && K.eventActive());
      EX.voice = t >= T.link && t < T.quiet ? voiceAt(t) : 0;
      if (t >= T.lobby) { if (EX.on) { EX.on = false; EX.shake = 0; EX.ripple = 0; EX.press = 0; EX.ep = 0; EX.epT = 0; EX.ans = 0; if (K && K.edge) K.edge(null); } return; }
      EX.on = true;
      /* the white at the edges of his sight: there through the whole exchange, brighter as the voice in his mouth answers,
         gone in the quiet; all of it in a black-out */
      /* ANSWER IT's own motion, on the wall clock (the film's stands while a round is open): each knock shakes the mirror and
         ripples its glass, each tap of his answer ripples it and flashes the white at his sight's edges; the shape presses out
         of the glass as the call goes on (EX.epT) and is pushed back as he answers; after a round it eases back (a round lost:
         from a surge); his answer's turn (EX.ans) brings his chant up under it (c_yfilm.js endBeds) */
      const w = now(), wdt = Math.min(0.1, Math.max(0, w - (EX.ewLast || w))); EX.ewLast = w;
      const kb = Math.exp(-(w - EX.bangAt) * 6), kt = Math.exp(-(w - EX.tapAt) * 8);
      EX.ep += (EX.epT - EX.ep) * (1 - Math.exp(-wdt / 0.14));
      if (!EX.echo && EX.epT > 0) EX.epT = Math.max(0, EX.epT - wdt * 0.55);
      EX.ans = EX.cue ? Math.min(1, EX.ans + wdt * 4) : Math.max(0, EX.ans - wdt * 1.5);
      let white = t >= T.quiet ? Math.max(0, 0.3 * (1 - (t - T.quiet) / 1.6)) : 0.3 + 0.45 * voiceAt(t) + (EX.echo ? 0.3 * kt : 0);
      if (EX.black) white = t < T.quiet ? 1 : Math.max(0, 1 - (t - T.quiet) / 2.5);      // (he comes to as it goes quiet: held at 1, a player who had blacked out caught the mirror and changed the rooms through a white fog)
      /* (R90: a miss reds the edges of his sight for half a second) */
      const hr = EX.hurtAt > 0 ? Math.exp(-(w - EX.hurtAt) * 3.0) : 0;
      if (K && K.edge) K.edge(hr > 0.1 && !EX.black ? { color: [255, 48, 30], k: Math.min(1, 0.95 * hr), secs: 0.01, cine: true } : { color: [255, 255, 255], k: Math.min(1, white), secs: 0.01, cine: true });
      if (EX.echo) { EX.shake = 0.85 * kb; EX.ripple = Math.max(0.95 * kb, 0.55 * kt); }
      else { EX.shake = 0; EX.ripple = t < T.quiet ? 0.25 * voiceAt(t) : 0; }
      EX.press = Math.max(pressAt(t), EX.ep);
      /* the mirror on its hooks: C's lurch at the fifth; A, B and D's hook giving in the quiet, then caught or fallen */
      if (k === 'C') {
        if (t < T.dm + 2.4) EX.tilt = 0;
        else if (REC.mirror === true) EX.tilt = 0;
        else if (REC.mirror === false) { EX.tilt = 0.3; EX.crack = 1; EX.crackS = 0.66; EX.pc = [0.47, 0.55]; }
        else EX.tilt = 0.24;
      } else if (Number.isFinite(T.hook)) {
        /* (R88: off one hook at once, and swinging on the other: b_world.js mirrorAt) */
        EX.swing = t >= T.hook ? -Math.exp(-(t - T.hook) * 2.6) * Math.cos((t - T.hook) * 7.5) : 0;
        if (t < T.hook) EX.tilt = 0;
        else if (t < T.catch) EX.tilt = 0.22;
        else { const u = t - T.catch;
          /* (sliding while the ring closes, at the film's slowed pace; caught, let down onto the table; missed, it goes) */
          const sl = Math.min(0.42, 0.22 + 1.6 * Math.max(0, u));
          if (REC.mirror === true) { if (u >= 0.62) { EX.pose = 'in'; EX.tilt = 0; } else EX.tilt = sl + (0.7 - sl) * sm((u - 0.24) / 0.38); }
          else if (REC.mirror === false) {
            if (u < 0.36) EX.tilt = Math.min(0.7, sl + 0.4 * Math.max(0, (u - 0.2) / 0.16));
            else { if (EX.pose !== 'broken') snd('u55break', 1.0, -0.3); EX.pose = 'broken'; EX.tilt = 0; EX.crack = 1; EX.crackS = 0.66; EX.pc = [0.47, 0.55]; } }
          else EX.tilt = sl; }
      }
    }, rawK);
    /* A, with the pipes: she argues at the door; a QUICK to open it for her before it takes him */
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) every quick moment made big as it opens (the film slowed, the colour
       draining, his heart: c_yfilm.js quickOpen) and taught, with START, at the first of the sitting */
    const quickAt = (at, o, done, back = 0) => { o.slow = S.films.QUICKSLOW; step(at, () => { if (!c.skipped) S.films.quickOpen(K, o, back); });
      waitAt(at, o, (r) => { S.films.quickShut(K, back); if (!(r && r.skipped)) done(r); }); };
    if (Number.isFinite(T.door)) {
      const D0 = S.films.films.doorAt();
      quickAt(T.door, { kind: 'timed', ring: true, demo: 'quick', at: D0, word: fine ? D.quickDoorKey : D.quickDoor, open: 0, close: EXCH.close, guard: 0.15 },
        (r) => { REC.door = !!(r && r.ok); if (!REC.door) EX.late = true; });
    }
    /* SIX ROUNDS OF ANSWER IT; the fifth answer is DON'T MOVE (R28 and R29, 20 Dec 2026: "the mini game of holding the circle
       while banging is seriously lame and not fun at all, its extremely draggy and pointless"; his tap, "Answer it beat for
       beat": "It bangs and speaks a phrase; you tap the same rhythm back as the Thevada answers through your mouth. Faster
       each round. Good answers push it back into the glass; misses crack the glass and cost sanity"). Each round the wall
       knocks its rhythm on the glass (a knock a dot, its three knocks in turn) and speaks a phrase of its own language as it
       begins; then he taps the same rhythm back, each tap a syllable of the voice in his mouth (Na, Mo, Sa, Ra: every answer
       begins "Na... mo"). A round answered pushes the shape back into the glass and the wall recoils; a dot let pass cracks
       the glass a little more and costs EXCH.miss; a round lost costs EXCH.held, the shape surging and the wall snarling.
       Every round more knocks in about the same time (ROUND). He said "Hello?" to the wall (H): its first two rounds come
       faster (EXCH.fast); in A, the door not opened for her: the first. The engine's kind (`echo`, the ninety-third seam)
       keeps the round's clock and grades each tap by its own time stamp; the film's clock stands while a round is open */
    /* (R90, 22 Dec 2026: "The whole point is to get the rhythm right, and not allow such spamming. There must be hits and misses, timing accuracy, visual cues and feedback for hits or
       misses, screen shake effects, sound effects, etc to make it more engaging") A TAP OFF THE BEAT IS A MISS (the engine's hundred-and-fourth seam, `strict`): it breaks the streak,
       cracks the glass, costs him, and the knock it came before is gone. Each answer is named on its mark as it lands (PERFECT, GREAT, GOOD, TOO EARLY, MISSED) with its streak; a hit
       is a knuckle on the glass, a note higher for each in the streak, and the picture jumps toward it; a miss jolts the whole picture, reds its edges and lets the shape lunge.
       (The rounds' knocks never nearer than 0.23 s: two fingers' time, so each has a window of its own) */
    /* (R90 again, 23 Dec 2026, R125's audit: tapping at one steady rate of about 3 a second passed the later rounds one time in two (their gaps were near one pulse). Searched with the engine's own rules
       (scratch b168/echo): quick knocks and long waits that share no pulse. Now ONE PHRASE that grows by a knock a round (knock-knock ... knock ... knock-knock-knock), its last round its own: steady tapping at any rate
       from 1.5 to 8 a second passes the later rounds under one time in ten, a person 55 ms out 97 times in 100, as before. The first stays three even knocks: it teaches) */
    const ROUND = { 1: [0, 0.6, 1.2], 2: [0, 0.28, 0.95, 1.62], 3: [0, 0.26, 0.92, 1.58, 1.84], 4: [0, 0.26, 0.92, 1.58, 1.84, 2.1],
                    6: [0, 0.26, 0.92, 1.58, 1.84, 2.1, 2.52], 7: [0, 0.24, 0.48, 1.08, 1.68, 1.92, 2.16, 2.4] };
    const WORDS5 = { perfect: D.echoPerfect, great: D.echoGreat, good: D.echoGood }, sayAt = (j, text, tone, big) => { const p = S.films.markAt && S.films.markAt(j); if (p && K && K.pop) K.pop(text, { at: p, tone, big, secs: 0.85, rise: 26, key: 'mk' + j, cine: true }); };
    const RAP = ['u55rap1', 'u55rap2', 'u55rap3'], WALL = ['u55wall1', 'u55wall2', 'u55wall3'], TEP = ['u55tep1', 'u55tep2', 'u55tep3', 'u55tep4'];
    for (const i of [1, 2, 3, 4, 6, 7]) {
      const at = T['a' + i]; if (!Number.isFinite(at)) continue;
      /* (R32 and R33, 21 Dec 2026: the AAA pass's C1) THE ROUND ON THE GLASS: the line at the foot of the screen off (the echo
         kind's `bare`), each knock a mark on the glass where it lands (c_yfilm.js exMarks), a ring closing on each as his
         answer to it comes due; in the last two rounds the knocks move into the room, the headboard, the ceiling, the door,
         and he answers by ear, the marks rising on the glass only as his turn comes */
      const o = { kind: 'echo', beats: ROUND[i].slice(), low: true, hold: 0.9, bare: true, strict: true, tol: [0.055, 0.105, 0.17], pass: 0.6 };
      if (i === 1) Object.assign(o, { label: D.echoTitle, brief: fine ? D.echoBriefKey : D.echoBrief, demo: 'echoglass' });
      let taps = 0;
      const EAR = i >= 6, EPAN = [0.75, -0.05, -0.8];
      o.onFrame = (ph, h, sh) => { EX.eph = ph; EX.eh = h; EX.esh = sh; };
      o.onCall = (b, n) => { snd(RAP[b % 3], 0.95, EAR ? EPAN[b % 3] : -0.35); if (b === 0) snd(WALL[(i - 1) % 3], 0.9, -0.3);
        if (!EAR && EX.mk && EX.mk[b]) EX.mk[b].callAt = now();
        EX.bangAt = now(); EX.epT = Math.min(0.62, 0.18 + 0.44 * (b + 1) / n); };
      /* (his breath drawn as the voice in his mouth is about to answer) */
      o.onCue = () => { EX.cue = true; snd('u55inhale', 0.6, 0);
        /* D: her knock through the wall just as he must answer; B: she pulls at his arm as the second answer begins */
        if (k === 'D' && (i === 2 || i === 3)) snd('u55knock', 0.9, 0.7);
        if (k === 'B' && i === 2 && !EX.pulled) { EX.pulled = true; EX.jolt = 1; EX.joltAt = now(); } };
      o.onTap = (b, g, err, run) => { REC.taps = (REC.taps || 0) + 1;
        if (b < 0) { EX.strayAt = now(); return; }
        EX.tapAt = now(); EX.tapK = g === 'perfect' ? 1 : g === 'great' ? 0.75 : 0.5; REC.hits = (REC.hits || 0) + 1; REC.best = Math.max(REC.best || 0, run || 0);
        if (EX.mk && EX.mk[b]) { EX.mk[b].hitAt = now(); EX.mk[b].g = g; }
        snd(TEP[taps++ % TEP.length], g === 'perfect' ? 0.95 : 0.8, 0); snd(RAP[b % 3], g === 'perfect' ? 0.8 : 0.6, 0.15, 1.12 + 0.06 * Math.min(8, run || 1));
        sayAt(b, WORDS5[g] + (run >= 3 ? '  ' + D.echoRun.replace('{n}', String(run)) : ''), g === 'perfect' ? 'gold' : 'white', g === 'perfect');
        if (K && K.buzz) K.buzz(g === 'perfect' ? 22 : 12);
        EX.epT = Math.max(0, EX.epT - 0.55 / o.beats.length); };
      o.onMiss = (j, why) => { REC.missed++; EX.hurtAt = now(); EX.jolt = Math.max(EX.jolt || 0, 0.55); EX.joltAt = now(); EX.epT = Math.min(0.7, EX.epT + 0.12); if (EX.mk && EX.mk[j]) EX.mk[j].missAt = now(); crackTo(Math.max(1.8, 3.4 - 0.2 * REC.missed));
        snd('u55shard', 0.75, -0.25); snd('u55bang', 0.5, -0.3, 0.8); sayAt(j, why === 'early' ? D.echoEarly : D.echoLate, 'red', false); if (K && K.buzz) K.buzz([50, 30, 70]);
        if (K && K.award) K.award('sanity', -EXCH.miss, { minigame: true }); sane(); };
      /* (its knocks set as the round opens, from what the night has left; a black-out lets every round go at once) */
      step(at, () => {
        const f = (has(L, 'H') && i <= 2) || (i === 1 && EX.late) ? EXCH.fast : 1;
        o.beats = EX.black ? [] : ROUND[i].map(b => b * f);
        EX.echo = true; EX.cue = false; EX.pc = [0.44, 0.6]; taps = 0;
        EX.rn = [1, 2, 3, 4, 6, 7].indexOf(i) + 1;          // (R33's E2: which round this is, 1 to 6: the music rises with it, c_yfilm.js endBeds)
        /* (the marks in a loose ring round where the shape presses, clockwise from the top, a little off true each, inside the
           glass's edges) */
        { const n = o.beats.length, a0 = 1.6 + 0.37 * i;
          EX.mk = o.beats.map((b, j) => { const hj = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453, rj = hj - Math.floor(hj), a = a0 - j * (2 * Math.PI * 0.82 / Math.max(1, n)) + (rj - 0.5) * 0.3;
            return { x: Math.max(0.14, Math.min(0.86, 0.44 + Math.cos(a) * (0.22 + 0.06 * rj))), y: Math.max(0.16, Math.min(0.86, 0.6 + Math.sin(a) * (0.26 + 0.05 * rj))),
                     seed: rj, byEar: EAR, callAt: null, hitAt: null, missAt: null, g: null }; });
          EX.mkEnd = -9; EX.eph = ''; EX.eh = 0; EX.esh = null; }
      });
      waitAt(at, o, (r) => {
        EX.echo = false; EX.cue = false; EX.mkEnd = now();
        if (EX.black || !r || r.aborted || r.skipped || !o.beats.length) { EX.epT = 0; return; }
        REC.beats = (REC.beats || 0) + o.beats.length + (r.extra || 0);
        if (K && K.pop) K.pop(D.echoRound.replace('{h}', String(o.beats.length - (r.misses || 0))).replace('{n}', String(o.beats.length)), { screen: { sx: 0.5, sy: 0.3 }, tone: r.ok ? 'gold' : 'red', big: true, secs: 1.3, rise: 14, key: 'round', cine: true });
        /* answered: the wall recoils and the glass settles; lost: it snarls, the glass cracks, he gasps as the shape surges */
        if (r.ok) { REC.clean++; EX.epT = 0; snd('u55wallback', 0.85, -0.3); snd('u55bangstop', 0.5, -0.3); return; }
        REC.held++; EX.hurtAt = now(); EX.epT = 0.85; snd('u55wallsnarl', 0.95, -0.3); snd('u55crack', 0.9, -0.2); snd('u55gasp', 0.8, 0); crackTo(Math.max(1.6, 2.8 - 0.35 * REC.held));
        if (K && K.award) K.award('sanity', -EXCH.held, { minigame: true }); sane();
      });
      /* (CP8.2) the voice in his mouth answers on, once the round is over */
      step(at + 0.05, () => { if (TV[i]) speakTv(TV[i], 1.0); });
    }
    /* DON'T MOVE AT THE FIFTH (C: she breaks it, the catch at once, and the second always comes). (2.5 s to put a finger
       down: the second comes with no warning after the first, and 1.8 was a scramble) */
    /* (M9, the plan's 17.6: DON'T MOVE read against a real thumb. 8 CSS pixels on a phone is 1.3 mm of glass, and a thumb resting
       on a screen for eight seconds moves its touch's middle by 1 to 2 mm as its contact flattens and lifts, with no flinch in
       it: 14 (2.3 mm) lets a still thumb through, and the startle the probe makes, 26 (4.3 mm), still fails; a mouse held
       still keeps 6) */
    /* (R33, the AAA pass's C2: "DON'T MOVE by the phone itself") on a phone whose motion sensor is sending, the phone's own
       turning judges it (the engine's ninety-seventh seam, `motion`): past 45 degrees a second for an eighth of a second is a
       flinch; anywhere else the finger, as before */
    const dmOpts = (secs) => ({ kind: 'hold', ring: true, secs, grace: 2.5, drift: fine ? 6 : 14, lookTol: 0.06, prompt: fine ? D.stillKey : D.stillTouch, label: D.stillWord, low: true, motion: { limit: 45 } });
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) DON'T MOVE taught where it first comes, with START: the film held on the
       moment the shape is about to press out (a brief of its own: the night's card no longer teaches it) */
    /* (23 Dec 2026, R125's debug: in C the first is hers to break: no ring opens at it, and three seconds later the mirror's quick ring asks for a tap: told there to keep a finger down, he had it
       down as the ring closed. C's one DON'T MOVE is the second, and it is taught there) */
    const stillAt = (k === 'C' ? T.dm2 : T.dm) - 0.05, stillTeach = { kind: 'guard', label: D.stillWord, demo: 'still', brief: fine ? D.stillBriefKey : D.stillBrief, motion: true };
    step(stillAt - 0.01, () => { if (EX.black) stillTeach.brief = ''; });      // (blacked out, nothing is asked of him: no instructions for a game that never comes)
    waitAt(stillAt, stillTeach, () => {});
    step(T.dm, () => { if (K && K.pulse) K.pulse({ bpm: 118, erratic: 0.25, secs: 1.2, sound: 'u55heart', vol: 0.6 }); if (K && K.chill) K.chill(0.4, { secs: 1.5, cine: true }); EX.pc = [0.44, 0.6]; });
    /* (M8) the glass under the pressure as the shape presses out of it */
    step(T.dm + 0.6, () => snd('u55bulge', 0.8, -0.2));
    /* (CP8.2) the voice speaking to the shape as it presses out, close (C: she shakes him out of it at 2.4 s, so it does not
       begin there); the fifth answer, or the voice through the second DON'T MOVE, at dm2 in all four */
    if (k !== 'C') step(T.dm + 0.15, () => speakTv('zv55v11', 0.9));
    step(T.dm2 + 0.1, () => speakTv('zv55v12', 0.95));
    if (k !== 'C') {
      step(T.dm, () => { if (c.skipped || EX.black || !K || !K.event) return;
        K.event(dmOpts(EXCH.dm)).then((r) => { if (r && r.aborted) return; if (r && r.ok) return;
          EX.flinch = true; EX.flinch1At = EX.lastT; REC.flinch++; crackTo(3.0); snd('u55crack', 1.0, -0.2); snd('u55shard', 0.55, -0.25);
          if (K.award) K.award('sanity', -EXCH.flinch, { minigame: true }); sane(); }); });
      /* D: her scream through the wall while he must not move */
      if (k === 'D') step(T.dm + 4.2, () => snd('u55scream', 1.0, 0.75));
      /* the second: only after a flinch; else the shape sinks back and the fifth answer is the voice's */
      step(T.dm2, () => { if (!EX.flinch) return; if (c.skipped || EX.black || !K || !K.event) return;
        K.event(dmOpts(EXCH.dm2)).then((r) => { if (r && (r.ok || r.aborted)) return; EX.flinch2At = EX.lastT; REC.flinch++; crackTo(2.0); snd('u55crack', 1.0, -0.2); snd('u55shard', 0.5, -0.25);
          if (K.award) K.award('sanity', -EXCH.flinch, { minigame: true }); sane(); }); });
    } else {
      /* C: the shape presses; at 2.4 s she shakes him: it snaps back, the mirror lurches off a hook, QUICK at once */
      step(T.dm + 2.4, () => { EX.jolt = 1.2; EX.joltAt = now(); snd('u55creak', 0.9, -0.3); });
      step(T.dm + 2.92, () => snd('u55quick', 0.8, 0));      // (each mark's sound a moment after it opens: where the instructions come first, the film stands at the moment itself until START)
      quickAt(T.dm + 2.9, { kind: 'timed', ring: true, demo: 'quick', at: S.films.films.hookAt(), word: fine ? D.quickMirrorKey : D.quickMirror, open: 0, close: EXCH.close, guard: 0.15 },
        (r) => { REC.mirror = !!(r && r.ok); if (!REC.mirror) snd('u55break', 1.0, -0.3); else snd('u55catch', 0.9, -0.3); }, 0.4);
      step(T.dm2, () => { if (c.skipped || EX.black || !K || !K.event) return;
        K.event(dmOpts(EXCH.dm2)).then((r) => { if (r && (r.ok || r.aborted)) return; EX.flinch = true; EX.flinch2At = EX.lastT; REC.flinch++; crackTo(3.0); snd('u55crack', 1.0, -0.2);
          if (K.award) K.award('sanity', -EXCH.flinch, { minigame: true }); sane(); }); });
    }
    /* (23 Dec 2026, R125's debug: A FINGER PUT DOWN LATE. The hold is counted from the finger, up to 2.5 s after the shape begins, and the shape goes on its own clock: it had sunk back while the ring still
       asked. A finger lifted then left "Keep your finger on the screen" up for seven seconds with nothing there; one that moved then was charged ten, and the shape jumped back out. It is over when the
       shape has gone, 0.7 s after it turns: held till then is held) */
    for (const [t0, d] of [[k !== 'C' ? T.dm : NaN, EXCH.dm], [T.dm2, EXCH.dm2]]) if (Number.isFinite(t0)) step(t0 + d + 0.7, () => { if (!c.skipped && K && K.eventActive && K.eventActive() && K.abortEvent) K.abortEvent(); });
    step(T.a6, () => { if (K && K.pulse) K.pulse(null); if (K && K.chill) K.chill(0, { secs: 1.2, cine: true }); });
    /* (R33, 21 Dec 2026: the AAA pass's E2) A HELD HUSH BEFORE EACH BIG MOMENT: the world's sound drawn down and closed (the
       engine's forty-eighth seam; the voices are off its bus and stay clear) a breath before the shape presses out and before
       the mirror's hook gives, let go the instant it comes; and (E3) his own held breath under DON'T MOVE and the catch */
    const hush = (on, secs) => { if (K && K.hush) K.hush(on ? 0.85 : 0, on ? { secs, floor: 0.35 } : { secs }); };
    step(T.dm - 1.3, () => { if (!c.skipped && !EX.black) hush(true, 0.5); EX.zbT = 0.7; });
    step(T.dm - 0.05, () => hush(false, 0.8));      // (R125's debug: its instructions stand here in A, B and D, and were read in the hush, 10 dB down, for as long as he took)
    step(T.dm, () => hush(false, 0.12));
    step(T.dm + EXCH.dm + 0.5, () => { if (!EX.flinch) EX.zbT = 0; });
    step(T.dm2, () => { EX.zbT = EX.flinch || k === 'C' ? 0.7 : EX.zbT; });       // (C's only DON'T MOVE is this one: his held breath with it)
    step(T.dm2 + dm2Len() + 0.4, () => { EX.zbT = 0; });
    if (Number.isFinite(T.hook)) {
      step(T.hook - 1.1, () => { if (!c.skipped && !EX.black) hush(true, 0.4); EX.zbT = 0.55; });
      step(T.hook, () => hush(false, 0.12));
      step(T.catch + 0.8, () => { EX.zbT = 0; });
    }
    /* (E3) her swallowed sob after what she says through her tears (C). (D had one after "You knew.": R122, 22 Dec 2026, "why are they fighting? They are friends not a couple":
       she asks him plainly now, shaken, and answers him as a friend; nobody cries) */
    if (k === 'C' && Number.isFinite(T.ch55c3)) step(T.ch55c3 + (SECS.ch55c3 || 2.5) + 0.15, () => snd('u55sob', 0.75, 0.1));
    /* THE HOOK GIVES, QUICK "Catch it" (A, B, D) */
    if (Number.isFinite(T.hook)) {
      step(T.hook, () => snd('u55creak', 0.9, -0.3));
      step(T.hook + 0.7, () => snd('u55slide', 0.8, -0.3));
      step(T.catch + 0.02, () => snd('u55quick', 0.8, 0));
      quickAt(T.catch, { kind: 'timed', ring: true, demo: 'quick', at: S.films.films.hookAt(), word: fine ? D.quickMirrorKey : D.quickMirror, open: 0, close: EXCH.close, guard: 0.15 },
        (r) => { REC.mirror = !!(r && r.ok); if (REC.mirror) snd('u55catch', 0.9, -0.3); });
    }
    /* (M8) A's door with the pipes: its mark */
    if (Number.isFinite(T.door)) step(T.door + 0.02, () => snd('u55quick', 0.8, 0));
    /* (M8) the quiet: a long breath out */
    step(T.quiet + 0.2, () => snd('u55exhale', 0.85, 0));
    /* THE INSTINCT: CHANGE THE ROOM, pressed (never a timer: it waits as long as it must, and gives itself after 45 s
       so nothing locks) */
    waitAt(T.change, { kind: 'tap', button: D.changeRoom, prompt: D.changeWhy, secs: 45, low: true }, (r) => { if (!(r && r.skipped)) c.nightPlayed = true; REC.changed = !!(r && r.ok); if (REC.changed) snd('u55change', 0.9, 0); });
    step(T.lobby, () => { if (c.skipped) tvStop(); if (K && K.pulse) K.pulse(null); if (K && K.chill) K.chill(0, { secs: 0.3 }); if (K && K.hush) K.hush(0, { secs: 0.2 }); EX.zbT = 0; });
  }
  /* CHERYL AT THE END (the plan's 9.6: never a number on the screen; read by the card and the endings): from the answer
     first (A calm, B and D shaken, C frightened), then a step worse for each thing she went through: he said "Hello?" to the
     wall in front of her (H), she fell (X), he blacked out in front of her. (R122, 23 Dec 2026: D said "gone home" of the
     ending that was; now she writes that she will meet him in the lobby at nine) */
  function herState(k, L, REC) {
    return Math.min(2, { A: 0, B: 1, C: 2, D: 1 }[k] + (L.has('H') ? 1 : 0) + (L.has('X') ? 1 : 0) + (REC && REC.black ? 1 : 0));
  }
  /* THE NIGHT, THE CARD (the plan's 9.6; CP6.3): opened over the ending's last picture, before its black (the film waits on
     it): the breaths let go in time, DON'T MOVE, the quick moments (catching her, the mirror, A's door), the glimpses, how
     Cheryl is, and a rank: S every one right, A one wrong, B finished, C blacked out; the best kept on this device (a browser
     that keeps nothing shows none). A card, the briefing-only kind (`guard`), its button CONTINUE */
  const BEST55 = 'mz.e5c5.nightBest';
  function nightCard(k, api, T, L, c) {
    const S = api.stage, REC = S.films.rec, W = DATA.words;
    const o = { kind: 'guard', label: W.cardTitle, demo: 'night', brief: '', briefButton: W.cardGo };
    api.step(T.black, () => {
      if (c.skipped && !c.nightPlayed) return;                  // (skipped before the night's game was over: no rank for it)
      const quick = [!L.has('X')].concat(REC.mirror == null ? [] : [REC.mirror], REC.door == null ? [] : [REC.door]);
      const inTime = quick.filter(Boolean).length, wrong = (6 - REC.clean) + REC.flinch + (quick.length - inTime);   // (six rounds of ANSWER IT: the fifth answer is DON'T MOVE)
      const rank = REC.black ? 'C' : wrong === 0 ? 'S' : wrong === 1 ? 'A' : 'B', ord = { S: 0, A: 1, B: 2, C: 3 };
      let old = null; try { old = localStorage.getItem(BEST55); } catch (e) { old = null; }
      if (old && !(old in ord)) old = null;
      if (!old || ord[rank] < ord[old]) { try { localStorage.setItem(BEST55, rank); } catch (e) { /* kept nowhere: shown none */ } }
      const best = old && ord[old] < ord[rank] ? old : null;
      /* (R33, the AAA pass's D4: "the night's map at its end: every choice and moment drawn as a road (his own lit, the roads
         not taken shown locked), each moth and what it changed, then the rank") THE NIGHT AS A ROAD (the engine's ninety-ninth
         seam, `map`): his two choices, each with the road he did not take locked under it and what it changed; catching her;
         his answer, the three he did not give locked under it; how Cheryl is; how he played, on one line (the knocking,
         holding still, the quick moments, the visions: six rows, so a small phone's window holds the road); then the rank,
         the card's own words */
      const H = L.has('H'), P = L.has('P'), X = L.has('X'), seen = ['1', '2', '3'].filter(c => L.has(c)).length;
      const ans = (DATA.choices || []).find(c => c.k === k), others = (DATA.choices || []).filter(c => c.k !== k).map(c => c.text);
      o.map = [
        { what: W.mapRoom, took: H ? W.pickHello : W.pickQuiet, not: H ? W.pickQuiet : W.pickHello, note: H ? W.mapHelloNote : null, good: true },
        { what: W.mapDoor, took: P ? W.pickPipes : W.pickTruth, not: P ? W.pickTruth : W.pickPipes, note: P ? W.mothPipes : W.mothTruth, good: true },
        { what: W.mapFall, took: X ? W.mapFell : W.mapCaught, good: !X },
        { what: W.mapAnswer, took: ans ? ans.text : '', not: others, good: true },
        { what: W.mapHer, took: [W.herCalm, W.herShaken, W.herAfraid][herState(k, L, REC)] },
        { what: W.mapPlayed, took: W.mapScores.replace('{e}', String(REC.clean)).replace('{a}', String(REC.beats ? Math.round(100 * REC.hits / REC.beats) : 0)).replace('{q}', String(inTime)).replace('{m}', String(quick.length)).replace('{v}', String(seen))
            + ' ' + (REC.flinch === 0 ? W.mapHeld : REC.flinch === 1 ? W.mapMoved1 : W.mapMoved.replace('{n}', String(REC.flinch))), good: wrong === 0 }
      ].concat(REC.black ? [{ what: W.mapBlack, took: W.cardBlack, good: false }] : []);
      o.brief = best ? W.cardRankBest.replace('{r}', rank).replace('{b}', best) : W.cardRank.replace('{r}', rank); REC.rank = rank;
    });
    api.eventWait(T.black, o, () => {});
  }
  /* (R33, the AAA pass's C4: the glimpses "flash back when their moment comes ('You saw this.')") A GLIMPSE COMING TRUE, only
     where it was seen (the night's ledger: 1, 2, 3): the mirror off its hook (3) as it begins to slide, before the catch's ring
     (A, B, D: C has no hook); her asleep in the armchair at dawn (2) as C's last place opens; the corridor toward the lift (1)
     as she goes down it in D. As it lands: the vision's own sound, a white flash and a shutter's black blink, the vision's
     look over the picture for a moment and his sight cold at its edges, and the words over it. Given between the ending's
     opening fade and its closing one, so the closing black still stands over everything (a film applies every passed track
     every frame in the order given: endRun) */
  function glimFlash(k, api, T, L, when) {
    const W = DATA.words, F = api.stage.films, K = api.kit, { fade, step } = api;
    const at = [];
    if (has(L, '3') && k !== 'C' && Number.isFinite(T.hook)) at.push(T.hook + 0.1);
    if (has(L, '2') && k === 'C' && Number.isFinite(T.after)) at.push(T.after + 0.05);
    if (has(L, '1') && k === 'D' && Number.isFinite(T.out)) at.push(T.out + 1.0);
    for (const t of at.filter(when)) {
      api.sfx(t, 'u55glim', 0.7);
      fade(t, t + 0.04, 0, 0.85, '#fff');
      fade(t + 0.04, t + 0.12, 0.85, 0, '#fff');
      fade(t + 0.16, t + 0.19, 0, 0.9);
      fade(t + 0.19, t + 0.27, 0.9, 0);
      step(t, () => { if (F.visionLook) F.visionLook(true, 0.06, k === 'C'); if (K && K.chill) K.chill(0.5, { secs: 0.08, cine: true });
        if (K && K.captions) K.captions([{ at: 0, end: 1.15, text: W.glimSaw, sub: '' }]); });
      step(t + 0.75, () => { if (F.visionLook) F.visionLook(false, 0.6); if (K && K.chill) K.chill(0, { secs: 0.6, cine: true }); });
    }
  }
  function endRun(k, c, s, api) {
    const { tr, step, fade, rawK } = api, L0 = ledgerOf(api), T = endClock(k, L0); let F = null;
    /* (the night's game is in every ending: unskippable until the chapter has been finished once) */
    c.noSkip = !(api.stage.sealed && api.stage.sealed());
    api.stage.films.T = T;                                       // (a probe's handle on the ending's clock: tools/probes/e5c5shots.mjs)
    step(0, () => { F = api.stage.films.end(k, T, L0); F.begin(api, s); });
    step(0, () => { if (api.stage.letGoEnd) api.stage.letGoEnd(k); });      // (the other three endings' music and lines let go: c_play.js)
    /* (the exchange first: its one track writes what the frame then draws, in the same frame) */
    exchange(k, c, api, T, L0);
    tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
    nightCard(k, api, T, L0, c);
    fade(0, 0.6, 1, 0);
    /* (R54 and R57: "black only for time passing": the night moves on to the new room, the lobby at first light or the morning,
       through a moment of black, never a bare cut) */
    /* (23 Dec 2026, R125's debug: a film runs every fade it has passed, every frame, in the order given: a vision's flash given after this black and passed before it held the screen clear all through it,
       and whoever had seen the mirror's vision or the corridor's got a bare cut. The flashes before the black are given before it, the one after it after) */
    glimFlash(k, api, T, L0, (t) => t < T.after - 0.5);
    fade(T.after - 0.5, T.after, 0, 1); fade(T.after, T.after + 0.7, 1, 0);
    glimFlash(k, api, T, L0, (t) => t >= T.after - 0.5);
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); if (F) F.end(); });
    c.keepFade = true; c.endFade = 1;
    return T;
  }
  function scEndA(c, s, api) {
    const T = endRun('A', c, s, api);
    for (const n of SAID.endA) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
//@@CUE endA
//@@CUE link
//@@CUE quiet
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; the new room's card and door; her message */
    { const sfx = api.sfx;
      /* (where she fell, her thanks and her wrist make this ending four seconds longer: the piece comes in later under the held note, so it lasts to the last picture.
         R125's debug, 23 Dec 2026: it began before CHANGE THE ROOM was pressed, so every second he took over the press was lost off its end: it begins as he presses) */
      sfx(T.change + 0.05 + T.musLate, 'u55mendA', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendA');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.15, 'u55card', 0.5); sfx(T.after + 0.55, 'u55door', 0.55);
      sfx(T.ch55a6 - 0.7, 'u55phone', 0.6); }
  }
  function scEndB(c, s, api) {
    const T = endRun('B', c, s, api);
    for (const n of SAID.endB) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE endB
//@@CUE link
//@@CUE quiet
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; the new room's card and door */
    { const sfx = api.sfx;
      sfx(T.change + 0.05 + T.musLate, 'u55mendB', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendB');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.15, 'u55card', 0.5); sfx(T.after + 0.55, 'u55door', 0.55); }
  }
  function scEndC(c, s, api) {
    const T = endRun('C', c, s, api);
    for (const n of SAID.endC) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE endC
//@@CUE link
//@@CUE quiet
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; (R37) no card and no door after it: the two of them stay in the lobby
       till it is light, so the morning comes in from the street, the first train far off over the road */
    { const sfx = api.sfx;
      sfx(T.change + 0.05, 'u55mendC', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendC');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.6, 'u55trainfar', 0.4); }
  }
  function scEndD(c, s, api) {
    const T = endRun('D', c, s, api);
    for (const n of SAID.endD) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;
//@@CUE endD
//@@CUE link
//@@CUE quiet
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; the new room's card and door; her message */
    { const sfx = api.sfx;
      sfx(T.change + 0.05, 'u55mendD', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendD');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.3, 'u55tray', 0.45);
      sfx(T.ch55d6 - 0.45, 'u55phone', 0.6); }
  }
