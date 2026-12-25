# mine.py <parts dir>: my places in episode 4 chapter 4's parts: the declaration (z_tail.js) and the stage's word (d_play.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a), a[:90]); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('z_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c4 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E4C4.md 2): the engine's hundred-and-eleventh seam
     (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. NO COLOUR IS LAID WHERE GRANDMASTER PHO STANDS ('plain': the soft focus alone), and no soft focus while his pupil's sight is open: that sight is its own picture. Nothing on the estate;
     small in the flat; the least steady in the trance and in the struggle; as she rises it goes quiet, and at her lamp it all but stands.
     PICTURES ADDED, all of them of whoever is speaking and could not be seen: HER SON, his own face, as he says "Amma... you're standing. After all these years!" where the flat leaves a place for a lens (A; and B, seen from the floor, on a phone alone: a desktop's picture has him); and her as her eyes open on him, everybody round her: "My boy." */
  const LIFE44 = (() => {
    const O = OP, T = TR, none = { hand: 0, float: 0, place: 0, focus: null }, own = (hand, o) => Object.assign({ hand, float: 1, focus: true, place: 6, look: 'plain' }, o), son = (E, from, how) => [from, E + SECS.rv4R1 + 0.1, Object.assign({ on: 'ravi', size: [0.32, 0.36] }, how)];
    const end = (E, hand, after, cut) => own(after, { cut, at: [[0, { hand, place: 0, focus: null }], [E.sight + E.sightFor, { hand, place: 0 }], [E.R1, {}], [E.close - 0.05, { hand: 0.3, place: 0, focus: null }], [E.close + CL.unsee + CL.unseeFor, { hand: 0.3, place: 0 }]] });
    return {
      intro: own(0.4, { place: 0, at: [[0, none], [O.walk, { hand: 0.3, float: 0, focus: null }], [O.blk1, {}], [O.flick - 0.1, { focus: null }]] }),
      trance: own(1, { place: 0, at: [[T.open, { focus: null }]] }), lost: own(1, { place: 0, focus: null }),
      endA: end(EN.A, 1, 0.3, [son(EN.A.rv2, EN.A.rv2 + 2, { size: [0.32, 0.44], eye: [null, [0.12, 1.5, 4.96]] })]), endB: end(EN.B, 0.8, 0.8, [son(EN.B.Rv, EN.B.Rv + 0.5, { eye: [0.62, 0.55, 4.5], only: 'phone' })]),
      endC: end(EN.C, 0.3, 0.3, [[EN.C.my + 0.2, EN.C.R1 - 0.05, { on: 'amma', size: [0.25, 0.25], eye: [-0.1, 1.0, 4.98] }]]), endD: end(EN.D, 0.5, 0.5)
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c4 = Object.assign(DATA, {
''')
ed('z_tail.js', "    films: { trance: filmTrance, lost: filmLost },\n", "    films: { trance: filmTrance, lost: filmLost },\n    filmLife: LIFE44,\n")
s = open(D + 'd_play.js', encoding='utf-8').read(); a = "      films: filmsApi, "; assert s.count(a) == 1
open(D + 'd_play.js', 'w', encoding='utf-8').write(s.replace(a, "      filmHead: (n) => (cast[n] ? cast[n].group : null),                        // (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE44: whom the pictures added to his endings are of)\n" + a))
print('mine laid')
