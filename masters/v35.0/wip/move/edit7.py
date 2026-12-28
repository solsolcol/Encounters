"""edit7.py: the fence: who goes when, their lanes, nobody stopping before the cut"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.cut("    /* (28 Dec 2026: nine people who did not move for sixty-six seconds,","    const FWAYS = new WeakMap(), FBACK = 2.4;",
"""    /* (28 Dec 2026: nine people who did not move for sixty-six seconds, and he walked through them. At "We go back the same way" they turn for home, one after another: Desmond first, who has waited for nothing else; Auntie Lily with her boy; the old couple; Uncle Benny, and Auntie Rose at his side; Mei Ling; and Jason last, who looks up at it once more. Then he looks back, and the
       picture is his own eyes on the house (T.vision, a cut): while nobody sees them they have come back to him, and stand behind him two by two; and at "Walk faster" they walk in after him, each to the very place play has them walk from (c_play.js folSet: LINE.back, STATION.fence.line): nobody is before him in the film's last picture and behind him in play's first, as they were.
       `go` the second they begin to turn, after the line's own; `v` metres a second; `d` metres across the road, where they walk) */
    const FGO = { desmond: { go: 0.95, v: 1.40, d: -1.05 }, lily: { go: 1.55, v: 1.20, d: -0.15 }, ryan: { go: 1.75, v: 1.24, d: 0.66 }, mala: { go: 2.2, v: 1.17, d: 0.72 }, ravi: { go: 2.35, v: 1.19, d: 1.45 }, benny: { go: 2.8, v: 1.13, d: 0.55 }, rose: { go: 3.0, v: 1.15, d: -0.25 }, meiling: { go: 3.95, v: 1.16, d: 0.6 }, jason: { go: 5.7, v: 1.05, d: 0.35 } };
""",'FGO')
Y.cut("      const go = waysApart(FENCE.order.slice()","      LINE.back.forEach((n, k) => { const p = lineSpot(k, N, st.s, st.dir)",
"""      const go = waysApart(FENCE.order.slice().sort((a, b) => FGO[a].go - FGO[b].go).map(n => { const q = FENCE.at[n], F = FGO[n], [s0, d0] = roadOf(q.x, q.z);
          return journey(n, { at: [q.x, q.z], ry: q.ry, from: 0, to: cut + 0.1, off: FENCE.order.indexOf(n) * 0.43, beat: 0, side: d0 > 0 ? -1 : 1, acts: [{ t: t0 + F.go, go: roadWay(s0, s0 - F.v * (cut - t0 - F.go) - 1.5, d0, F.d, 3), v: F.v, up: 0.8 }] }); }), 0.7, cut, 'the fence, going');
""",'go')
Y.done(); print('ok')
