/* tools/filmcheck/films/e5c5.js · THE FINALE'S TABLE FOR THE MOTION CHECK (cut out of page.js, 24 Dec 2026: every word of it as it stood there): its films and their clocks, where play has everybody
   as one begins, the taxi, the doors, how near the two may stand, how fast each may walk. What each word means: films/README.md. Evaluated inside the chapter's own closure */
(K) => {
  const { V, at, NAME } = K, FM = FILMSAPI.films, S0 = new Set(), LX = new Set(['X']), LP = new Set(['P']);
  const fallClock = (T, held) => { const FS = FILMSAPI.FALLSLOW || { k: 0.24, w: 0.62 }, win = typeof QUICK55 !== 'undefined' ? QUICK55.fall : 2.4, t1 = T.trip + Math.min(FS.w, FS.k * win); return (t) => { if (t >= t1 && FILMSAPI.FALL55 && FILMSAPI.FALL55.res === null) FILMSAPI.FALL55.res = held; return t >= T.trip && t < t1 ? FS.k : 1; }; };
  const FILMS = {
    open: () => [FM.open(OP55), OP55],
    knock: () => { at(2.3, -24.4, 3.1); const T = knockClock(S0, FM.knockLead()); return [FM.knock(T), T]; },
    knockH: () => { at(5.2, -26.2, 1.5); const T = knockClock(new Set(['H']), FM.knockLead()); return [FM.knock(T), T]; },
    knockB: () => { const T = knockClockB(S0); return [FM.knockB(T), T]; }, knockBP: () => { const T = knockClockB(LP); return [FM.knockB(T), T]; },
    glimpse1: () => { at(5.4, -29.4, 0); return [FM.glimpse(1, GL55), GL55]; }, glimpse2: () => { at(5.4, -29.4, 1.5); return [FM.glimpse(2, GL55), GL55]; }, glimpse3: () => { at(5.4, -29.4, 3.1); return [FM.glimpse(3, GL55), GL55]; },
/* (her fall: the quick moment slows the film's own clock to FALLSLOW.k for as long as its ring is open (main.js: an eventWait's `slow`), and the answer then picks how it goes on: stepped
       at full pace the fall read four times as fast as anyone sees it. Missed, and held) */
    mirror: () => { at(5.4, -29.4, 1.5); return [FM.mirror(MR55), MR55, fallClock(MR55, false)]; }, mirrorHeld: () => { at(5.4, -29.4, 1.5); return [FM.mirror(MR55), MR55, fallClock(MR55, true)]; },
    mirrorB: () => { const T = mirrorClockB(S0); return [FM.mirrorB(T, false), T]; }, mirrorBx: () => { const T = mirrorClockB(LX); return [FM.mirrorB(T, true), T]; },
    bridge: () => [FM.bridge(BR55), BR55],
    close: () => [FM.close(CL55), CL55] };
  for (const k of ['A', 'B', 'C', 'D']) { FILMS['end' + k] = () => { const T = endClock(k, S0); return [FILMSAPI.end(k, T, S0), T]; }; FILMS['end' + k + 'x'] = () => { const T = endClock(k, LX); return [FILMSAPI.end(k, T, LX), T]; };
    /* (22 Dec 2026, R118: the endings with the ledger's P, his answer at the knock, stage the two differently at her door in A and D, and no run of this check had ever played one:
       in A he stood 0.29 m from her there) */
    FILMS['end' + k + 'p'] = () => { const T = endClock(k, LP); return [FILMSAPI.end(k, T, LP), T]; }; }
  const PLAYED = { knock: 'room', knockH: 'room', knockB: 'door', knockBP: 'door', glimpse1: 'room', glimpse2: 'hers', glimpse3: 'hers', mirror: 'hers', mirrorHeld: 'hers', mirrorB: 'hers', mirrorBx: 'hers' };      // (the recorder reads these words too: tools/gpu/rec.mjs)
  const cabin = () => typeof cabG !== 'undefined' && cabG.visible;
  return {
    films: FILMS,
    played: (n) => PLAYED[n] || (/^end/.test(n) ? 'ask' : null),
    /* a vision gives play back to the very same place */
    gives: /^glimpse/,
    before: (n) => { if (n !== 'open' && typeof WORLD !== 'undefined') { try { if (WORLD.cabAt) WORLD.cabAt(null); if (WORLD.taxiAt) WORLD.taxiAt(null); } catch (e) { /* a chapter without a taxi */ } } },
    /* the taxi: its cabin when they ride in it, its body when it is seen from the street */
    car: () => { const cab = cabin(), g = cab ? cabG : WORLD.taxi; if (!g || !g.visible) return null; return { g, th: cab ? (CAB.th || 0) : -g.rotation.y, name: cab ? 'cab' : 'taxi', in: WORLD.taxi, own: [cabG, WORLD.taxi] }; },
    carBox: { L: 2.25, W: 0.93, y0: 0.25, y1: 1.5 },
    /* someone RIDING in its cabin this frame, by the film's own word for it */
    ride: (who) => cabin() && who.some(w => cast[w].carried) ? cabG : null,
    /* its seats' backs, in its own frame (its right +x, its nose -z): the driver's REAR face, the back bench's FRONT face at her side and at his */
    seats: { least: 18000, x: [-0.66, 0.68], y: [0.45, 1.15], z: [-0.05, 1.4], backs: { drv: [0.12, 0.66, 0.50, 1.10, 0.0, 0.45, true], her: [-0.62, -0.16, 0.62, 1.10, 1.0, 1.35, false], him: [0.16, 0.62, 0.62, 1.10, 1.0, 1.35, false] },
      front: 'drv', of: (q) => q.z < 0.5 ? (q.x > 0 ? 'drv' : null) : q.x < 0 ? 'her' : 'him' },
    doors: () => Object.values(FLOORS).flatMap(F => Object.entries((F && F.doors) || {})),
    nameOf: (P) => P === cast.cheryl ? 'cheryl' : P === cast.zavier ? 'zavier' : 'someone',
    /* his own words: 1.5 m walking together (R115), a metre standing (R37, R76: 0.95, the stations being set by hand) */
    apart: [{ two: ['zavier', 'cheryl'], who: 'the two of them', walk: 1.5, stand: 0.95 }],
    noSmile: ['zavier'],
    /* what a whole run must have had before it to read, each at least once */
    must: ['doors', 'walls', 'seats', 'car', 'faces', 'stoop', 'shade'],
    pace: (NAME) => ({ cheryl: /^endB/.test(NAME) ? 1.95 : /^endD/.test(NAME) ? 1.8 : 1.42, zavier: /^end[BD]/.test(NAME) ? 1.7 : 1.55 })      /* (R207: "she walks slowly. Even during the option when she say lets hurry": hers was held to 1.0; an easy 1.15 now, and in B a hurry) */
  };
}
