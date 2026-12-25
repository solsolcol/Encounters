import os
H=os.path.dirname(os.path.abspath(__file__))+'/edits/'
def ed(f,prs):
    s=open(H+f,encoding='utf-8').read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(H+f,'w',encoding='utf-8').write(s)
ed('e4c4-walls.py',[("4.80, 0.42) }","4.80, 0.32) }"),("VILAKKU.z, 0.10) }","VILAKKU.z, 0.08) }")])
s=open(H+'e4c4-four.py',encoding='utf-8').read()
i=s.index("# D: she turns to her son"); s=s[:i]+'''# A: a step further from her son's own head, which filled a third of a desktop's picture while she looked for him
(S, "          { t: E.rise + 3.5, name: 'her', eye: A_EYE[1], at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 56, fd: 52 },\\n          { t: E.ph - 0.6, name: 'her', eye: A_EYE[1], at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 56, fd: 52 },\\n          { t: E.ph + 0.4, name: 'pho', eye: A_EYE[1], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 46, fd: 42 },\\n          { t: E.close, name: 'pho', eye: A_EYE[1], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 46, fd: 42 }\\n",
"""          { t: E.rise + 3.5, name: 'her', eye: A_BACK, at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 55, fd: 50 },
          { t: E.ph - 0.6, name: 'her', eye: A_BACK, at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 55, fd: 50 },
          { t: E.ph + 0.4, name: 'pho', eye: A_BACK, at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 43, fd: 39 },
          { t: E.close, name: 'pho', eye: A_BACK, at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 43, fd: 39 }
"""),
# D: she turns to her son as he speaks to her
(S, "        visionAt(t, -10, 0.1, E.sight, E.sightFor);\\n",
"""        visionAt(t, -10, 0.1, E.sight, E.sightFor);
        /* (v35.0: her son says "Amma... you're standing" to her, and she stood with her back to him. She turns to him on his words, on the spot, as she does in ending A (R82: all of the turn but a neck's), half of the way back as her daughter speaks at her other side, and to her altar again while the picture is on his teacher) */
        if (t > E.Rv + 0.25 && t < E.ph + 2.2) whenReady(cast.amma, (P) => { const k = smo(c01((t - E.Rv - 0.25) / 1.4)) * (1 - 0.45 * smo(c01((t - E.ml + 0.1) / 1.6))) * (1 - smo(c01((t - E.ph - 0.8) / 1.2))); if (!(k > 0.001)) return; const tg = headOf(cast.ravi, [KR.x, 1.4, KR.z]); ammaTurnTo(P, tg, k); lookNow(P, tg, k, AMMA_NECK, 0.04); });
"""),
# D: as she rises a desktop held his teacher's arm and robe without him at its edge: a little toward her daughter, a little nearer
(S, "          { t: E.rise + 0.8, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, RISE_OFF.D), fp: 70, fd: 62 },\\n          { t: E.rise + 3.4, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, RISE_OFF.D), fp: 70, fd: 62 },\\n",
"""          { t: E.rise + 0.8, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, isNarrow() ? RISE_OFF.D : [RISE_OFF.D[0], RISE_OFF.D[1], RISE_OFF.D[2] + 0.10]), fp: 70, fd: 58 },
          { t: E.rise + 3.4, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, isNarrow() ? RISE_OFF.D : [RISE_OFF.D[0], RISE_OFF.D[1], RISE_OFF.D[2] + 0.12]), fp: 70, fd: 57 },
"""),
# D: and he takes a step back, and has the four of them before him
(S, "          { t: E.rise + 4.5, name: 'stand', eye: S_EYE, at: [CHAIR.x + 0.04, 1.26, CHAIR.z + 0.26], fp: 58, fd: 52 },\\n          { t: E.ph - 0.4, name: 'stand', eye: S_EYE, at: [CHAIR.x + 0.04, 1.30, CHAIR.z + 0.28], fp: 58, fd: 52 },\\n",
"""          /* (v35.0: from S they stood one behind the other: his teacher's arm came out of her son's face, and on a phone both her children spoke to her unseen. He steps back from them as she stands, and has mother and son, the daughter beyond her and his teacher clear at the side; then, as her daughter speaks, round toward the altar until the
             two women's faces stand apart; on a phone each time the two who speak and listen) */
          { t: E.rise + 5.4, name: 'stand', eye: D_ALL[0], at: () => (isNarrow() ? [-0.09, 1.27, 3.89] : [-0.06, 1.31, 3.735]), fp: 58, fd: 50 },
          { t: E.ml - 0.6, name: 'stand', eye: [D_ALL[0][0] - 0.03, D_ALL[0][1], D_ALL[0][2] + 0.02], at: () => (isNarrow() ? [-0.10, 1.27, 3.90] : [-0.07, 1.31, 3.745]), fp: 57, fd: 49 },
          { t: E.ml + 1.3, name: 'stand', eye: D_ALL[1], at: () => (isNarrow() ? [-0.19, 1.27, 4.19] : [-0.146, 1.31, 3.96]), fp: 55, fd: 47 },
          { t: E.ph - 0.4, name: 'stand', eye: [D_ALL[1][0] - 0.04, D_ALL[1][1], D_ALL[1][2]], at: () => (isNarrow() ? [-0.19, 1.27, 4.20] : [-0.15, 1.31, 3.97]), fp: 54, fd: 46 },
"""),
(S, "    const C_PHO_EYE = [1.35, 1.55, 4.25], D_PHO_EYE = [1.01, 1.58, 3.97];", "    const C_PHO_EYE = [1.35, 1.55, 4.25], D_PHO_EYE = [1.01, 1.58, 3.97], D_ALL = [[1.30, 1.58, 4.05], [1.20, 1.58, 4.35]], A_BACK = [1.72, 1.62, 3.15];"),
]
'''
open(H+'e4c4-four.py','w',encoding='utf-8').write(s)
