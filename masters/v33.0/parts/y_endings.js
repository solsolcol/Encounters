  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v33.0/
     parts/y_endings.js: the plan's 11). Their pictures are c_yfilm.js's (stage.films.end). The registration that names scEndA
     to scEndD stays in z_tail.js. Each a whole story (v21.30), none past the next morning:
       A  "Wait outside. Don't come in until I come out."  she goes; the exchange, alone; she on the corridor's carpet; the
          clerk takes the two key cards without a question; the twelfth floor; her message, "You awake?"
       B  "Come on. We're leaving. Now."  it takes him at the door, she pulling at his arm; the exchange from the doorway;
          "What language was that?"; the twelfth floor; her laugh through the wall, too loud
       C  "Stay next to me. If anything goes wrong, shake me."  she shakes him at the fifth answer, as he asked; it breaks the
          exchange halfway; she cries; she sits in his new room until dawn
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
  /* each ending's clock from its ledger: the connection (@link) and the quiet (@quiet) where the exchange will be played,
     the lobby (@lobby) and what comes after (@after) */
  function endClock(k, L) {
    const P = has(L, 'P'), X = has(L, 'X');
    const link = [['@link'], [0.6], ['zv55l1', 0.8], ['zv55l2', 1.2], ['zv55l3', 1.0], ['@quiet'], [1.0], ['zv55q1', 0.8], ['zv55q2', 1.0]];
    let list;
    if (k === 'A') list = [['ch55a1', 0.6], ['ch55a2', 0.4], ['zv55a1', 0.5]].concat(P ? [['ch55a9', 0.4], ['zv55a9', 0.5]] : [])
      .concat([['zv55a2', 0.8]], link, [['ch55a3', 0.4], ['zv55a3', 0.3], ['ch55a4', 0.4], ['zv55a4', 0.8], ['@lobby'], [0.8], ['ck55a1', 0.4]],
              X ? [['ck55a2', 0.4]] : [], [['ch55a5', 0.8], ['@after'], [1.2], ['ch55a6', 0.6], ['zv55a5', 0.6], ['ch55a7', 0.6], ['zv55a6', 1.6], ['@black']]);
    else if (k === 'B') list = [['ch55b1', 0.5], ['ch55b2', 0.6]].concat(link, [['ch55b4', 0.4], ['zv55b1', 0.4], ['ch55b5', 0.4], ['zv55b2', 0.8], ['@lobby'], [0.8], ['ck55b1', 0.4]],
              X ? [['ck55b2', 0.4]] : [], [['@after'], [1.0], ['zv55b3', 0.8], ['ch55b6', 1.6], ['@black']]);
    else if (k === 'C') list = [['ch55c1', 0.4], ['zv55c1', 0.6]].concat(link, [['ch55c2', 0.6], ['ch55c3', 0.5], ['zv55c2', 0.8], ['@lobby'], [1.0], ['@after'], [0.8], ['ch55c4', 0.6],
              ['zv55c3', 1.6], ['@black']]);
    else list = [['ch55d1', 0.4], ['zv55d1', 0.5]].concat(has(L, 'P') ? [['ch55d2', 0.6]] : [['ch55d9', 0.4], ['ch55d8', 0.6]], link,
              [['ch55d3', 0.5], ['ch55d4', 0.6], ['zv55d2', 0.8], ['@lobby'], [0.6], ['ch55d5', 0.3], ['ck55d1', 0.8], ['zv55d3', 0.8], ['@after'], [1.4], ['ch55d6', 1.6], ['@black']]);
    const T = tl(0.8, list); T.end = T.black + 1.6; return T;
  }
  function endRun(k, c, s, api) {
    const { tr, step, fade, rawK } = api, T = endClock(k, ledgerOf(api)); let F = null;
    step(0, () => { F = api.stage.films.end(k, T); F.begin(api, s); });
    tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
    fade(0, 0.6, 1, 0);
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
  }
