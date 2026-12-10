  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v31.0/
     parts/y_endings.js: the plan's 8). Their pictures are c_yfilm.js's (stage.films.end). The registration that names scEndA
     to scEndD stays in z_tail.js. Each a whole story (v21.30), none past the next morning:
       A  "Tell the front desk. Get Desmond another room."  the counter, Pim's quiet change of room, 214, his window, dawn at
          the spirit house, the question on the way to the van
       B  "Get him another room. Then tell everyone to wear their amulets tonight."  the change; his message to the group and
          its replies; Auntie Lily at his door; the lobby at one in the morning, the Itipiso; dawn
       C  "Go back up and talk to it. Maybe it wants something."  up again; his words in the doorway; it comes harder; back
          into the lift; the lobby, Pim
       D  "Go back up and clear it. I pushed it back once already."  up again; into 508; the light on, an ordinary room; the
          lobby; the breakfast corner and the group's messages
     Then the engine's line under the card (zv53A to zv53D: the plan's 7) and the lesson card (DATA.core: the plan's 9).
     EVERY CLOCK is built by tl() from SECS (v5.15). Until a take lands, each line is SHOWN as a caption on its provisional
     length (capAt); once voiced, its literal cue takes the caption's place (v10.2), none past the film's last track (v12.3). */
  /* a line shown where captions go, on its own length (a step: a seek, a skip and a slow phone land on the same words) */
  function capAt(api, t, name) {
    const L = LINES[name]; if (!L) { console.warn('e5c3: no line ' + name); return; }
    api.step(t, () => { const K = api.kit; if (K && K.captions) K.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.3, text: L[2], sub: WHO[L[0]] || '' }]); });
  }
  const END53 = {
    A: (() => { const T = tl(0.6, [['zv53A1', 0.4], ['pm53A1', 0.4], ['pm53A2', 0.5], ['ds53A1', 0.3], ['zv53A2', 0.6], ['@r214'], [1.2], ['ds53A2', 0.4],
                                   ['zv53A3', 0.3], ['ds53A3', 0.8], ['@window'], [1.0], ['zv53A4', 0.8], ['@dawn'], [2.4], ['ds53A4', 0.4], ['zv53A5', 0.3],
                                   ['ds53A5', 0.4], ['zv53A6', 0.6], ['@walk'], [2.4], ['@black']]); T.end = T.black + 1.6; return T; })(),
    B: (() => { const T = tl(0.6, [['@change'], [2.4], ['@phone'], [3.4], ['ly53B1', 0.5], ['vn53B1', 0.6], ['ly53B2', 0.6], ['@lobby'], [1.0], ['pm53B1', 0.8],
                                   ['zv53B1', 1.0], ['@dawn'], [1.6], ['ly53B3', 0.8], ['zv53B2', 0.8], ['@black']]); T.end = T.black + 1.6; return T; })(),
    C: (() => { const T = tl(0.6, [['ds53C1', 0.3], ['zv53C1', 0.6], ['@up'], [2.2], ['@door'], [1.0], ['zv53C2', 0.6], ['@hit'], [2.6], ['@back'], [2.2],
                                   ['@lobby'], [0.8], ['pm53C1', 0.4], ['zv53C3', 1.0], ['zv53C4', 0.8], ['@black']]); T.end = T.black + 1.6; return T; })(),
    D: (() => { const T = tl(0.6, [['ds53D1', 0.3], ['zv53D1', 0.6], ['@up'], [2.0], ['@room'], [4.0], ['@still'], [1.2], ['@lit'], [2.4], ['@lobby'], [0.6],
                                   ['ds53D2', 0.3], ['zv53D2', 0.6], ['ds53D3', 0.8], ['@morning'], [3.0], ['ly53D1', 0.8], ['zv53D3', 1.0], ['@black']]); T.end = T.black + 1.6; return T; })()
  };
  const END_LINES = {
    A: ['zv53A1', 'pm53A1', 'pm53A2', 'ds53A1', 'zv53A2', 'ds53A2', 'zv53A3', 'ds53A3', 'zv53A4', 'ds53A4', 'zv53A5', 'ds53A5', 'zv53A6'],
    B: ['ly53B1', 'vn53B1', 'ly53B2', 'pm53B1', 'zv53B1', 'ly53B3', 'zv53B2'],
    C: ['ds53C1', 'zv53C1', 'zv53C2', 'pm53C1', 'zv53C3', 'zv53C4'],
    D: ['ds53D1', 'zv53D1', 'ds53D2', 'zv53D2', 'ds53D3', 'ly53D1', 'zv53D3']
  };
  function endBegin(k, api, s) { const F = api.stage.films.end(k, END53[k]); F.begin(api, s); return F; }
  function endScene(k) {
    return function (c, s, api) {
      const { tr, step, fade, rawK } = api, T = END53[k]; let F = null;
      step(0, () => { F = endBegin(k, api, s); });
      tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
      fade(0, 0.6, 1, 0);
      for (const n of END_LINES[k]) capAt(api, T[n], n);
      fade(T.black, T.end - 0.2, 0, 1);
      step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); if (F) F.end(); });
      c.keepFade = true; c.endFade = 1;
    };
  }
  const scEndA = endScene('A'), scEndB = endScene('B'), scEndC = endScene('C'), scEndD = endScene('D');
