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
      intro: { hand: 0.6, float: 1, look: { name: 'street', k: 0.4 }, focus: [[0, null], [O.spirit, { on: 'spirit', k: 0.8 }], [O.glass, null]], at: [[O.glass, { look: 'film' }], [O.lift, { look: 'film', hand: 0.3, float: 0 }], [O.room, { look: 'film' }], [O.window, { hand: 0.3, look: 'plain' }]] },      // (in the lift's car the lens stands dead before the doors: the lit line between them as they part is the picture)
      door: 0,
      lift: { hand: 1, float: 1, focus: true, place: 6, look: 'film' },
      endA: { hand: 0.8, float: 1, focus: true, place: 6, look: 'film', at: [[A.r214, { hand: 0.65 }], [A.window, { hand: 0.45, look: 'plain' }], [A.dawn, { hand: 0.4 }], [A.ds53A4, { hand: 0.4, float: 0 }], [A.zv53A6, { hand: 0.3 }]] },      // (while he stands before the lobby's clock the lens does not sway: the clock stood at the picture's edge, and slid out of it and back)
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
# --- a judge's word on this chapter's pictures (25 Dec 2026): small steps aside of the lens, and one shot of today's kept beside the new one
ed('c_yfilm.js', "        key0(T.glass, 'glass', FP.glass, { fp: 56, fd: 46 }),\n        keyAt(T.lift - 0.01, 'glass', [FP.glass.eye[0], FP.glass.eye[1], FP.glass.eye[2] - 1.2], FP.glass.at, { fp: 54, fd: 44 }),\n",
'''        /* (v35.0: a step to the left and nearer: one of the lobby's pillars stood down the middle of this picture, between the lens and the counter she reads at. The lens is past it from the first picture now, and past the tall plant inside the door as well (a leaf of it lay green across the picture's foot), a hand's breadth higher; and as it comes in it goes a little to the left of where it was, so that
           the counter's high ledge does not come between it and her: what is seen is the counter, her at it, and the lift) */
        key0(T.glass, 'glass', { eye: [FP.glass.eye[0] - 1.65, FP.glass.eye[1] + 0.1, FP.glass.eye[2] - 1.2], at: [FP.glass.at[0] - 0.85, FP.glass.at[1], FP.glass.at[2] - 1.2] }, { fp: 56, fd: 46 }),
        keyAt(T.lift - 0.01, 'glass', [FP.glass.eye[0] - 1.8, FP.glass.eye[1] + 0.1, FP.glass.eye[2] - 2.3], [FP.glass.at[0] - 0.75, FP.glass.at[1] + 0.02, FP.glass.at[2] - 1.0], { fp: 49, fd: 42 }),
''')
ed('c_yfilm.js', "        /* (from behind his shoulder: the number counting down over the doors, his shape in them; a phone's narrow frame holds the number and the shape) */\n        keyAt(T.down, 'carDown', EC,",
'''        /* (the ride down begins as it always has, over his shoulder on the lit buttons; then, from behind it, the number falling over the doors and his shape in them) */
        keyAt(T.down, 'carBtn', [FP.car5.eye[0] - 0.07, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.41, 1.49, DZ + 0.73], { cut: true, fp: 66, fd: 52, hold: [[FL5.x + 0.41, 1.51, DZ + 0.73, 0.13]] }),
        keyAt(T.down + 1.34, 'carBtn', [FP.car5.eye[0] - 0.05, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.41, 1.49, DZ + 0.73], { fp: 65, fd: 51, hold: [[FL5.x + 0.41, 1.51, DZ + 0.73, 0.13]] }),
        /* (from behind his shoulder: the number counting down over the doors, his shape in them; a phone's narrow frame holds the number and the shape) */
        keyAt(T.down + 1.35, 'carDown', EC,''')
ed('c_yfilm.js', "      const SIT = [X + 2.85, 1.2, TVZ + 2.3];\n", "      const SIT = [X + 3.15, 1.2, TVZ + 2.56];      // (v35.0: a step round to her other side, no nearer: the dark television stood behind her hair like a hat)\n")
ed('c_yfilm.js', "keyAt(T.pm53B1 - 0.2, 'pim', SIT, headAt('pim', PIMs.x, PIMs.z, -0.02, 0.15, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2])), { cut: true, fp: 50, fd: 44,", "keyAt(T.pm53B1 - 0.2, 'pim', SIT, ((h) => () => (camera.aspect < 1 ? h : [h[0] - 0.086, h[1], h[2] - 0.027]))(headAt('pim', PIMs.x, PIMs.z, -0.02, 0.15, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2]))), { cut: true, fp: 50, fd: 44,")      # (a desktop has Auntie Lily on the sofa behind her: whole)
# (endings C and D, their first shot: the lens a hand's breadth further back in the car, or his hair touches a phone's side as he sways)
s = open(D + 'c_yfilm.js', encoding='utf-8').read(); a = "const CARe = [CAR.x - 0.07, EYE, CAR.z], "; assert s.count(a) == 2, s.count(a); s = s.replace(a, "const CARe = [CAR.x - 0.07, EYE, CAR.z + 0.14], ")
a = "faceTo(DSc.x, DSc.z, CARe[0], CARe[2])), { cut: true, fp: 60, fd: 52, hold:"; assert s.count(a) == 2, s.count(a); open(D + 'c_yfilm.js', 'w', encoding='utf-8').write(s.replace(a, a.replace('fp: 60', 'fp: 63')))
ed('c_yfilm.js', "headAt('desmond', D214.x, D214.z, 0.02, 0.15, D214ry), { cut: true, fp: 22, fd: 19,", "headAt('desmond', D214.x, D214.z, 0.02, 0.15, D214ry), { cut: true, fp: 24.5, fd: 19,")
# (the same in the lift, on his face; and room 214's long lens a little wider: his head went to a phone's side and back)
ed('c_yfilm.js', "EB = [FL5.x - 0.30, 1.56, DZ + 1.38],", "EB = [FL5.x - 0.345, 1.56, DZ + 1.44],")
# (a hand's breadth to the left, and it stays there: two of the lift's gold buttons showed between his arm and his side)
ed('c_yfilm.js', "EB2 = [EB[0] + 0.05, 1.55, EB[2] - 0.07]", "EB2 = [EB[0] + 0.01, 1.55, EB[2] - 0.07]")
ed('c_yfilm.js', "faceStand(EB, HB, [46, 36], [0.06, 0.17], [0.20, 0.24]), { cut: true, fp: 46, fd: 36 }),", "faceStand(EB, HB, [49, 36], [0.06, 0.17], [0.20, 0.24]), { cut: true, fp: 49, fd: 36 }),")
ed('c_yfilm.js', "faceStand(EB2, HB, [44, 34], [0.05, 0.15], [0.20, 0.23]), { fp: 44, fd: 34 }),", "faceStand(EB2, HB, [48, 34], [0.05, 0.15], [0.20, 0.23]), { fp: 48, fd: 34 }),")
print('mine laid')
