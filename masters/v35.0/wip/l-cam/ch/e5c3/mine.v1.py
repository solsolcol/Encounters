# mine.py <parts dir>: my two places in episode 5 chapter 3's parts: the declaration (z_tail.js) and the stage's words (d_play.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a)); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('z_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c3 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E5C3.md 2, "Strength of the hand"): the
     engine's hundred-and-eleventh seam (src/films/over.mjs has every word of it). Laid on the lens only while a picture is drawn: every shot, turn, line and second is as it was.
     Small before the hotel, NONE at 508's door (his own staging: R10, R18), the most in the lift, where the fear arrives after the danger; ending A steadier from place to place until the lens nearly rests; ending B warm and near; C and D are his (R45, R46, R53 to R55, R59, R60): a hand only where their lens stands and somebody talks,
     never in the walked corridor, in 508 or in the throw. The town in his window is his (R16, R20, R23): no look on it.
     The focus is on whoever is near; and once on a thing nobody points at: the spirit house with its bulbs, the hotel gone soft behind it. (A pull from there through to the lobby's glass was tried: on a phone's page the glass is not in that picture, and nothing in it was left sharp.) */
  const LIFE53 = (() => {
    const O = OP53, A = END53.A, C = END53.C, X = END53.D, still = { hand: 0, float: 0, focus: null, place: 0, look: null }, talk = { hand: 0.5, float: 1, focus: true, place: 6 };
    return {
      intro: { hand: 0.6, float: 1, look: { name: 'street', k: 0.4 }, focus: [[0, null], [O.spirit, { on: 'spirit', k: 0.8 }], [O.glass, null]], at: [[O.glass, { look: 'film' }], [O.window, { hand: 0.3, look: 'plain' }]] },
      door: 0,
      lift: { hand: 1, float: 1, focus: true, place: 6, look: 'film' },
      endA: { hand: 0.8, float: 1, focus: true, place: 6, look: 'film', at: [[A.r214, { hand: 0.65 }], [A.window, { hand: 0.45, look: 'plain' }], [A.dawn, { hand: 0.4 }], [A.zv53A6, { hand: 0.3 }]] },
      endB: { hand: 0.6, float: 1, focus: true, place: 6, look: 'film' },
      endC: Object.assign({}, talk, { at: [[C.up, still], [C.lobby, talk]] }),
      endD: Object.assign({}, talk, { at: [[X.up, still], [X.lobby, talk]] })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c3 = Object.assign(DATA, {
''')
ed('z_tail.js', "    films: { door: filmDoor, lift: filmLift },\n", "    films: { door: filmDoor, lift: filmLift },\n    filmLife: LIFE53,\n")
ed('d_play.js', "      films: FILMSAPI,\n", '''      films: FILMSAPI,
      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE53) whom or what the films' focus goes to by name: one of the cast; the bulbs on the spirit house's eaves */
      filmHead: (n) => (cast[n] ? cast[n].group : n === 'spirit' ? [LOB.x + 3.4, 1.62, LOB.z + 4.3] : null),
''')
print('mine laid')
