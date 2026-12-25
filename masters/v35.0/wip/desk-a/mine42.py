# mine42.py <parts dir>: my places in episode 4 chapter 2's parts (DESK A, 25 Dec 2026): the camera's declaration (c_tail.js), the stage's word (b_build4.js), three small steps of the films' own lens (b_build4.js)
import sys
D = sys.argv[1] + '/'
def ed(f, a, b, n=1):
    s = open(D + f, encoding='utf-8').read(); assert s.count(a) == n, (f, s.count(a), a[:100]); open(D + f, 'w', encoding='utf-8').write(s.replace(a, b))
ed('c_tail.js', "  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c2 = Object.assign(DATA, {\n", '''  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E4C2.md 2): the engine's hundred-and-eleventh seam
     (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot of his, every turn, line and second is as it was. THE FOG IS IN THE LENS: at the counter what is sharp is the tray, never who speaks to him; she is found half a second late and lost again before she has finished; the shop at night is soft while he tells Pong how it is, and sharp for "Bring him.".
     When Lersi Chin takes his wrist one thing comes into focus and stays: that face. AFTER THE WHITE EVERYTHING IN THE PICTURE IS SHARP, FRONT TO BACK, and it stays so: no ending has any soft focus (in C the grey itself creeps back, as it did). NO COLOUR ANYWHERE ('plain') */
  const LIFE42 = (() => {
    const O = OPEN, C = CALL, X = EXAM, K = CLEARF, soft = (on, k = 0.8, blur = 1.5) => ({ on, k, blur });
    const end = (T, at) => ({ hand: 0.4, place: 3, at: (at || []).concat([[T.coda, { hand: 0.28, place: 0 }]]) });
    return {
      intro: { hand: 0.5, look: 'plain', focus: [[0, soft(0.9, 0.7)], [O.q2o1 + 3.4, null], [O.o2, soft(0.95)], [O.q2o2b + 1.35, 'woman'], [O.cu2a1b + 1.45, soft(5.2, 1, 1.8)], [O.o3, null]] },
      call: { hand: 0.4, look: 'plain', focus: [[0, null], [C.ans + 1.3, soft(0.8, 0.8)], [C.q2c1 + 6.9, null], [C.offer + 1.2, soft(0.8, 0.7)], [C.offer + 5.6, null], [C.pg2c3 + 1.5, soft(0.8, 0.7)], [C.q2c3 + 0.5, null]] },
      visit: { hand: 0.4 },
      exam: { hand: 0.3, look: 'plain', focus: [[0, soft(0.5, 1, 1.9)], [X.lc2e1 + 1.0, soft('lersi', 1, 2.1)], [X.lc2e7 + 1.4, null], [X.fetch + EX_BACK, 'lersi'], [X.lc2e8 + SECS.lc2e8 * 0.86, null], [X.believe, soft('lersi', 1, 2.1)]], at: [[X.lc2e1 + 1.6, { hand: 0.15 }]] },
      clear: { hand: 0.15, look: 'plain', focus: [[0, null], [K.om - 0.9, 'lersi'], [K.flash, null]] },
      endA: end(END.A), endB: end(END.B, [[END.B.lc2B1 - 0.2, { hand: 0.2, place: 0 }], [END.B.go, { hand: 0.4, place: 3 }]]), endC: end(END.C), endD: end(END.D)
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c2 = Object.assign(DATA, {
''')
ed('c_tail.js', "    films: { call: callFilm, visit: visitFilm, exam: examFilm, clear: clearFilm }\n", "    films: { call: callFilm, visit: visitFilm, exam: examFilm, clear: clearFilm },\n    filmLife: LIFE42\n")
ed('b_build4.js', "      look, presets: PRESETS, shop: shopCtl, shopState: shop, props, films,\n", '''      look, presets: PRESETS, shop: shopCtl, shopState: shop, props, films,
      /* (v35.0, the hundred-and-eleventh seam, c_tail.js LIFE42) who a film's sharpness is asked for by name */
      filmHead: (n) => { const P = cast[n]; return P && P.ready ? P.group : null; },
''')
# the call: "I found my wallet in the fridge.": the look goes to it by itself
ed('b_build4.js', '''      fLens(fl);
      camAt(eye, at);
    }

    /* THE VISIT (§4.2, a film)''', '''      /* (v35.0, docs/V35.0-E4C2.md 2: forty-three seconds on one phone; from "Not really." to Pong's offer the picture was the shut shutter) "I FOUND MY WALLET IN THE FRIDGE.": he bends and looks at it, down on his own side of the counter, its small cold light the only other lamp in the shop; and are back at the door as Pong begins */
      const fr = smo(sgk(t, C.q2c1 + 6.1, C.q2c1 + 7.5)) * (1 - smo(sgk(t, C.offer + 0.4, C.offer + 2.0)));
      if (fr > 0) { const e2 = lp3(eye, [1.03, 0.9, FRIDGE.z - 0.92], fr); fLens(lp(fl, isNarrow() ? 60 : 36, fr)); camAt(e2, aimEase(e2, at, [(FRIDGE.x0 + FRIDGE.x1) / 2, FRIDGE.h * 0.5, FRIDGE.z], fr)); return; }
      fLens(fl);
      camAt(eye, at);
    }

    /* THE VISIT (§4.2, a film)''')
