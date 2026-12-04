  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v30.0/
     parts/y_endings.js: FILMS', M7; begun by WORDS as the skeleton's stubs, TODO-FILM). Their pictures are c_yfilm.js's
     (stage.films.end). The registration that names scEndA to scEndD stays in z_tail.js.
     THE FOUR ENDINGS (the plan's 8), each a whole story (v21.30), none past that night (A, the latest, at first light):
       A  "Keep it safe. When Grandmaster Pho is back, go settle it with him."  the napkin, the top shelf, his message to
          Pho, Pho's voice note, Darren asleep on the bench, the window toward first light; the case's own last words
       B  "Go back to the one who made it and settle it yourself."  the maker on speaker, kind; Pho's call; the master
          called back; his thought
       C  "Just throw it away."  the back lane's bin, the pressure, the amulet up out of the bin, Pho on the phone, the top
          shelf, Darren shaking until he sleeps
       D  "Keep it. It's been good for the shop."  hung back by the till; the walk to the bus stop; Darren's call, his
          voice changing; back through the glass; Pho murmuring it away through the phone
     Then the engine's line under the card (zv52A to zv52D: the plan's 7) and the lesson card (DATA.core: the plan's 9).
     EVERY CLOCK is built by tl() from SECS (v5.15: a measured take moves what follows it). TODAY each line is SHOWN as a
     caption on its provisional length over its place's held picture (no take has landed); FILMS cues each take by its
     literal name once it lands (v10.2: every cue a literal call of the film language's sound verb, which the engine's
     warm scan and chaptertest read), none written past the film's last track (v12.3). */

  /* the message he sends Grandmaster Pho in ending A: WRITTEN on his phone's screen (the plan's 8 A), art in the world, never
     said (TODO-FILM: drawn on the phone; shown here as a caption until then) */
  const MSG_A = 'He’ll go and settle it. With you, when you’re back.';
  /* each ending's clock: its lines in the script's order (SAID), each after the one before with a breath between */
  const END52 = (() => {
    const out = {};
    for (const k of ['A', 'B', 'C', 'D']) {
      const list = [];
      if (k === 'A') list.push(['@msg'], [3.2]);
      for (const key of SAID['end' + k]) list.push([key, 0.7]);
      list.push([1.2], ['@black']);
      const T = tl(0.6, list); T.end = T.black + 1.4;
      out[k] = T;
    }
    return out;
  })();
  /* a line shown as a caption while its take has not landed, on the film's own call (a skip runs it in order) */
  function capLine(api, key) {
    const K = api.kit, L = LINES[key];
    if (K && K.captions && L) K.captions([{ at: 0, end: (SECS[key] || 2.5) + 0.3, text: L[2], sub: WHO[L[0]] || '' }]);
  }
  function capText(api, text, secs) { const K = api.kit; if (K && K.captions) K.captions([{ at: 0, end: secs, text, sub: '' }]); }
  function ending(k, c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = END52[k], F = stage.films.end(k, T.end);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (kk, t) => F.frame(t), rawK);
    fade(0, 0.6, 1, 0);
    if (k === 'A') step(T.msg, () => capText(api, MSG_A, 3.0));
    for (const key of SAID['end' + k]) step(T[key], () => capLine(api, key));
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.endFade = 1; c.keepFade = true;
  }
  function scEndA(c, s, api) { ending('A', c, s, api); }
  function scEndB(c, s, api) { ending('B', c, s, api); }
  function scEndC(c, s, api) { ending('C', c, s, api); }
  function scEndD(c, s, api) { ending('D', c, s, api); }
