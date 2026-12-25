# mine.py <parts dir>: my places in episode 4 chapter 3's parts: the declaration (z_tail.js), the stage's words (y_stage.js), three small steps of the films' own lens (y_stage.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b, n=1):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == n, (f, s.count(a), a[:100]); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('z_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c3 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E4C3.md 2): the engine's hundred-and-eleventh seam
     (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. TRUST, GIVEN SLOWLY. Most of a hand in the festival, where he is pushed about, and a jolt as the man cries out; hardly any on the first sight of Grandmaster Pho;
     in the hall little, less by the end, none in the quiet of ending D. NO COLOUR ANYWHERE ('plain': the soft focus alone): the ground and the hall are his own photographs, and his teacher's look is his own.
     THE FOCUS TELLS ONE THING: "It is not the flowers you give a teacher": the flowers; "It is your trust": him.
     TWO PICTURES ARE ADDED, each of somebody seen from far off while the words are of them: Ton over the mat he hands on, in ending A; in ending C the first of those who wait, as he meets his eye and nods */
  const LIFE43 = (() => {
    const F = FEST, N = BETW, W = ANSW, C = CLOSE, A = ENDT.A, B = ENDT.B, G = ENDT.C, Q = ENDT.D, none = { hand: 0, float: 0, place: 0, focus: null };
    const hall = (hand) => ({ hand, focus: true, place: 4, look: 'plain' });
    /* the close all four share, on each ending's own clock: on his face; to the flowers between them at "the flowers", back to him on "trust"; near, on the bowl in his hands, while it shakes; his teacher; the petal in his palm */
    const racks = (z) => [[z, 'face'], [z + C.ph3z1 + 0.7, { on: 0.62, k: 1, blur: 2.6 }], [z + C.ph3z1 + 3.05, 'face'], [z + C.glow - 0.9, 0.5], [z + C.give + 2.4, 'face'], [z + C.palm + 1.0, 0.42]];
    const end = (T, hand, o) => Object.assign(hall(hand), { focus: [[0, 'face']].concat((o && o.focus) || [], racks(T.close)) }, o && o.cut ? { cut: o.cut } : {},
      { at: ((o && o.at) || []).concat([[T.close, { hand: 0.3, place: 0 }], [T.close + C.glow - 0.9, { hand: 0.45, place: 0 }], [T.close + C.give + 2.4, { hand: 0.15, place: 0 }]]) });
    return {
      intro: { breath: 0.8, look: 'plain' },
      festival: { hand: 1, focus: true, place: 9, look: 'plain', blows: [[F.cry, 0.3]], at: [[F.sweep, { hand: 0.8, place: 0, focus: null }], [F.pho, { hand: 0.2, place: 0, focus: null }]] },
      between: { hand: 0.5, look: 'plain', focus: [[0, null], [N.n5, 'face']], at: [[N.n4, { hand: 0.3 }]] },
      tell: hall(0.3),
      answers: Object.assign(hall(0.3), { at: [[W.ph3n2 - 0.1, { hand: 0.25 }], [W.ph3n3 - 0.1, { hand: 0.2 }], [W.blink + 0.3, { hand: 0.15 }]] }),
      endA: end(A, 0.3, { cut: [[A.tn3A1 - 0.15, A.tn3A1 + SECS['tn3A1'] + 0.3, { on: 'ton', size: [0.23, 0.27] }]], at: [[A.mats, { hand: 0.7, place: 6 }], [A.q3A3 + 3.3, { hand: 0.25, place: 0 }]] }),
      endB: end(B, 0.35, { at: [[B.silence, { hand: 0.3, place: 0 }], [B.edge, { hand: 0.3, float: 1, place: 0 }], [B.back, { hand: 0.2 }]] }),
      endC: end(G, 0.4, { cut: [[G.q3C1 + 2.9, G.q3C1 + 6.0, { on: 'wait0', size: [0.23, 0.27] }]], at: [[G.ph3C1 - 0.2, { hand: 0.3 }], [G.backto, { hand: 0.2 }]] }),
      endD: end(Q, 0.35, { at: [[Q.ph3D1 - 0.2, { hand: 0.25 }], [Q.shut, none], [Q.back, { hand: 0.2 }]] })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c3 = Object.assign(DATA, {
''')
ed('z_tail.js', "    films: { festival: festivalFilm, between: betweenFilm, tell: tellFilm, answers: answersFilm }\n", "    films: { festival: festivalFilm, between: betweenFilm, tell: tellFilm, answers: answersFilm },\n    filmLife: LIFE43\n")
ed('y_stage.js', "      look, presets: PRESETS, films, crowdStats, setFormation,\n", '''      look, presets: PRESETS, films, crowdStats, setFormation,
      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE43) whom a picture laid over a film is of, by name; and as each is drawn everybody's body is chosen by ITS lens (the full one near it: v26.5) */
      filmHead: (n) => { const P = n === 'pho' ? (cast.phoH.ready && cast.phoH.group.visible ? cast.phoH : cast.pho) : /^wait\\d$/.test(n) ? cast.wait[+n[4]] : cast[n]; return P && P.ready ? P.group : null; },
      filmCut: (n, how) => { if (how === 'draw') { peopleLevels(); lodTick(); } },
''')
# "I knew those hands.": the picture goes up to them (it stood at her waist, and her hands were at its top)
ed('y_stage.js', "          else { const k = smo(sgk(t, T.q3m0 - 0.75, T.cut)); shot(E0, lead, lp(34, 25, k), lp(27, 20, k)); }\n",
'''          else { const k = smo(sgk(t, T.q3m0 - 0.75, T.cut)), kh = smo(sgk(t, T.q3m0 - 0.3, T.q3m0 + 3.0));      // (v35.0: "I knew those hands.": the look goes up her to them; it stood at her waist, with her hands at the picture's top)
            shot(E0, [lead[0], lp(lead[1], isNarrow() ? 1.60 : 1.70, kh), lead[2]], lp(34, 25, k), lp(27, 20, k)); }
''')
# half a step back as the man cries out
ed('y_stage.js', "            fitShot(PM, [GO_B[0], lp(0.92, 1.0, k), GO_B[1]], lp(50, 44, k), lp(34, 29, k), [[GO_B[0], 1.7, GO_B[1] - 0.72], [GO_B[0], 1.7, GO_B[1] + 0.72], [GO_B[0], 0.3, GO_B[1]]]);\n",
'''            fitShot(PM, [GO_B[0], lp(0.92, 1.0, k), GO_B[1]], lp(50, 44, k), lp(34, 29, k), [[GO_B[0], 1.7, GO_B[1] - 0.72], [GO_B[0], 1.7, GO_B[1] + 0.72], [GO_B[0], 0.3, GO_B[1]]]);
            /* (v35.0, docs/V35.0-E4C3.md 2, "the distance he keeps": as the man cries out he takes half a step back from him, the lens and the look as they are, so the man is suddenly further off) */
            { const kb = smo(sgk(t, T.cry + 0.05, T.cry + 0.8)), F = fit(PM, [GO_B[0], lp(0.92, 1.0, k), GO_B[1]], isNarrow() ? lp(50, 44, k) : lp(34, 29, k), [[GO_B[0], 1.7, GO_B[1] - 0.72], [GO_B[0], 1.7, GO_B[1] + 0.72], [GO_B[0], 0.3, GO_B[1]]]);
              if (kb > 0) { const bx = PM[0] - GO_B[0], bz = PM[2] - GO_B[1], bl = Math.hypot(bx, bz), d = 0.42 * kb / bl; camAt([PM[0] + bx * d, PM[1], PM[2] + bz * d], [F.at[0] + bx * d, F.at[1], F.at[2] + bz * d]); } }
''')
# "Tomorrow we begin.": the nearest picture of him in the chapter
ed('y_stage.js', "[T.ph3z2, 44, 40],\n                                   [T.ph3z2 + SECS['ph3z2'] + 0.9, 40, 36], [T.q3K1 + 3.5, 48, 44],",
   "[T.ph3z2, 37, 34],      // (v35.0: \"Tomorrow we begin.\" is the nearest picture of him in the chapter: 44 and 40, 40 and 36, as near as any of the answers)\n                                   [T.ph3z2 + SECS['ph3z2'] + 0.9, 30, 28], [T.q3K1 + 3.5, 48, 44],")
print('mine laid')
