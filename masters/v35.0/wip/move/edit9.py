"""edit9.py: the supper's half turns with a foot; the eight stop into the turn; ending A: his aunt starts for him"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
H=E('c_yhome.js')
H.cut("    /* A BODY THAT COMES ROUND (from, how long, to):","    function ringBase(n, t, T) {",
"""    /* A BODY THAT COMES ROUND (from, how long, to): farther than a neck and a chest go (RTURN), and so with a foot (the engine's feet step under a body that turns). His aunt, who has to turn from the old couple's joke to him, to "Brother", to Jason and back to him; the boy a little, out of manners; and (28 Dec 2026, MOVE: from behind them all nine backs stayed in one plane while
       nine heads went round) those who stand with their backs or sides to it at "Down the road only.": Desmond first, who does not like it, Uncle Benny, Mala; Desmond on to Jason to say so; and at "Brother is here what" the same three to him, chests and all */
    const RT_BASE = new WeakMap();
    function ringTurns(T) { if (!RT_BASE.has(T)) RT_BASE.set(T, {
      lily: [[T.ly54o1 - 0.75, 1.9, 135], [T.ry54o1 + 0.35, 2.0, 205], [T.js54o2 + 3.1, 1.9, 265], [T.ds54o2 + 0.2, 2.0, 135]],
      ryan: [[T.ry54o1 - 1.3, 1.5, 200], [T.ly54o2 + 1.3, 2.2, 168]],
      desmond: [[T.js54o2 + 0.7, 1.5, 212], [T.ds54o1 - 0.35, 1.7, 302], [T.js54o4 + 0.75, 1.9, 214]],
      benny: [[T.js54o2 + 1.05, 1.6, 132], [T.js54o2 + 3.9, 1.8, 86], [T.js54o4 + 1.05, 1.7, 124]],
      mala: [[T.js54o2 + 1.5, 1.7, 146], [T.ds54o1 + 0.7, 1.8, 104], [T.js54o4 + 1.6, 1.7, 142]] }); return RT_BASE.get(T); }
""",'ringTurns')
H.done()
G=E('c_ygait.js')
G.rep("    function turnLineF(t) { LINE.back.filter(m => m !== 'ryan').forEach((n, i) => { const q = turnSpot(i), [x, z] = roadPos(q.s, q.d); standF(cast[n], x, z, q.ry, t + i * 0.37); }); }",
"""    function turnLineF(t) { LINE.back.filter(m => m !== 'ryan').forEach((n, i) => { const q = turnSpot(i), [x, z] = roadPos(q.s, q.d); standF(cast[n], x, z, q.ry, t + i * 0.37); }); }
    /* THEY STOP INTO THE PICTURE (the turn's first second; it had them standing already, as if they had never walked): each comes the last step or two back up the path to where they will stand, one after another, and is still */
    let TSTOP = null;
    function turnStopF(t) {
      if (!TSTOP) { const L = LINE.back.filter(m => m !== 'ryan'), ON = { desmond: [0.95, -0.55], jason: [1.05, -0.1], ravi: [0.85, -0.35], benny: [0.7, 0.05], mala: [0.8, -0.15], meiling: [0.9, 0.2], lily: [1.0, -0.4], rose: [0.75, 0.3] };
        TSTOP = {}; L.forEach((n, i) => { const q = turnSpot(i), [m, at] = ON[n]; TSTOP[n] = journey(n, { at: roadPos(q.s - m, q.d * 0.9), ry: faceIn(q.s - m), from: at - 0.75, to: 3, off: i * 0.37, beat: 0.5 * (i % 2), side: i % 2 ? 1 : -1, acts: [{ t: at - 0.7, go: [roadPos(q.s, q.d)], v: 1.1, up: 0.3, down: 0.75, then: q.ry }] }); }); }
      LINE.back.forEach((n) => { if (TSTOP[n]) journeyF(cast[n], TSTOP[n], t); }); }
""",'turnStopF')
G.done()
Y=E('c_yfilm.js')
Y.rep("      turnLineF(t);\n","      turnStopF(t);\n",'turn film') if Y.s.count("      turnLineF(t);\n")==1 else print('turnLineF lines', Y.s.count("      turnLineF(t);\n"))
# ending A: Lily starts for him, and stops
Y.rep("          return journey(n, { at: [x, z], ry: q.ry, from: t0 - 0.05, to: T.village + 0.1, off: i * 0.37, beat: 0, side: { rose: -1, lily: 1,","          /* (his aunt starts for him as Zavier goes, and stops: he is seeing to it) */\n          const first = n === 'lily' ? [{ t: T.go + 0.55, go: [roadPos(q.s + 1.05, q.d + 0.05)], v: 1.05, up: 0.6, down: 0.75 }] : [];\n          return journey(n, { at: [x, z], ry: q.ry, from: n === 'lily' ? T.go : t0 - 0.05, to: T.village + 0.1, off: i * 0.37, beat: 0, side: { rose: -1, lily: 1,",'lily first')
Y.rep("desmond: -1, jason: 1 }[n] || 1, acts: [{ t: t0 + H.go, go: pts, v: H.v, up: 0.85 }] }); }), 0.7, T.village, 'ending A, going home');","desmond: -1, jason: 1 }[n] || 1, acts: first.concat([{ t: t0 + H.go, go: pts, v: H.v, up: 0.85 }]) }); }), 0.7, T.village, 'ending A, going home');",'lily acts')
Y.rep("        if (t < T.walk) { if (t >= tGo) { for (const n of others) journeyF(cast[n], LW[n], t); } else turnLineF(t); wkRyan(t, T); }","        if (t < T.walk) { if (t >= tGo) { for (const n of others) journeyF(cast[n], LW[n], t); } else { turnLineF(t); journeyF(cast.lily, LW.lily, t); } wkRyan(t, T); }",'A first')
Y.done(); print('ok')
