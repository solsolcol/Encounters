"""edit5.py: play's line as it was; the group that has stopped behind the boy; the fence; the supper's turns"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
C=E('c_cast.js')
C.cut("    /* (28 Dec 2026, Chad's R295: they walk as friends do, in pairs, not as a file on parade:","    /* where the i-th of a line of n stands","",'LOOSE off')
C.rep("      const J = LOOSE[i % LOOSE.length], sp = s + dir * (row * ROW + J[0]), d = (alone ? 0 : (i % 2 === 0 ? -SIDE : SIDE)) + J[1];\n","      const sp = s + dir * row * ROW, d = alone ? 0 : (i % 2 === 0 ? -SIDE : SIDE);\n",'lineSpot')
C.done()
G=E('c_ygait.js')
G.s=G.s.rstrip('\n')+"""
    /* THE EIGHT WHO HAVE STOPPED BEHIND THE BOY (the turn, and the endings' first scene). Play's line (c_cast.js lineSpot: two by two, a metre and a half apart) is what walks behind him in play and is let be; seen from outside it was a file halted on parade. Here they have stopped as they came: nobody level with anybody, each a little turned to what has stopped them (road metres on
       from the line's own first place toward the boy, metres across, degrees off the road's own way) */
    const STOOD54 = { desmond: [0.15, -0.62, 7], jason: [-0.42, 0.55, -8], ravi: [-1.5, -0.86, 9], benny: [-1.85, 0.2, -4], mala: [-2.75, -0.4, 6], meiling: [-3.05, 0.8, -12], lily: [-4.15, 0.36, -5], rose: [-4.5, -0.62, 8] };
    function turnSpot(i) { const n = LINE.back.filter(m => m !== 'ryan')[i], [a, d, deg] = STOOD54[n], s = STATION.turn.line.s + a; return { s, d, ry: faceIn(s) + deg * Math.PI / 180 }; }
    function turnLineF(t) { LINE.back.filter(m => m !== 'ryan').forEach((n, i) => { const q = turnSpot(i), [x, z] = roadPos(q.s, q.d); standF(cast[n], x, z, q.ry, t + i * 0.37); }); }
"""
G.done()
Y=E('c_yfilm.js')
import re
Y.s=Y.s.replace("lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir)","turnSpot(i)")
Y.rep("      lineF(LINE.back.filter(n => n !== 'ryan'), STATION.turn.line.s, STATION.turn.line.dir, t);","      turnLineF(t);",'turnF')
Y.rep("else lineF(others, TL.s, TL.dir, t); wkRyan(t, T); }","else turnLineF(t); wkRyan(t, T); }",'A stands')
Y.rep("      const at = (n) => { const i = order.indexOf(n), q = lineSpot(i, order.length, s0, dir), [x, z] = roadPos(q.s, q.d); return { i, q, x, z }; };","      const at = (n) => { const i = order.indexOf(n), q = turnSpot(i), [x, z] = roadPos(q.s, q.d); return { i, q, x, z }; };",'A ways')
# the fence
Y.cut("    function fenceF(t) {","\n",
"""    /* (28 Dec 2026: nine people who did not move for sixty-six seconds, and he walked through them. At "We go back the same way" they turn for home, one after another: Desmond first, who has waited for nothing else; the old couple; Uncle Benny, and Auntie Rose at his side; Auntie Lily with her boy; Mei Ling; and Jason last, who looks up at it once more. While he stands and looks back
       (his own eyes, on the house) they see that he has not come, and come back to him; and as he goes to the front they fall in behind him, each where play has them walk from (c_play.js folSet: LINE.back, STATION.fence.line), so nobody is before him in the film's last picture and behind him in play's first, as they were.
       `go` the second they begin to turn, `on` how many metres they get, `v`; `back` the second they turn round, `bv` how fast they come) */
    const FGO = { desmond: { go: 0.95, on: 6.2, v: 1.36, back: 9.4, bv: 1.42 }, ravi: { go: 1.8, on: 4.6, v: 1.24, back: 9.7, bv: 1.5 }, mala: { go: 1.95, on: 4.3, v: 1.22, back: 8.6, bv: 1.5 }, benny: { go: 2.55, on: 3.6, v: 1.12, back: 9.0, bv: 1.32 }, rose: { go: 2.75, on: 3.4, v: 1.14, back: 8.2, bv: 1.45 },
                  lily: { go: 3.3, on: 2.4, v: 1.05, back: 7.9, bv: 1.5 }, ryan: { go: 3.75, on: 1.7, v: 0.95, back: 7.6, bv: 1.6 }, meiling: { go: 4.2, on: 2.0, v: 1.08, back: 9.2, bv: 1.35 }, jason: { go: 5.7, on: 1.1, v: 0.95, back: 9.9, bv: 1.2 } };
    const FBACK = ['ryan', 'lily', 'rose', 'mala', 'meiling', 'benny', 'jason', 'ravi', 'desmond'], FWAYS = new WeakMap();
    function fenceWays(T) { if (FWAYS.has(T)) return FWAYS.get(T); const t0 = T.zv54f4, st = STATION.fence.line;
      const W = waysApart(FBACK.map(n => { const q = FENCE.at[n], i = FENCE.order.indexOf(n), F = FGO[n], [s0, d0] = roadOf(q.x, q.z), k = LINE.back.indexOf(n), p = lineSpot(k, LINE.back.length, st.s, st.dir), s1 = s0 - F.on, lane = lp(d0, 0, 0.35);
          return journey(n, { at: [q.x, q.z], ry: q.ry, from: 0, to: T.end + 0.2, off: i * 0.43, beat: 0, side: d0 > 0 ? -1 : 1, acts: [{ t: t0 + F.go, go: [roadPos(s0 - F.on * 0.5, lp(d0, lane, 0.6)), roadPos(s1, lane)], v: F.v, up: 0.8, down: 1.0 },
            { t: t0 + F.back, go: [roadPos(s1 + 1.4, Math.max(lane, 1.05)), roadPos(p.s - 1.5, 1.28), roadPos(p.s - 0.2, lp(1.28, p.d, 0.75)), roadPos(p.s, p.d)], v: F.bv, up: 0.7, down: 0.8, then: p.ry }] }); }), 0, 0, 'the fence');
      FWAYS.set(T, W); return W; }
    function fenceF(t) { const W = fenceWays(FN54); for (const n of FENCE.order) journeyF(cast[n], W[n], t); }""",'fenceF')
Y.done()
H=E('c_yhome.js')
H.rep("if (n === 'desmond') lookIn(n, FHIM(), t, T.ds54f1 - 0.4, T.back, 0.7); });","if (n === 'desmond') lookIn(n, FHIM(), t, T.ds54f1 - 0.4, T.zv54f4 + 0.35, 0.7);\n        if (n === 'jason') lookIn(n, FWALL(), t, T.zv54f4 + 3.4, T.zv54f4 + 5.2, 0.9, 0.7, 0.7); });      // (the last of them, once more)",'fence looks')
H.rep("if (n === 'ryan') { lookIn(n, FROADB(), t, -2, T.end + 2, 0.85); return; }","if (n === 'ryan') { lookIn(n, FROADB(), t, -2, T.zv54f4 + 7.2, 0.85); return; }",'ryan fence')
H.done()
print('ok')
