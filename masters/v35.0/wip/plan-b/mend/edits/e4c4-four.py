KEY = 'e4c4'
S = 'c_ufilm.js'
# the two endings where the family speaks to one another and the picture held the back of one of them
E = [
# where he goes a metre aside he takes his steps, as a man does, and does not glide (R104 of the tree chapter)
('c_ufilm.js', "      fLens(fl); camAt(lp3(v3(A.eye), v3(B.eye), u), lp3(v3(A.at), v3(B.at), u), lp(A.roll || 0, B.roll || 0, u));",
 "      const e = lp3(v3(A.eye), v3(B.eye), u); if (B.steps && Array.isArray(e)) e[1] -= 0.018 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * B.steps * u)) * Math.sin(Math.PI * u);      // (v35.0: `steps`: he walks this stretch, so many steps of it: a dip of his eyes with each, none at its two ends)\n      fLens(fl); camAt(e, lp3(v3(A.at), v3(B.at), u), lp(A.roll || 0, B.roll || 0, u));"),
# A: the daughter's face, which stood hidden behind her mother's ear, a hand's breadth clear of it; moved while all is white
(S, "          P.group.rotation.y = lpA(lpA(0, faceTo(MALA_T.x, MALA_T.z, RG.x, RG.z), turn), MALA_TO_HER, back);\n",
"""          P.group.rotation.y = lpA(lpA(0, faceTo(MALA_T.x, MALA_T.z, RG.x, RG.z), turn), MALA_TO_HER, back);
          { const w = t >= E.white + 0.19 ? 1 : 0; P.group.position.x = MALA_T.x + 0.12 * w; P.group.position.z = MALA_T.z + 0.18 * w; }      // (v35.0: from where he stands her face was behind her mother's ear all through "You're on your feet!": a hand's breadth aside, taken while the light has everything white)
"""),
# A: a step further from her son's own head, which filled a third of a desktop's picture while she looked for him; and for her daughter's words a step round, from where the two faces stand apart
(S, "          { t: E.rise + 3.5, name: 'her', eye: A_EYE[1], at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 56, fd: 52 },\n          { t: E.ph - 0.6, name: 'her', eye: A_EYE[1], at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 56, fd: 52 },\n",
"""          { t: E.rise + 1.9, name: 'her', eye: A_EYE[1], at: [CHAIR.x + 0.02, 1.28, CHAIR.z + 0.24], fp: 58, fd: 53 },
          /* (v35.0: her daughter leans to her as she says it, and from where he had stood the two faces were laid one on the other. He steps round as she begins, has them face to face with a hand between (on a phone from above her wrist up, for her own take rests that hand in the folds of her sari; on a desktop the empty chair beside them and his teacher beyond it, whole), and is behind her brother again as their mother looks round for him) */
          { t: E.Rm + 0.6, name: 'two', eye: A_SIDE, at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 45, fd: 47, steps: 2 },
          { t: E.call - 0.95, name: 'two', eye: [A_SIDE[0] - 0.05, A_SIDE[1], A_SIDE[2]], at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 44.5, fd: 46 },
          { t: E.call + 0.95, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: () => [CHAIR.x, isNarrow() ? 1.33 : 1.4, CHAIR.z + 0.32], fp: 42.5, fd: 50, steps: 2 },
          { t: E.ph - 0.6, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: () => [CHAIR.x + 0.02, isNarrow() ? 1.34 : 1.42, CHAIR.z + 0.32], fp: 42, fd: 50 },
"""),
# D: she turns to her son as he speaks to her
(S, "        visionAt(t, -10, 0.1, E.sight, E.sightFor);\n",
"""        visionAt(t, -10, 0.1, E.sight, E.sightFor);
        /* (v35.0: her son says "Amma... you're standing" to her, and she stood with her back to him. She turns to him on his words, on the spot, as she does in ending A (R82: all of the turn but a neck's), half of the way back as her daughter speaks at her other side, and to her altar again while the picture is on his teacher) */
        if (t > E.Rv + 0.25 && t < E.ph + 2.2) whenReady(cast.amma, (P) => { const k = smo(c01((t - E.Rv - 0.25) / 1.4)) * (1 - 0.45 * smo(c01((t - E.ml + 0.1) / 1.6))) * (1 - smo(c01((t - E.ph - 0.8) / 1.2))); if (!(k > 0.001)) return; const tg = headOf(cast.ravi, [KR.x, 1.4, KR.z]); ammaTurnTo(P, tg, k); lookNow(P, tg, k, AMMA_NECK, 0.04); });
"""),
# D: his teacher, turning to him where he stands now, a hand's breadth clear of the chair
(S, "        phoTurn(t, E.ph, false, 'ph4D1');\n", "        phoTurn(t, E.ph, false, 'ph4D1');\n        whenReady(cast.phoB, (P) => { P.group.position.z = P.home.z - (t < E.ph + 0.5 ? 0.04 * smo(c01((t - E.ph + 0.7) / 0.7)) : 0); });      // (v35.0: turned to where he stands now, his sleeve went into the wheelchair for a third of a second)\n"),
# D: as she rises a desktop held his teacher's arm and robe without him at its edge: a little toward her daughter, a little nearer
(S, "          { t: E.rise + 0.8, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, RISE_OFF.D), fp: 70, fd: 62 },\n          { t: E.rise + 3.4, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, RISE_OFF.D), fp: 70, fd: 62 },\n",
"""          { t: E.rise + 0.8, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, isNarrow() ? RISE_OFF.D : [RISE_OFF.D[0], RISE_OFF.D[1], RISE_OFF.D[2] + 0.10]), fp: 70, fd: 58 },
          { t: E.rise + 3.4, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, isNarrow() ? RISE_OFF.D : [RISE_OFF.D[0], RISE_OFF.D[1], RISE_OFF.D[2] + 0.12]), fp: 70, fd: 57 },
"""),
# D: and he takes a step back, and has the four of them before him
(S, "          { t: E.rise + 4.5, name: 'stand', eye: S_EYE, at: [CHAIR.x + 0.04, 1.26, CHAIR.z + 0.26], fp: 58, fd: 52 },\n          { t: E.ph - 0.4, name: 'stand', eye: S_EYE, at: [CHAIR.x + 0.04, 1.30, CHAIR.z + 0.28], fp: 58, fd: 52 },\n",
"""          /* (v35.0: from S they stood one behind the other: his teacher's arm came out of her son's face, and on a phone both her children spoke to her unseen. He steps back from them as she stands, and has mother and son, the daughter beyond her and his teacher clear at the side; then, as her daughter speaks, round toward the altar until the
             two women's faces stand apart. On a phone: her face past her son's shoulder, then the two women) */
          { t: E.rise + 5.4, name: 'stand', eye: D_ALL[0], at: () => (isNarrow() ? [-0.09, 1.20, 4.02] : [-0.06, 1.31, 3.735]), fp: 44, fd: 50, steps: 2 },
          { t: E.ml - 0.6, name: 'stand', eye: [D_ALL[0][0] - 0.03, D_ALL[0][1], D_ALL[0][2] + 0.02], at: () => (isNarrow() ? [-0.10, 1.20, 4.03] : [-0.07, 1.31, 3.745]), fp: 44, fd: 49 },
          { t: E.ml + 1.3, name: 'stand', eye: D_ALL[1], at: () => (isNarrow() ? [-0.19, 1.27, 4.19] : [-0.146, 1.31, 3.96]), fp: 55, fd: 47 },
          { t: E.ph - 0.4, name: 'stand', eye: [D_ALL[1][0] - 0.04, D_ALL[1][1], D_ALL[1][2]], at: () => (isNarrow() ? [-0.19, 1.27, 4.20] : [-0.15, 1.31, 3.97]), fp: 54, fd: 46 },
"""),
(S, "    const C_PHO_EYE = [1.35, 1.55, 4.25], D_PHO_EYE = [1.01, 1.58, 3.97];", "    const C_PHO_EYE = [1.35, 1.55, 4.25], D_PHO_EYE = [1.01, 1.58, 3.97], D_ALL = [[1.30, 1.58, 4.05], [1.20, 1.58, 4.35]], A_BACK = [1.72, 1.62, 3.15], A_SIDE = [1.52, 1.61, 4.0], A_TWO = [-0.18, 1.23, 4.295], A_CHAIR = [-0.18, 1.27, 3.98];"),
]
