# mine.py <parts dir>: my two places in episode 5 chapter 1's parts: the declaration (z_tail.js) and the stage's word (d_play.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a), a[:90]); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('z_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c1 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; and his R109 of this chapter: "Im not talking about
     changing things but improving whats there"; docs/V35.0-E5C1.md 2): the engine's hundred-and-eleventh seam (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. NO COLOUR IS LAID WHERE GRANDMASTER PHO STANDS ('plain': the
     soft focus alone): his look is Chad's own. Small under the opening; in her room smaller; his own flat freer, until he lies down; the call at three the least steady, and as his teacher speaks it steadies with him; in the circle, with the chant, NOTHING moves; the dawn is calm.
     TWO PICTURES ARE ADDED to the evening on the sofa (twelve seconds and twelve of one still picture, her face in it as small as a thumbnail): her face as she says "It's quiet now. I feel like myself again."; and, the nearest picture of the evening, her face as the telephone she has turned down goes on ringing in her and she lets it */
  const LIFE51 = (() => {
    const O = OP51, K = KS51, C = CD51, H = HM51, none = { hand: 0, float: 0, place: 0, focus: null }, room = (hand) => ({ hand, float: 1, focus: true, place: 6, look: 'plain' });
    /* an ending: his own call (it is at its least steady before his teacher answers), the walk, the circle, the dawn. Its pictures at the door and across the table stand a hand's breadth over his teacher's hands (R17), so no lens there turns to place a face */
    const end = (E) => ({ hand: 1, float: 1, focus: true, place: 0, look: 'plain', at: [[E.connect, { hand: 0.8 }], [E.b0, { hand: 0.6 }], [E.bar.sit0, none], [E.dawn.d0, { hand: 0.4 }]] });
    return {
      intro: Object.assign(room(0.6), { place: 0, at: [[0, { hand: 0.25, float: 0, place: 0, focus: null }], [O.out, {}], [O.inn, { hand: 0.45, focus: null }], [O.turnG, { hand: 0.3, focus: null }]] }),
      keepsake: Object.assign(room(0.5), { at: [[K.place - 0.1, { hand: 0.3, place: 0, focus: null }], [K.turn, { place: 0 }], [K.lift, { hand: 0.3, place: 0 }], [K.down, none]] }),
      cord: Object.assign(room(0.4), { cut: [[C.gr2 - 0.2, C.gr2 + SECS.gr51c2 + 0.5, { on: 'grace', size: [0.27, 0.32], side: [62, -42], up: 0.15, at: ['right', 'left'] }], [C.z1 + 0.15, C.z1 + SECS.zv51c1 + 0.35, { on: 'grace', size: [0.33, 0.39] }]],
        at: [[0, { hand: 0.25, float: 0, place: 0, focus: null }], [C.cry, {}], [C.phone, { hand: 0.25, place: 0, focus: null }], [C.phone + 2.45, {}], [C.pour, { hand: 0.35, place: 0 }]].concat([[C.gr2 - 0.2, C.gr2 + SECS.gr51c2 + 0.5], [C.z1 + 0.15, C.z1 + SECS.zv51c1 + 0.35]].flatMap(([a, b]) => [[a, { focus: [[0, { on: 'grace', k: 1, blur: 2.4 }]] }], [b, {}]])).sort((a, b) => a[0] - b[0]) }),      // (in her two pictures the room behind her is a little softer than in his own eyes')
      home: { hand: 0.8, float: 1, look: 'film', at: [[H.table0, { hand: 0.5 }], [H.sit, { hand: 0.45 }], [H.lie, { hand: 0.3 }], [H.clock, { hand: 0.2, float: 0 }], [H.clock + 6, { hand: 0, float: 0 }]] },
      endA: end(EN2.A), endB: end(EN2.B), endC: end(EN2.C), endD: end(EN2.D)
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c1 = Object.assign(DATA, {
''')
ed('z_tail.js', "    films: { keepsake: filmKeepsake, cord: filmCord, home: filmHome },\n", "    films: { keepsake: filmKeepsake, cord: filmCord, home: filmHome },\n    filmLife: LIFE51,\n")
ed('d_play.js', "      films: FILMSAPI,\n", '''      films: FILMSAPI,
      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE51) whom the pictures added over the evening on the sofa are of */
      filmHead: (n) => (cast[n] ? cast[n].group : null),
      filmCut: (n, how) => { if (how === 'draw') { lodTick(); peopleLevels(); } },      // (and as each is drawn everybody's body is chosen by ITS lens: v26.5, the full one near it)
''')
print('mine laid')
