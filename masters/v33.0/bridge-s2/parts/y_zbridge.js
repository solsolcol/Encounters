  /* ================================================================ THE BRIDGE INTO SEASON 2, "THROUGH THE MIRROR" (masters/v33.0/parts/y_zbridge.js: its clock, its words, its cues and its switch; its picture:
     c_zzbridge.js). Chad, 22 Dec 2026 (R121): "The ending credits scene, i think take that out and keep it safe somewhere first. I want the player to go straight into season 2. And we will
     start building season 2 too. Think about a cool way to bridge into season 2 that is impressive and exciting with cool effects and sound effects and music." The way it is told: docs/V34.0-S2-BRIDGE.md, 1.

     THE SWITCH. OFF: the season's last card ends the run exactly as it does today; nothing below is ever called, no file of it is asked for, no sound of it is warmed. ON: the engine's hundredth seam
     (`closing`: the film after the season's last card) plays it. What else goes in when it is turned on is written in the bridge's hand-back: its picture's row, its sounds' rows, its line's row. */
  const BRIDGE55 = false;
  /* THE CLOCK (seconds of the film). Three knocks on the glass; the opening of it; through it at `cross`; the first pane goes by at `first`, the last, the fire, at `burn`; the quiet; the bell; his two lines; the
     number's eight digits from `digits`, on "my mobile number", one every `each`; the white, on "I did not believe him"; the cut to black and the season's name */
  const BR55 = { k1: 4.2, k2: 5.9, k3: 7.4, cross: 10.9, first: 14.6, burn: 35.0, bell: 37.3, line: 39.5, line2: 44.55, digits: 46.2, each: 0.26, white: 50.4, cut: 51.35, title: 51.6, end: 58.5 };
  /* (the case file's own words, S2·01, first line; and the casebook's own name for Season 2) */
  const BRWORDS = { s2season: 'Season 2', s2name: 'The Path To Becoming Master Z' };
  /* (R173: "i am not sure whats on the phone at the ending shot?": the case file's own next words, said over it: S2·01's hook, "Then Master Krukai told me something I found difficult to believe — that my mobile
     number carried energy. I did not believe him.") */
  const BRLINE2 = { key: 'zv55s2', who: 'zv', text: 'Then Master Krukai told me my mobile number carried energy. I did not believe him.', secs: 5.76 };
  const BRLINE = { key: 'zv55s1', who: 'zv', text: 'There was a period in my life when my luck and career were at a very low point.', secs: 4.33 };
  function bridge(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = BR55, F = stage.films.films.bridge(T), W = Object.assign({}, BRWORDS, DATA.words);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, 1.0, 0.996, 0.996);                                          // (a hair under black, one step in 255: under a whole black the engine draws nothing, and what this film is made of is drawn once here, unseen)
    fade(1.0, 3.6, 0.996, 0.44);                                             // out of the last card's black, into a room before the day: held down, so the glass is the brightest thing in it
    fade(T.k3 + 0.9, T.cross - 0.25, 0.44, 0);
    fade(T.burn + 0.02, T.burn + 0.24, 0, 1);                            // the fire goes out: nothing at all, for a breath
    fade(T.burn + 0.55, T.burn + 1.5, 1, 0);
    fade(T.white + 0.4, T.cut - 0.1, 0, 1, '#ffffff');                   // the light grows out of the number in the picture; the film's own white takes its corners (the screen's shading lies over any picture)
    fade(T.cut, T.cut, 1, 1);                                            // white to black in one step, on the bell
    /* the world's sound closes as the glass does: heard through it, then under it, then let go as the first pane comes */
    tr(0, T.end, (k, t) => { const K = api.kit; if (!K || !K.hush) return; const a = T.cross + 0.08, b = T.cross + 0.5, c = T.cross + 1.6, d = T.first + 0.3, u = t < a ? 0 : t < b ? (t - a) / (b - a) : t < c ? 1 : t < d ? 1 - (t - c) / (d - c) : 0; K.hush(u * 0.92, { secs: 0, hz: 320 }); }, rawK);
    step(T.line, () => { const K = api.kit, L = (q) => (LINES[q.key] || [])[2] || q.text, at2 = T.line2 - T.line; if (K && K.captions) K.captions([{ at: 0, end: BRLINE.secs + 0.4, text: L(BRLINE), sub: WHO[BRLINE.who] || '' }, { at: at2, end: at2 + BRLINE2.secs + 0.3, text: L(BRLINE2), sub: WHO[BRLINE2.who] || '' }]); });
    /* (a last word of a letter or two never stands alone on a phone's last line: "Master Z" stays together) */
    api.title(T.title, T.end - 0.4, { lines: [{ text: W.s2season, cls: 'sub' }, { text: W.s2name.replace(/ (\S{1,2})$/, '\u00a0$1'), cls: 'main' }], inS: 0.9, outS: 1.4 });
    { const sfx = api.sfx, sfxFade = api.sfxFade;
      /* the knocks: one far off in the black, then three from inside the glass, each answered by the glass itself */
      sfx(0.3, 'u55brlow', 0.62);                                        // (music from its first second to its last: v31.0, R56)
      sfx(0.75, 'u55rap2', 0.20);
      sfx(T.k1, 'u55rap1', 0.42);
      sfx(T.k1 + 0.03, 'u55brdrop', 0.55);
      sfx(T.k2, 'u55rap1', 0.48);
      sfx(T.k2 + 0.03, 'u55brdrop', 0.65);
      sfx(T.k3, 'u55rap3', 0.55);
      sfx(T.k3 + 0.03, 'u55brdrop', 0.8);
      /* the music from the last knock, under the room, and through the glass with him: its last blow is the fire (MUSAT: what second of the file is second 0 of this clock) */
      sfx(T.k3 + 0.05, 'u55bridge', 0.9);
      sfxFade(T.k3 + 0.4, T.k3 + 3.4, 'u55brlow');                       // (and the quiet's own note goes out under it)
      sfx(T.cross - 0.34, 'u55brthru', 0.95);
      sfx(T.first - 0.6, 'u55brpast', 0.85);                             // (every pane's own breath, mixed on this film's clock: masters/v33.0/bridge/sound.sh)
      /* the quiet: one low held note, never silence (v31.0, R56); a temple's bell a long way off; his two lines; the number's digits, each with its own small note */
      sfx(T.burn + 0.5, 'u55brlow', 0.68);
      sfx(T.bell, 'u55brbell', 0.55);
      sfx(T.line, 'zv55s1', 1);
      sfx(T.line2, 'zv55s2', 1);
      sfx(T.digits, 'u55brnum', 0.6);
      sfx(T.cut, 'u55brname', 0.95);
    }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); if (K && K.hush) K.hush(0, { secs: 0 }); F.end(); });
  }
  if (BRIDGE55) { DATA.closing = bridge; Object.assign(DATA.words, Object.assign({}, BRWORDS, DATA.words)); if (!DATA.assets.includes('w55season')) DATA.assets.push('w55season'); }
