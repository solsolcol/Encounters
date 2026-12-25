# s10 (25 Dec 2026, the judge of cut 7, sure 4 for the game as it was: "It is fright and a run; X is people told to go home"): a scream turns people at once
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move')
from lib import rep
F='c_yfilm.js'
rep(F, "up, down, then }, { t, stop: seconds }", "up, down, then, flee }, { t, stop: seconds }")
rep(F, "       standing take under it all keeps one clock from the first frame to the last */\n    const JH = 60,", """       standing take under it all keeps one clock from the first frame to the last.
       A FRIGHT HAS A LAW OF ITS OWN (`flee` on a `go`). A judge who was not told which game was which wrote of people coming round at 165 degrees a second after a scream: "like a calm drill ... people told to go home".
       Startled, somebody is round in half a second (440 degrees a second at the most, gathered in a seventh of one), and the first step is part of the turn: they go from 55 degrees into it, on a runner's legs and with
       a runner's arms from that step on, and keep more of the run in them than their pace alone would ask */
    const JH = 60,""")
rep(F, "down: a.down || 0.9, then: a.then, t0: null };", "down: a.down || 0.9, then: a.then, t0: null, flee: a.flee ? 0.35 : 0, t1: t };")
rep(F, "if (Math.abs(angTo(ry, h0)) < 50 * JD) way.t0 = t; }", "if (Math.abs(angTo(ry, h0)) < (way.flee ? 125 : 50) * JD) way.t0 = t; }")
rep(F, "        const most = (o.quick || (v > 2 ? 200 : 165)) * JD; let e =", "        const fl = way && way.flee ? 1 - smo(c01((t - way.t1 - 0.85) / 0.35)) : 0, most = lp(o.quick || (v > 2 ? 200 : 165), 440, fl) * JD; let e =")
rep(F, "        w = near(w, Math.max(-most, Math.min(most, e / 0.2)), (v > 2 ? 16 : 12) / JH); ry += w / JH;\n", "        w = near(w, Math.max(-most, Math.min(most, e / lp(0.2, 0.14, fl))), lp(v > 2 ? 16 : 12, 50, fl && fl * smo(c01((t - way.t1 + 0.02) / 0.12))) / JH); ry += w / JH;\n")
rep(F, "short = Math.max(0.55, Math.min(1, v / (0.88 * own))), [b, ground] = legsAt(G, v);\n", "short = Math.max(0.55, Math.min(1, v / (0.88 * own))), [b0, g0] = legsAt(G, v), more = way ? Math.max(fl, way.flee * c01((v - 1) / 1.5)) : 0, b = lp(b0, 1, more), ground = lp(g0, G.r.pace * G.r.cyc, more);\n")
rep(F, "        { const m = (v > 0.25 ? short : Math.max(0.5 * round, v / 0.25 * 0.55)) - mv; mw = near(mw, Math.max(-3.4, Math.min(3.4, m / 0.1)), 40 / JH);", "        { const m = lp(v > 0.25 ? short : Math.max(0.5 * round, v / 0.25 * 0.55), 0.85, fl) - mv; mw = near(mw, Math.max(-3.4, Math.min(lp(3.4, 3, fl), m / 0.1)), lp(40, 26, fl) / JH);")
rep(F, "        ph += Math.max(v / (ground * short), round * 0.95 * (1 - Math.min(1, v / 0.25))) / JH;\n", "        ph += Math.max(v / (ground * short), round * 0.95 * (1 - Math.min(1, v / 0.25)), 1.35 * fl) / JH;\n")
# --- the scream
rep(F, "      const tRun = T.rs54D1 + 0.18, tFall = T.js54D2 - 0.9;       // (0.35 until v35.0: at 0.35 the half turn, which takes a body most of a second, was over only after the cut to the road)\n", "      const tRun = T.rs54D1 + 0.18, tFall = T.js54D2 - 0.9;\n")
rep(F, """         Benny again before he stops, and walks back to him, as he did) */
      const RUN54 = { desmond: { v: 3.15, j: 0.12, A: 0.95, r: 0.78, D: 0.95 }, jason: { v: 3.3, j: 0.05, A: 0.8 }, ravi: { v: 3.45, j: 0.2, A: 0.85, r: 0.35, D: 0.95 },
                      benny: { v: 3.4, j: 0, A: 0.9 }, mala: { v: 3.5, j: 0.26, A: 0.85, r: 0.7, D: 1.0 }, meiling: { v: 3.55, j: 0.1, A: 0.75, r: 0.6, D: 1.05 },
                      rose: { v: 3.85, j: 0, A: 0.75, r: 0.95, D: 1.25 }, lily: { v: 3.75, j: 0.18, A: 0.8, r: 0.85, D: 1.05 } };
      const RUN0 = { v: 3.5, j: 0, A: 0.6, r: 0.6, D: 0.9 }, runOf = (n) => RUN54[n] || RUN0;
      const nrB = Math.ceil(others.length / 2) - 1, startOf = (n) => { const i = others.indexOf(n); return tRun + 0.1 * (nrB - Math.floor(i / 2)) + (i % 2) * 0.07 + runOf(n).j; };
""", """         Benny again before he stops, and walks back to him, as he did) */
      /* (`j`: how long after the scream begins each one's body goes, a fifth of a second behind their head: she who screams first, those beside her with her, and the two who heard it with their faces to us, Mala and Ravi,
         a moment later, while we still see them hear it. Uncle Benny runs as a man of his years and his weight does, and Jason behind him no faster) */
      const RUN54 = { desmond: { v: 3.05, j: 0.9, A: 0.6, r: 0.95, D: 0.95 }, jason: { v: 2.95, j: 0.78, A: 0.55 }, ravi: { v: 3.35, j: 0.84, A: 0.6, r: 0.35, D: 0.95 },
                      benny: { v: 3.0, j: 0.56, A: 0.6 }, mala: { v: 3.3, j: 0.74, A: 0.6, r: 0.5, D: 1.0 }, meiling: { v: 3.45, j: 0.5, A: 0.55, r: 0.6, D: 1.05 },
                      rose: { v: 3.85, j: 0.32, A: 0.55, r: 0.95, D: 1.25 }, lily: { v: 3.75, j: 0.44, A: 0.55, r: 0.85, D: 1.05 } };
      const RUN0 = { v: 3.5, j: 0.6, A: 0.6, r: 0.6, D: 0.9 }, runOf = (n) => RUN54[n] || RUN0, startOf = (n) => T.rs54D1 + runOf(n).j;
""")
rep(F, "         beat or snapped from one pose into the next, and stopped, turned and set off again each with a jolt. Every way here is a journey now (c_yfilm.js, \"A WAY GONE ON FOOT\"): the half turn at the\n         scream takes a second, as quick as a frightened body turns; the legs run as fast as the ground asks;", "         beat or snapped from one pose into the next, and stopped, turned and set off again each with a jolt. Every way here is a journey now (c_yfilm.js, \"A WAY GONE ON FOOT\"): the half turn at the\n         scream takes half a second, a fright's own law, the first step in it; the legs run as fast as the ground asks;")
rep(F, "RJ.benny = runWay('benny', iB, qB, [{ t: startOf('benny'), go: roadWay(qB.s, qB.s - 45, qB.d, laneOf(qB)), v: runOf('benny').v, up: runOf('benny').A }, {", "RJ.benny = runWay('benny', iB, qB, [{ t: startOf('benny'), go: roadWay(qB.s, qB.s - 45, qB.d, laneOf(qB)), v: runOf('benny').v, up: runOf('benny').A, flee: true }, {")
rep(F, ".concat([roadPos(jasAt.s, jasAt.d)]), v: RU.v, up: RU.A, down: 1.0, then: benXZ }]); return; }", ".concat([roadPos(jasAt.s, jasAt.d)]), v: RU.v, up: RU.A, down: 1.0, then: benXZ, flee: true }]); return; }")
rep(F, "        const run = [{ t: t0, go: roadWay(q.s, q.s - 45, q.d, lane), v: RU.v, up: RU.A }, {", "        const run = [{ t: t0, go: roadWay(q.s, q.s - 45, q.d, lane), v: RU.v, up: RU.A, flee: true }, {")
rep(F, "         Desmond and Ravi walk back to him (R88): 1.5 m a second brings it there when it came) */\n", "         Desmond and Ravi walk back to him (R88): 1.55 m a second brings it there when it came) */\n")
rep(F, "T.zv54D2 + runL() / 1.5 + 0.65);", "T.zv54D2 + runL() / 1.55 + 0.65);")
# --- heads: down from the tree and round before the body; a look back as they run
rep(F, "          const up = (n === 'ryan' ? 1 : smo(c01((t - T.beams - 0.2 * i) / 0.7))) * (1 - smo(c01((t - t0 + 0.1) / 0.4))), to = seesAt[n] != null ? smo(c01((t - seesAt[n] - 0.2) / 0.8)) : 0;\n          if (up > 0.002) lookNow(P, crownPt(), up, 0.95, 0); else if (to > 0.002) lookNow(P, benLook(), to, 0.95, 0); });\n",
"""          const up = (n === 'ryan' ? 1 : smo(c01((t - T.beams - 0.2 * i) / 0.7))) * (1 - (n === 'ryan' ? smo(c01((t - t0 + 0.1) / 0.4)) : smo(c01((t - t0 + 0.3) / 0.2)))), to = seesAt[n] != null ? smo(c01((t - seesAt[n] - 0.2) / 0.8)) : 0;
          if (up > 0.002) { lookNow(P, crownPt(), up, 0.95, 0); return; }
          if (to > 0.002) { lookNow(P, benLook(), to, 0.95, 0); return; }
          /* (the head goes first, where the body will face a fifth of a second later; and two of them look back over a shoulder as they run) */
          const h1 = n === 'ryan' ? 0 : smo(c01((t - t0 + 0.24) / 0.12)) * (1 - smo(c01((t - t0 - 0.5) / 0.3))), BK = BACK54[n], b1 = BK ? smo(c01((t - T.zv54D2 - BK[0]) / 0.3)) * (1 - smo(c01((t - T.zv54D2 - BK[0] - 0.65) / 0.4))) : 0;
          if (h1 > 0.002 || b1 > 0.002) { const p = P.group.position, y = b1 > 0.002 ? P.group.rotation.y + BK[1] * 2 : journeyAt(J, t + 0.2)[2]; lookNow(P, [p.x + Math.sin(y) * 4, 1.5, p.z + Math.cos(y) * 4], Math.max(h1, b1), 0.95, 0); } });
""")
rep(F, "      const ways = others.concat(['ryan']);\n", "      const ways = others.concat(['ryan']), BACK54 = { desmond: [0.85, 1], ravi: [1.95, -1] };       // (when after the cut to the road, and over which shoulder)\n")
# --- he pitches forward
rep(F, "      return stubFilm('endD', keys, rest.looks.map(q => q[1] === 'ROAD' ? [T.zv54D2, q[1]] : q), (t) => {\n        WLK.ft = t;\n", """      /* (falling_down was made on a man standing: his foot goes from under him and he sits back. Out of a run his feet stop and he does not: he is thrown forward over them first, his hands out before him) */
      const pitchF = (u) => 0.25 * smo(c01(u / 0.32)) * (1 - smo(c01((u - 0.4) / 0.42))), bG = cast.benny && cast.benny.group; if (bG) bG.rotation.order = 'YXZ';
      return stubFilm('endD', keys, rest.looks.map(q => q[1] === 'ROAD' ? [T.zv54D2, q[1]] : q), (t) => {
        WLK.ft = t; if (bG) bG.rotation.x = t < T.village ? pitchF(t - tFall) : 0;
""")
rep(F, "      }, () => { hairFilm(false); morningOff(); beamsOff(); fallShadow(null, 0, 0); });\n    }\n    function picEnd(k, T, parts) {", "      }, () => { hairFilm(false); morningOff(); beamsOff(); fallShadow(null, 0, 0); if (bG) bG.rotation.x = 0; });\n    }\n    function picEnd(k, T, parts) {")
# --- the people's library holds a body's turn to 230 degrees a second; every turn of these nine is made by the ways above, which have their own laws
rep('c_cast.js', "ease: false, turns: 230 };", "ease: false, turns: 520 };")
rep(F, "ravi: { s: benAt.s - 0.3, d: -0.75, w: 0.25 }, desmond: { s: benAt.s + 0.8, d: -0.85, w: 0.5 }", "ravi: { s: benAt.s - 0.3, d: -0.75, w: 0.85 }, desmond: { s: benAt.s + 0.8, d: -0.85, w: 0.15 }")
