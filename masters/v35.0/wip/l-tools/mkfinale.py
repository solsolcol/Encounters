D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
old=open(D+'../w/old-head.txt',encoding='utf-8').read(); pace=open(D+'../w/old-pace.txt',encoding='utf-8').read()
def take(a,b,last=True):
    i=old.index(a); j=old.index(b,i)+(len(b) if last else 0); return old[i:j]
films=take("  const fallClock = ","LP), T]; }; }")
played=take("  const PLAYED = {","mirrorBx: 'hers' }"); paceobj=pace[pace.index('{ cheryl:'):pace.index('};',pace.index('{ cheryl:'))+1].strip(); why=pace[pace.index('/* (R207'):pace.index('*/')+2]
s="""/* tools/filmcheck/films/e5c5.js · THE FINALE'S TABLE FOR THE MOTION CHECK (cut out of page.js, 24 Dec 2026: every word of it as it stood there): its films and their clocks, where play has everybody
   as one begins, the taxi, the doors, how near the two may stand, how fast each may walk. What each word means: films/README.md. Evaluated inside the chapter's own closure */
(K) => {
  const { V, at, NAME } = K, FM = FILMSAPI.films, S0 = new Set(), LX = new Set(['X']), LP = new Set(['P']);
"""+films+"\n"+played+";      // (the recorder reads these words too: tools/gpu/rec.mjs)\n"+"""  const cabin = () => typeof cabG !== 'undefined' && cabG.visible;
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
    pace: (NAME) => ("""+paceobj+""")      """+why+"""
  };
}
"""
open(D+'tools/filmcheck/films/e5c5.js','w',encoding='utf-8').write(s)
