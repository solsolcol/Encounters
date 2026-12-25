# s3: the takes that gave way in one picture: the way to the knees, the trance, his push in B, Ravi's word at the door
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, "T = L > 0.02 ? Math.max(0.5, L / 0.62) : 0;", "T = L > 0.02 ? Math.max(0.9, L / 0.62) : 0;")
rep(U, "kAt = o.kneelAt != null ? Math.max(o.kneelAt, t0 + T) : t0 + T, idleT = (q) => 3 + q * 0.4;", "kAt = o.kneelAt != null ? Math.max(o.kneelAt, t0 + T) : t0 + T, stood = from[0] === 'Idle_3', idleT = (q) => (stood ? from[1] : 3) + q * 0.4;")
rep(U, "        else pose(P, 'Idle_3', idleT(tw), true, 'Walking', 1 - outOf, s / 1.29);\n        return;\n",
"""        /* (v35.0: a way of a step or two is still being gone into as it ends, so all three are worn, each by its share: what he had stood in was let go of in the one picture in which the stand began to come in, and a hand jumped 20 cm. And no step is made in less than 0.9 s) */
        else if (stood) pose(P, 'Idle_3', idleT(tw), true, 'Walking', (1 - outOf) * into, s / 1.29);
        else pose(P, 'Idle_3', idleT(tw), true, 'Walking', (1 - outOf) * into, s / 1.29, from[0], (1 - outOf) * (1 - into), from[1]);
        return;
""")
rep(U, "        whenReady(cast.amma, (P) => pose(P, 'trance', t < 9.9 ? t : pingOf(t - 9.9, 8.2, 1.5, 3.2)));\n",
"""        /* (v35.0: a take slowed into the stretch it is held on, `heldAt`: it had jumped back 1.7 s in one picture) */
        whenReady(cast.amma, (P) => pose(P, 'trance', heldAt(t, 8.9, 8.9, 9.7, 8.2, 3.2)));
""")
rep(U, "    const pingOf = (t, from, len, secs) => from + len * (0.5 - 0.5 * Math.cos(Math.PI * 2 * t / secs));\n",
"""    const pingOf = (t, from, len, secs) => from + len * (0.5 - 0.5 * Math.cos(Math.PI * 2 * t / secs));
    /* (v35.0) a take running at its own pace until `t0` (its moment then `a`), slowed to a stand at `top`, and from there held on the stretch between `from` and `top`, there and back in `secs` */
    const heldAt = (t, t0, a, top, from, secs) => { const T = 2 * (top - a), u = (t - t0) / T; return u <= 0 ? a + (t - t0) : u < 1 ? a + T * (u - u * u / 2) : pingOf(t - t0 - T + secs / 2, from, top - from, secs); };
""")
rep(U, """        whenReady(cast.mala, (P) => { if (t < TR.ml2 - 0.4) { pose(P, 'Idle_3', 2 + t * 0.4, true); }
          else pose(P, 'lightlamp', runOf(t, TR.ml2 - 0.4, TR.ml2 + 1.4, 4.4, 5.6));
""", """        whenReady(cast.mala, (P) => { const k = smo(c01((t - TR.ml2 + 0.6) / 0.8));      // (v35.0: her hands come up from her sides to it, over 0.8 s: they were there in one picture)
          if (k <= 0) pose(P, 'Idle_3', 2 + t * 0.4, true); else pose(P, 'lightlamp', runOf(t, TR.ml2 - 0.4, TR.ml2 + 1.4, 4.4, 5.6), false, 'Idle_3', 1 - k, 2 + t * 0.4);
""")
rep(U, """          else if (t < TR.cry) pose(P, 'claw', (t - TR.claw) * 0.9);
          else pose(P, 'cry', t - TR.cry < 4.4 ? t - TR.cry : pingOf(t - TR.cry - 4.4, 2.6, 1.6, 2.4)); });
""", """          else if (t < TR.cry - 0.15) pose(P, 'claw', (t - TR.claw) * 0.9);
          else pose(P, 'cry', Math.max(0, heldAt(t - TR.cry, 3.6, 3.6, 4.2, 2.6, 2.4)), false, 'claw', 1 - smo(c01((t - TR.cry + 0.15) / 0.3)), (t - TR.claw) * 0.9); });
""")
rep(U, """          const ready = (q) => pingOf(q, 0.46, 0.05, 1.1), t1 = E.fire - 0.35;
          const ph = t < t1 ? ready(t) : runOf(t, t1, E.fire + 0.05, ready(t1), 0.95);
          pose(P, 'mage_soell_cast_3', ph, false, 'Sit_to_Stand_Transition_M', 1 - w, pingOf(t, 5.85, 0.25, PHO_BREATH)); });
""", """          const ready = (q) => pingOf(q, 0.46, 0.05, 1.1), t1 = E.fire - 0.6;
          const ph = t < t1 ? ready(t) : runOf(t, t1, E.fire + 0.2, ready(t1), 0.95);
          pose(P, 'mage_soell_cast_3', ph, false, 'Sit_to_Stand_Transition_M', 1 - w, pingOf(t, 5.85, 0.25, PHO_BREATH));
          /* (v35.0: his palm was off her crown and at his side in the picture before he moved, 83 cm in a thirtieth of a second: the cast's pose was laid over the hand's. It is lifted from her now while his body turns) */
          const off = 1 - smo(c01((t - E.push) / 0.5)); if (off > 0.01) crownHand(P, HER_CROWN(), off); });
""")
rep(U, "phoBless(t, off ? 1 - smo(c01((t - E.push) / 0.25)) :", "phoBless(t, off ? 1 - smo(c01((t - E.push) / 0.5)) :")
rep(U, "          const w = smo(c01((t - E.push) / 0.3)) * (1 - smo(c01((t - E.back + 0.45) / 0.45)));\n", "          const w = smo(c01((t - E.push) / 0.5)) * (1 - smo(c01((t - E.back + 0.75) / 0.75)));      // (v35.0: half a second to turn from her, three quarters back: it was three tenths)\n")
rep(U, "(t < E.push ? 1 : smo(c01((t - E.back) / 0.4)))", "(t < E.push ? 1 : smo(c01((t - E.back) / 0.8)))")
rep(U, "P.group.rotation.y = lpA(0, MALA_TO_HER, smo(c01((t - E.ml1 + 0.1) / 0.5)));", "P.group.rotation.y = lpA(0, MALA_TO_HER, smo(c01((t - E.ml1 + 0.1) / 1.0)));")
rep(U, "turn = smo(c01((t - E.scream + 0.15) / 0.45));", "turn = smo(c01((t - E.scream + 0.25) / 0.9));")
rep(U, "            if (t >= T.rv && t < T.rv + 2.7) pose(P, 'Talk_with_Hands_Open', (t - T.rv) * 1.0); else pose(P, 'Idle_3', 2 + t * 0.35, true);\n",
"            { const it = (2 + t * 0.35) % 9.97; if (!malaCall(P, t, T.rv, 2.7, 'Talk_with_Hands_Open', 'Idle_3', it)) pose(P, 'Idle_3', it, true); }      // (v35.0: gone into and out of; it was there, and gone, in one picture)\n")
rep(U, "      pose(P, take, Math.max(0, t - at + 0.15) * 1.05, true, under, 1 - k, underT);\n", "      const uA = P.acts && P.acts[under], uD = uA ? uA.getClip().duration : 0;\n      pose(P, take, Math.max(0, t - at + 0.15) * 1.05, true, under, 1 - k, uD > 0 ? underT % uD : underT);      // (v35.0: the stand under it goes round as it does alone: past its own length it stood still, and was somewhere else in one picture as the words ended)\n")
