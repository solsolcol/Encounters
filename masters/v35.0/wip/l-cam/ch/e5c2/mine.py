# mine.py <parts dir>: my places in episode 5 chapter 2's parts: the declaration (z_tail.js), the stage's word (d_play.js) and a few centimetres of the lens where IT has him (c_yfilm.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a), a[:90]); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('z_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c2 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E5C2.md 2): the engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot, turn, line and second is as it was.
     THE ONE RULE OF THIS CHAPTER'S LENS: while Darren is himself somebody's hand is on it and it breathes; from the moment IT has him there is no hand, no drift, nothing: he is dead centre and the picture stands. Nobody is told why the room went wrong. When he comes back the hand comes back with him.
     Grandmaster Pho in his room is what his own phone sees, standing on his table: no hand, no look laid on him, no soft focus.
     Where a phone is held up in the picture, the focus is on whichever of the two the words are about: on the call ringing out, then on Darren; and in the teaching it goes from Pho's face on the screen to Darren once, slowly, at "What does it want?", and stays with him */
  const LIFE52 = (() => {
    const O = OP52, T = TN52, C = CL52, H = TC52, A = END52.A, B = END52.B, X = END52.C, Y = END52.D;
    const it = { hand: 0, float: 0, place: 0, focus: true }, pho = { hand: 0, float: 0, place: 0, focus: null, look: null }, thing = (on, hand = 0.35) => ({ hand, place: 0, focus: on ? [[0, on]] : null });
    const cafe = (hand) => ({ hand, float: 1, focus: true, place: 6, look: 'film' }), him = { on: 'darren', k: 0.8 };
    return {
      intro: Object.assign(cafe(0.6), { look: { name: 'street', k: 0.4 }, at: [[O.in, { hand: 0.3, float: 0, place: 0, focus: null, look: 'film' }]] }),
      turn: Object.assign(cafe(0.8), { at: [[T.reach, { hand: 0.6 }], [T.cup, thing('cup', 0.4)], [T.turn, it], [T.eyes, { hand: 0.9, float: 0, place: 0, focus: null }]] }),
      call: Object.assign(cafe(0.4), { at: [[C.zv52c1 + 1, thing(null, 0.25)], [C.zv52c1 + 3.6, { focus: [[0, 'face'], [C.zv52c2 + 1.3, 'phone']] }], [C.thai, pho], [C.turn, Object.assign({}, it, { focus: [[0, him]] })],
        [C.phoA, pho], [C.phiB, it], [C.phoB, pho], [C.phiC, it], [C.phoC, pho], [C.lift, it], [C.dr52c1 - 0.3, {}]] }),
      teach: Object.assign(cafe(0.6), { focus: [[0, 'phone'], [H.ph52t1, 'face'], [H.zv52t2, 'phone'], [H.zv52t3 + 0.45, 0.6], [H.zv52t3 + 0.8, 0.85], [H.zv52t3 + 1.15, 1.25], [H.zv52t3 + 1.5, him]],
        at: [[H.ph52t1 - 0.2, pho], [H.ph52t2 + 3.6, {}], [H.ph52t5 - 0.2, pho], [H.zv52t3, {}], [H.ph52t6 - 0.2, pho], [H.zv52t4, {}]] }),
      endA: Object.assign(cafe(0.6), { at: [[A.wrap, thing('amulet')], [A.shelf, thing(null)], [A.msg, { hand: 0.5, focus: [[0, 'phone'], [A.ph52ea1 + 1.2, 'face']] }], [A.dr52ea1, { hand: 0.45 }], [A.sleep, { hand: 0.35 }], [A.window, { hand: 0.3, place: 0, focus: null }]] }),
      endB: Object.assign(cafe(0.8), { at: [[B.dial, thing('speaker', 0.5)], [B.pho, { hand: 0.7, focus: [[0, 'phone'], [B.zv52eb1 - 0.4, 'face']] }], [B.back, {}], [B.after, { hand: 0.4 }]] }),
      endC: { hand: 1.2, float: 1, focus: true, place: 9, look: { name: 'night', k: 0.5 }, at: [[X.drop - 0.75, thing('bin', 1)], [X.press, {}], [X.fetch, thing('bin', 1)], [X.call, { hand: 1, focus: [[0, 'phone'], [X.zv52ec4 - 0.3, 'face']] }],
        [X.shelf, Object.assign(thing(null), { look: 'film' })], [X.bench, cafe(0.6)], [X.sleep, cafe(0.35)]] },
      endD: Object.assign(cafe(0.7), { at: [[0, thing('amulet', 0.5)], [Y.hit + 0.8, {}], [Y.hang, thing(null)], [Y.leave, { hand: 1.2, place: 0, look: { name: 'street', k: 0.4 } }], [Y.run, { hand: 0, float: 0, place: 0, focus: null, look: { name: 'street', k: 0.4 } }],      // (the run has his own steps in it already: R116)
        [Y.glass, { hand: 1.2, place: 0, look: { name: 'street', k: 0.4 } }], [Y.inside, it], [Y.free + 0.9, { hand: 0.5 }]] })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c2 = Object.assign(DATA, {
''')
ed('z_tail.js', "    films: { turn: filmTurn, call: filmCall, teach: filmTeach },\n", "    films: { turn: filmTurn, call: filmCall, teach: filmTeach },\n    filmLife: LIFE52,\n")
ed('d_play.js', "      films: FILMSAPI,\n", '''      films: FILMSAPI,
      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE52) whom or what the films' focus goes to by name: one of the cast; his phone as it is held up; the cup, the amulet and Darren's phone on the table; the bin in the lane */
      filmHead: (n) => (cast[n] ? cast[n].group : n === 'phone' ? (phone2().visible ? phone2() : null) : n === 'cup' ? FILMPLACE.cups.at : n === 'amulet' ? [TABLE.x + 0.06, 0.78, TABLE.z + 0.04] : n === 'speaker' ? [TABLE.x + 0.1, 0.77, TABLE.z - 0.12] : n === 'bin' ? [0.35, GY_LANE + 1.1, LANE.z1 - 0.5] : null),
''')
# --- IT stands dead centre: the aim of the pictures in which it has him, a few centimetres to the right (read from his head through each of them, a phone's page and a desktop's)
ed('c_yfilm.js', "name: 'taken', eye: [chair[0] + 0.05, 1.2, chair[2]], at: [DARREN_SIT.x, 1.12, DARREN_SIT.z], fp: 46, fd: 36, cut: true },", "name: 'taken', eye: [chair[0] + 0.05, 1.2, chair[2]], at: [DARREN_SIT.x, 1.12, DARREN_SIT.z + 0.03], fp: 46, fd: 36, cut: true },      // (v35.0: from here to the end of what it says his head stands in the very middle: 3 cm of the aim)")
ed('c_yfilm.js', "name: 'taken2', eye: [chair[0] + 0.2, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.28, DARREN_SIT.z],", "name: 'taken2', eye: [chair[0] + 0.2, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.28, DARREN_SIT.z + 0.027],")
ed('c_yfilm.js', "name: 'taken3', eye: [chair[0] + 0.22, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.3, DARREN_SIT.z],", "name: 'taken3', eye: [chair[0] + 0.22, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.3, DARREN_SIT.z + 0.03],")
for n in ("name: 'dar', eye: [H[0] + 0.02, 1.0, H[2] + 0.62], at: [H[0], H[1] - 0.04, H[2] + 0.1], fp: 46, fd: 38, cut: true }", "name: 'dar2', eye: [H[0] + 0.02, 0.96, H[2] + 0.54], at: [H[0], H[1] - 0.035, H[2] + 0.07], fp: 44, fd: 37 }",
          "name: 'gold', eye: [H[0] + 0.02, 1.0, H[2] + 0.62], at: [H[0], H[1] - 0.04, H[2] + 0.1], fp: 46, fd: 38, cut: true }", "name: 'gold1', eye: [H[0] + 0.02, 0.95, H[2] + 0.5], at: [H[0], H[1] - 0.03, H[2] + 0.06], fp: 43, fd: 36 }"):
    ed('c_yfilm.js', n, n.replace('at: [H[0], ', 'at: [H[0] + 0.028, '))
print('mine laid')
