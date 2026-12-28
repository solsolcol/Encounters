"""edit6.py: the fence: they go; on the cut to his eyes they are behind him; they walk in after him"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.cut("    /* (28 Dec 2026: nine people who did not move for sixty-six seconds,","    function fenceF(t) {",
"""    /* (28 Dec 2026: nine people who did not move for sixty-six seconds, and he walked through them. At "We go back the same way" they turn for home, one after another: Desmond first, who has waited for nothing else; the old couple; Uncle Benny, and Auntie Rose at his side; Auntie Lily with her boy; Mei Ling; and Jason last, who looks up at it once more. Then he looks back, and the
       picture is his own eyes on the house (T.vision, a cut): while nobody sees them they have come back to him, and stand behind him two by two; and at "Walk faster" they walk in after him, each to the very place play has them walk from (c_play.js folSet: LINE.back, STATION.fence.line): nobody is before him in the film's last picture and behind him in play's first, as they were.
       `go` the second they begin to turn, after the line's own; `on` how many metres they get; `v` metres a second */
    const FGO = { desmond: { go: 0.95, on: 9.5, v: 1.36 }, ravi: { go: 1.8, on: 7.4, v: 1.24 }, mala: { go: 1.95, on: 7.2, v: 1.22 }, benny: { go: 2.55, on: 6.2, v: 1.12 }, rose: { go: 2.75, on: 6.0, v: 1.14 }, lily: { go: 3.3, on: 5.2, v: 1.05 }, ryan: { go: 3.75, on: 4.8, v: 0.98 }, meiling: { go: 4.2, on: 4.2, v: 1.08 }, jason: { go: 5.7, on: 3.0, v: 1.0 } };
    const FWAYS = new WeakMap(), FBACK = 2.4;      // (metres further from home than play's own places: what they walk in)
    function fenceWays(T) { if (FWAYS.has(T)) return FWAYS.get(T); const t0 = T.zv54f4, cut = T.vision != null ? T.vision : T.end, st = STATION.fence.line, N = LINE.back.length, OUT = {}, IN = {};
      const go = waysApart(FENCE.order.slice().sort((a, b) => FGO[a].go - FGO[b].go).map(n => { const q = FENCE.at[n], F = FGO[n], [s0, d0] = roadOf(q.x, q.z), lane = Math.max(-1.0, Math.min(1.0, d0 * 0.75));
          return journey(n, { at: [q.x, q.z], ry: q.ry, from: 0, to: cut + 0.1, off: FENCE.order.indexOf(n) * 0.43, beat: 0, side: d0 > 0 ? -1 : 1, acts: [{ t: t0 + F.go, go: roadWay(s0, s0 - F.on, d0, lane, 3), v: F.v, up: 0.8, down: 1.0 }] }); }), 0.7, cut, 'the fence, going');
      LINE.back.forEach((n, k) => { const p = lineSpot(k, N, st.s, st.dir), row = Math.floor(k / 2); IN[n] = journey(n, { at: roadPos(p.s + FBACK, p.d), ry: faceOut(p.s + FBACK), from: cut - 0.05, to: T.end + 0.2, off: k * 0.43, beat: 0.5 * (k % 2), acts: [{ t: (T.zv54f7 != null ? T.zv54f7 : T.end - 3.2) + 0.1 + 0.16 * row + 0.09 * (k % 2), go: [roadPos(p.s, p.d)], v: 1.3, up: 0.7, down: 0.8, then: p.ry }] }); });
      const W = { go, IN, cut }; FWAYS.set(T, W); return W; }
""",'fence ways')
Y.rep("    function fenceF(t) { const W = fenceWays(FN54); for (const n of FENCE.order) journeyF(cast[n], W[n], t); }","    function fenceF(t) { const W = fenceWays(FN54), J = t < W.cut ? W.go : W.IN; for (const n of FENCE.order) journeyF(cast[n], J[n], t); }",'fenceF')
Y.done()
H=E('c_yhome.js')
H.s=H.s.replace("if (n === 'ryan') { lookIn(n, FROADB(), t, -2, T.zv54f4 + 7.2, 0.85); return; }","if (n === 'ryan') { lookIn(n, FROADB(), t, -2, T.zv54f4 + 3.6, 0.85); return; }")
H.done()
print('ok')
