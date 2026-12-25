# s4: the green ones hold their spots: their crawl carries a body two metres and begins again where it began, in one picture
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, "        spirits.wander.forEach((P, i) => { if (LOST_RING[i]) whenReady(P, (Q) => pose(Q, i % 2 ? 'creep' : 'crawl', 0.37 * i + t * 0.9, true)); });\n",
"""        /* (v35.0: each held to its spot round her, hauling itself in to her and back over a stretch of its own take, its knees and hands on the floor both ways: the take carried it two metres off, and in one picture it was back) */
        spirits.wander.forEach((P, i) => { const R = LOST_RING[i]; if (R) whenReady(P, (Q) => { const nm = i % 2 ? 'creep' : 'crawl', a = 0.5 + 0.55 * i, x = CHAIR.x + R[0], z = CHAIR.z + R[1], ry = faceTo(x, z, CHAIR.x, CHAIR.z), h = hipsTravel(Q, nm, a + 0.45), c = Math.cos(ry), sn = Math.sin(ry);
          put(Q, x - h[0] * c - h[1] * sn, z + h[0] * sn - h[1] * c, ry); pose(Q, nm, pingOf(t + 0.7 * i, a, 0.9, 2.6 + 0.2 * (i % 3))); }); });
""")
rep('c_scast.js', "        if (C) { put(Q, C.x, C.z, C.ry); Q.group.visible = true; take(Q, 'crawl', 0); } else Q.group.visible = false; }));",
"""        /* (v35.0: the two that wait rock where they crouch, on a stretch of the crawl (P.win), until the fight wakes them (c_story.js shapeOf): their crawl went two metres across the floor and began again where it began, in one picture, every six seconds) */
        if (C) { put(Q, C.x, C.z, C.ry); Q.group.visible = true; Q.win = { crawl: [0.6 + 1.1 * i, 0.9, 3.4 - 0.5 * i] }; take(Q, 'crawl', 0); } else { Q.win = null; Q.group.visible = false; } }));""")
rep('c_story.js', "      P.group.visible = true; P.gone = false; P.alpha = 1; if (P.fx) { P.fx.set('uAlpha', 1); P.fx.set('uFill', large ? SPIRIT.large.fill : SPIRIT.wander.fill); }\n      return P;\n",
"""      P.group.visible = true; P.gone = false; P.alpha = 1; if (P.fx) { P.fx.set('uAlpha', 1); P.fx.set('uFill', large ? SPIRIT.large.fill : SPIRIT.wander.fill); }
      if (P.win) { P.win = null; for (const k in P.acts) P.acts[k].timeScale = 1; }      // (v35.0: awake: it crawls again)
      return P;
""")
rep(U, """        if (t < cry) pose(P, 'cry', pingOf(t, 2.6, 1.6, 2.4));
        else if (t < torn) pose(P, 'cry', Math.min(4.4, 0.4 + (t - cry) * 1.1));
""", """        /* (v35.0: its new cry, and the tearing, are come to through its claws at her shoulders, a quarter of a second each way: it had been at another moment of the same take from one picture to the next, its head 70 cm off; and its cry goes on until it is torn, where it had stood still for a second and a half) */
        const kc = t < torn - 0.2 ? (t < cry ? smo(c01((t - cry + 0.25) / 0.25)) : 1 - smo(c01((t - cry) / 0.25))) : t < torn ? smo(c01((t - torn + 0.2) / 0.2)) : 1 - smo(c01((t - torn) / 0.2)), tc = pingOf(t, 0.4, 1.0, 1.5);
        if (t < cry) pose(P, 'cry', pingOf(t, 2.6, 1.6, 2.4), false, 'claw', kc, tc);
        else if (t < torn) pose(P, 'cry', heldAt(0.4 + (t - cry) * 1.1, 3.6, 3.6, 4.2, 2.6, 2.4), false, 'claw', kc, tc);
""")
rep(U, "        else { const k = smo(c01((t - torn) / 1.1)); pose(P, 'cry', lp(1.0, 1.9, k)); P.group", "        else { const k = smo(c01((t - torn) / 1.1)); pose(P, 'cry', lp(1.0, 1.9, k), false, 'claw', kc, tc); P.group")
