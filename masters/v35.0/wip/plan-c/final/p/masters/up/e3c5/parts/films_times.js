  const RFT = { rise: 0, come: 1.2, contact: 2.2, stand: 3.0, stamp: 5.5, march: 9.0, win: 10.4, desk: 12.4, back: 14.0,
                grab: 15.0, slam: 18.0, flop: 22.0, leave: 24.5, self: 27.0, end: 38.4 };   // (CP12: end 36 → 38.4, "One more" after his line)
  const SFT = { scurry: 0, contact: 2.0, peek0: 3.0, peek: 5.5, scuttle: 9.0, under: 11.0, look: 14.0, coin: 16.0,
                wait: 21.0, leave: 24.0, bonk: 26.0, out: 28.0, little: 33.6, end: 38.0 };   // (CP12: little 32 → 33.6, end 36 → 38)
  /* the little one's film, film M and film K, here at the top level for the same reason (CP12: they were inside build(),
     so the stand-in read them as zeros and could not hold their cues to their lengths). LFT: the tears' line after the
     sob, and COME BACK 5.2 s later so his far voice finishes first and "I have to go back" is done before the quickest
     climb can surface him (lead 0.4 + hold 0.4 s); MFT: the owner's telling (22.6 s) runs over the temple
     to its end; KFT: the card's three asks, each after the one before (10.7, 15.7, 20.2 s) */
  const LFT = { bells: 0, rise: 1.5, go: 3.5, into: 6.0, l1: 9.0, city: 13.0, l2: 16.0, tears: 21.0, tick: 27.0, out: 29.0,
                come: 40.2, climb: 6.6, pull1: 1.5, pull2: 3.4, surf: 46.8, end: 52.6 };   // (v24.7: COME BACK plays — climb, its two pulls; the surfacing after it)
  const MFT = { b1: 2.5, m2: 3.2, m3: 12.8, b2: 21.8, end: 24.8 };
  /* (v24.7, Chad: "the shop owner talks way too long. And the camera is just staying fixed on the shop owner throughout the
     whole talking" — his three asks are 37.2 s now, from 46.6, two sentences cut at their own pauses; and K3 is TEN shots
     cut on his words: s2 the three slid along at their own height, s3 his face nearer, s4 the red one close, s5 the little
     one close, s6 over their heads to him, s7 an arc from the music box round the three, s8 his face from his side, s9 the
     shy one close, s10 his face square to the lens for "Can or not?") */
  const KFT = { k2: 1.5, k3: 13.6, s2: 17.9, s3: 21.1, s4: 25.1, s5: 28.5, s6: 31.9, s7: 34.8, s8: 42.5, s9: 48.2, s10: 50.3, end: 53.0 };

  /* THE ENDINGS' CLOCKS (CP8, §4.8–§4.9): plain numbers at the top level, so a scene, its controller and chaptertest's
     recording stand-in all read the same times (CP7's law: a stand-in stage answers zero). Each ending's shots, then the
     epilogue at `epi` (the same 30 s in every ending, its own times in EPI); `end` is where the card lies over its black.
     DT is ending D's morning at the temple (its own place under the oak since v24.7, on D's clock) */
  /* (v24.7, Chad, of endings A and B: "the ending part is a very long black screen, at least show something rather than such
     a long black screen" — the epilogue went to black at 12.8 s and his last three lines were said over 18 s of it. It
     holds pictures now: `down` the first shot's slow look down onto the three, e2 the lens drawn back across his shop to its
     door, e3 outside his glass, e4 back down the closed mall with his light the last one lit; the black only at fade0) */
  const EPI = { len: 32, down: 12.8, e2: 13.4, e3: 22.9, e4: 26.3, fade0: 30.9, fade1: 31.8 };
  const END = {
    A: { a1: 3.5, a2: 6.0, a2b: 8.6, a3: 13.0, a4: 17.0, vm: 19.5, dark: 25.5, a5: 29.0, gig: 33.0, turn: 34.0,
         a6: 40.0, a6b: 42.5, a6c: 45.0, a6d: 47.5, a7: 50.0, fade: 57.0, epi: 58.5 },
    B: { b1: 4.0, b2: 6.5, b3: 15.0, b4: 17.0, b5: 19.0, b6: 23.0, b7: 28.0, b8: 31.5, b9: 35.0, b10: 47.0, b11: 50.5,
         b12: 56.5, fade: 63.0, epi: 64.5 },
    C: { c1: 4.0, c2: 9.0, c2b: 11.7, c2c: 14.4, c3: 17.0, c4: 22.0, c5: 29.0, c6: 32.5, c7: 40.3, c8: 43.3, c9: 47.8,
         c10: 52.3, c11: 57.3, fade: 67.6, epi: 69.1 },   // (v24.7: from c7 on +3.3 s — his new wish is 6.5 s, the one it replaced 3.6)
    D: { d1: 5.0, d1b: 7.5, d2: 13.0, d2b: 15.5, d2c: 17.0, d3: 19.0, d4: 22.0, d5: 28.0, court: 32.0, home: 94.5, morn: 100.0,
         years: 104.0, y2: 106.5, y3: 107.4, y4: 109.9, y5: 110.8, y6: 113.1, env: 115.0, envBox: 119.3, last: 121.0, fade: 122.1, epi: 123.5 }
  };   // (v24.7: D's morning is under the oak now — the Mettā verse 17.8 s against the Yathā's 12.1, the lights into the crown, and
       //  `morn`, the three lights coming in at his window, before the years — so from `home` on +9.0 s, and from the years +14.5)
  for (const k in END) END[k].end = END[k].epi + EPI.len;
  /* (v24.7) ending D's morning, under the oak: `walk` across the grass to his mat, `kneel`, the monk's teaching, the pour
     (pour0–pour1) and the verse's last lines (`wide`, round the roots), the water given to the earth (earth0–earth1),
     the three lights into the crown and out of it, and `home` */
  const DT = { court: 32.0, bell: 33.1, walk: 35.6, kneel: 40.0, teach: 53.4, pour0: 65.3, pour1: 73.8, wide: 73.8, earth: 82.8,
               earth0: 83.4, earth1: 85.6, lights: 86.0, home: 94.5 };

  /* THE OPENING FILM's clock (CP9, §4.0a): black and the mall's hush; O1, his eyes down the corridor at closing time; O2,
     the owner through his glass; the door's bell; black, and the chapter card over it */
  const OFT = { o1: 3.0, line: 5.0, sh0: 4.6, sh1: 7.6, o2: 14.0, up: 15.6, beckon: 16.6, door: 18.6, open: 19.9,
                black0: 21.5, black1: 22.4, end: 22.8 };   // (CP13, the films' second vision review: in through the doorway, then to black)
  /* O1's walk (CP13): the share of the corridor walked by a share of O1 — eased from the lift over its first 12 %, steady,
     eased to a stop over its last 22 % — and his speed then, which the step's bob rides */
  const WA = 0.12, WB = 0.22;
  const walkV = u => Math.max(0, Math.min(1, u / WA, (1 - u) / WB));
  const walkW = u => (u < WA ? u * u / (2 * WA) : u > 1 - WB ? 1 - WA / 2 - WB / 2 - (1 - u) ** 2 / (2 * WB) : u - WA / 2) / (1 - WA / 2 - WB / 2);

  /* THE HOME FILM's clock (CP9, §4.0c): H1 the door at the first dusk, the lamp, the bag; four close inserts (the three
     set out on the new altar, the box and the card, the first drink, the first stick); H2 the weeks — the altar from the
     bed as the days run, the desk wall (the calendar's days crossed, a receipt each Buddha Day), the three alone in the
     afternoon; H3 tonight at 22:50 — the door in the dark, the shop's bag, the lamp on their faces; its black handed
     to play */
  const HFT = { open: 0.6, lamp: 2.4, ins: 4.0, ins2: 6.3, ins3: 8.6, ins4: 10.8, h2: 13.0, h2b: 20.0, h2c: 23.5, h3: 27.0,
                bag: 29.4, lamp2: 30.6, black0: 33.6, end: 35.0 };

  const smooth = k => k * k * (3 - 2 * k);
  const cl01 = x => Math.max(0, Math.min(1, x));
  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };   // (chapter 4's: World M's scatter)

