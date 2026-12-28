# mine41.py <parts dir>: my places in episode 4 chapter 1's parts (DESK A, 25 Dec 2026): the camera's declaration (tail.js), the stage's word (play_life.js), and the master a hand's breadth nearer each time he is looked at again (endings.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b, n=1):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == n, (f, s.count(a), a[:100]); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c1 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS, AND THE ROOM THAT HAS NONE (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E4C1.md 2): the engine's hundred-and-eleventh seam
     (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. IN THE MASTER'S ROOM THE LENS IS PERFECTLY STILL, and the storm is watched as he built it: there the stillness is the fear. On the road and in the yard the hand comes back, warm and easy, and one notices one has been holding one's breath.
     Ending C alone has a frightened hand, from the moment he is certain. In the taxi home, at "sorry, uncle. Give me a second.", the sharpness goes for the first time, and does not come back: the next chapter's fog begins here. NO COLOUR ANYWHERE ('plain') */
  const LIFE41 = (() => {
    const O = OPEN, A = END.A, B = END.B, C = END.C, Q = END.D, road = { hand: 1, place: 6, float: 1 }, yard = { hand: 0.5, place: 4, float: 0.6 }, none = { hand: 0, place: 0, float: 0, breath: 0 };
    const end = (T, at) => ({ hand: 0, look: 'plain', focus: [[0, null], [T.coda + 6.1, { on: 0.55, k: 0.9, blur: 1.9 }]], at: [[0, none]].concat(at, [[T.coda, { hand: 0.3, place: 0, float: 0 }]]) });
    return {
      intro: { hand: 0.4, at: [[O.o5, road], [O.stop, yard]] },
      endA: end(A, [[A.out, yard], [A.cab, road]]),
      endB: end(B, [[B.door, yard], [B.cab, road]]),
      endC: end(C, [[C.said, { hand: 1.6, place: 5, float: 1 }], [C.car, { hand: 1.2, place: 6, float: 1 }], [C.road, road]]),
      endD: end(Q, [[Q.out, yard], [Q.shelter, { hand: 0.4, place: 3, float: 0.5 }]])
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c1 = Object.assign(DATA, {
''')
ed('tail.js', "    films: { storm: stormFilm }                  // (v24.12: the storm, watched — kit.film from play)\n", "    films: { storm: stormFilm },                 // (v24.12: the storm, watched — kit.film from play)\n    filmLife: LIFE41\n")
ed('play_life.js', "      shop: shopCtl, shopState: shop, cab: cabCtl, cabState: cab, taxi, films,", '''      /* (v35.0, the hundred-and-eleventh seam, tail.js LIFE41) who a film's lens is asked about by name */
      filmHead: (n) => { const P = cast[n]; return P && P.ready ? P.group : null; },
      shop: shopCtl, shopState: shop, cab: cabCtl, cabState: cab, taxi, films,''')
# the room: nearer each time
ed('endings.js', "    const ROOM_EYE = () => [RX + CMAT.x, RMC.EYE.y, CMAT.z];\n", '''    const ROOM_EYE = () => [RX + CMAT.x, RMC.EYE.y, CMAT.z];
    /* (v35.0, docs/V35.0-E4C1.md 2: "IT IS PERFECTLY STILL, AND IT IS NEARER THAN IT WAS") the lens has no hand in this room, ever; but each time his eyes leave the master and come back (`backs`: when), the master is a hand's breadth and a half nearer than he was, and while he is looked at he comes a centimetre a second, which nobody sees happen. Only the pictures of HIM: Pong is where he always is.
       `from`: how near the film has already come of itself */
    const NEARER = (t, backs, from = 0) => { const e = ROOM_EYE(); let n = 0, t0 = 0; for (const b of backs) if (t >= b) { n++; t0 = b; } return n ? [e[0], e[1] - 0.012 * n, e[2] - Math.min(0.72, from + 0.14 * n + 0.011 * (t - t0))] : e; };
''')
ed('endings.js', '''          camAt(lp3([RX + 0.02, 1.0, -0.22], eye, b), onPong ? PONG_HEAD() : MASTER_HEAD());
          gaze(cast.pongR, onPong);
''', '''          camAt(lp3([RX + 0.02, 1.0, -0.22], NEARER(t, [T.bless + 12.0]), b), onPong ? PONG_HEAD() : MASTER_HEAD());
          gaze(cast.pongR, onPong);
''')
ed('endings.js', '''          camAt(eye, onPong ? PONG_HEAD() : MASTER_HEAD());
        }
        return;
''', '''          camAt(onPong ? eye : NEARER(t, [T.who, T.who + 5.2, T.come + 10.0], 0.2), onPong ? PONG_HEAD() : MASTER_HEAD());      // (v35.0: the long look before it had come 30 cm of itself, and he was back where he sat at the start)
        }
        return;
''')
ed('endings.js', '''          fLens(isNarrow() ? 56 : 48);
          camAt(eye, onPong ? PONG_HEAD() : MASTER_HEAD());
        } else {                                                                           // the master, unoffended, returns the wai
''', '''          fLens(isNarrow() ? 56 : 48);
          camAt(onPong ? eye : NEARER(t, [T.ask + 7.2]), onPong ? PONG_HEAD() : MASTER_HEAD());
        } else {                                                                           // the master, unoffended, returns the wai
''')
ed('endings.js', '''          camAt(eye, MASTER_HEAD());
          cast.master.bow = t > T.nod + 2.8 && t < T.out - 0.4 ? 0.45 : 0;
''', '''          camAt(NEARER(t, [T.ask + 7.2]), MASTER_HEAD());
          cast.master.bow = t > T.nod + 2.8 && t < T.out - 0.4 ? 0.45 : 0;
''')
ed('endings.js', "          lookRound(t, T.look, eye);\n", "          lookRound(t, T.look, NEARER(t, [T.bless + 12.0]));\n")
print('mine41 laid')