# the examination: off the middle and nearer while he has the wrist
ed('b_build4.js', '''        fLens(lp(isNarrow() ? 52 : 44, isNarrow() ? 48 : 40, smo(sgk(t, 0, X.still))) - EXH.tight[isNarrow() ? 0 : 1] * hold);
        camAt(KN_EYE, at);
        return;
''', '''        fLens(lp(isNarrow() ? 52 : 44, isNarrow() ? 48 : 40, smo(sgk(t, 0, X.still))) - EXH.tight[isNarrow() ? 0 : 1] * (isNarrow() ? 0.4 : 1.2) * hold);
        /* (v35.0, docs/V35.0-E4C2.md 2: "he is one picture: straight on, dead in the middle, for a minute and a half, with a white counter behind his head") IT BEGINS AS IT STOOD, straight on, before the altar, formal; as he gives him his wrist he bows in to him, so the lens comes down, nearer and off the middle, and what stands over the master's head is his altar; it is back in the middle as the wrist is let go, for the stillness */
        at[0] += (isNarrow() ? 0.065 : 0.07) * hold; if (isNarrow()) at[1] += 0.025 * hold;
        camAt([KN_EYE[0] + 0.24 * hold, KN_EYE[1] - 0.22 * hold, KN_EYE[2] - 0.24 * hold], at);      // (no lower: at 35 cm his altar stood behind his very face, and his hand hung in the picture's middle, holding nothing: the wrist is the player's, and is not drawn)
        return;
''')
# "I didn't say that. I said on you.": nearest
ed('b_build4.js', '''      fLens(lp(isNarrow() ? 50 : 42, isNarrow() ? 42 : 34, smo(sgk(t, X.believe, X.q2e6))));
      camAt(KN_EYE, LC_HEAD());
''', '''      /* (v35.0) and "I didn't say that. I said on you." is the nearest he is in the chapter: the whole of it is in that correction */
      const kY = smo(sgk(t, X.lc2e10 - 0.25, X.lc2e10 + 2.1));
      fLens(lp(isNarrow() ? 50 : 42, isNarrow() ? 42 : 34, smo(sgk(t, X.believe, X.q2e6))) - (isNarrow() ? 1 : 0) * kY);
      const hY = LC_HEAD(); if (!isNarrow()) hY[1] -= 0.045 * kY;      // (a wide screen: a hand of his stood up from the picture's foot with no arm to it)
      camAt([KN_EYE[0] + 0.12 * kY, KN_EYE[1] - 0.18 * kY, KN_EYE[2] - 0.2 * kY], hY);
''')
print('mine42 laid')
