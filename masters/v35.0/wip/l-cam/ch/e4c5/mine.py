# mine.py <parts dir>: my places in episode 4 chapter 5's parts: the declaration (z_tail.js) and the stage's words (d_play.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a), a[:90]); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('z_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c5 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E4C5.md 2): the engine's hundred-and-eleventh
     seam (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. NO COLOUR IS LAID WHERE GRANDMASTER PHO STANDS ('plain': the soft focus alone); NOTHING on the crane shot, on the Naga's film, or once the violet has come; and the fight is not a film: never there.
     THE LENS NOTICES BEFORE ANYBODY SAYS SO: twice, in the middle of somebody's sentence, the focus slips off him, as a man's attention does who has caught a smell and does not want to be rude, and comes back a second later: off Mr Koh as he says he has quarrelled with people, to the dark room behind him; off the collector at "And there is a smell", to what lies on
     his table. ONE PICTURE IS ADDED to the long shot in Mr Koh's room: "I lie down, I feel a weight, here": his nearest */
  const LIFE45 = (() => {
    const O = OP5, V = DV5, R = PR5, B = BT5, C = CO5, none = { hand: 0, float: 0, place: 0, focus: null }, quiet = (hand, o) => Object.assign({ hand, float: 1, focus: true, place: 6, look: 'plain' }, o);
    const end = (T) => quiet(0.5, { at: [[T.rite, { hand: 0.3, place: 0 }], [T.co5z1, {}], [T.close, { hand: 0.3, place: 0 }]] });
    return {
      intro: quiet(0.6, { place: 0, at: [[0, none], [O.estate, { hand: 0.3, float: 0, focus: null }], [O.step, {}], [O.sour, { focus: null }]] }),
      devotee: quiet(0.8, { cut: [[V.ko5d2 + 8.1, V.ko5d2 + SECS.ko5d2 + 0.3, { on: 'koh', size: [0.27, 0.35] }]],
        at: [[0, { hand: 0.5, place: 0, focus: null }], [V.cut1, {}], [V.in, { place: 0, focus: null }], [V.room, {}], [V.ko5d4 + 1.5, { focus: [[0, 6.5]] }], [V.ko5d4 + 2.75, {}], [V.turn, { place: 0, focus: null }]] }),
      prepare: quiet(0.6, { at: [[R.hands, none]] }),
      together: 0,
      bagtied: quiet(0.6, { at: [[0, none], [B.eyes + 0.9, { place: 0, focus: null }], [B.room1, { hand: 0.4 }], [B.tn5b1, {}], [B.lift, { hand: 0.3 }], [B.in, { hand: 0.3, place: 0, focus: null }]] }),
      collector: quiet(0.5, { at: [[0, { place: 0, focus: null }], [C.laid, {}], [C.co5t2 + 3.8, { focus: [[0, 0.7]] }], [C.co5t2 + 5.45, {}]] }),
      endA: end(EN5.A), endB: end(EN5.B), endC: end(EN5.C), endD: end(EN5.D)
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c5 = Object.assign(DATA, {
''')
ed('z_tail.js', "    films: { devotee: filmDevotee, prepare: filmPrepare, together: filmTogether, bagtied: filmBagTied, collector: filmCollector },\n", "    films: { devotee: filmDevotee, prepare: filmPrepare, together: filmTogether, bagtied: filmBagTied, collector: filmCollector },\n    filmLife: LIFE45,\n")
s = open(D + 'd_play.js', encoding='utf-8').read(); a = "      films: FILMS5API,"; assert s.count(a) == 1
open(D + 'd_play.js', 'w', encoding='utf-8').write(s.replace(a, '''      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE45) whom the picture added over the long shot in Mr Koh's room is of; and as it is drawn everybody's body is chosen by ITS lens (v26.5: the full one near it) */
      filmHead: (n) => (cast[n] ? cast[n].group : null), filmCut: (n, how) => { if (how === 'draw') peopleLevels(); },
''' + a))
print('mine laid')
