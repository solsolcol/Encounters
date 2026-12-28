"""edit4.py: a step without a turn; ending B at the tree; ending C's eight; the way home in B; the village's arrivals"""
B='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2/masters/v32.0/parts/'
def load(f): return open(B+f,encoding='utf-8').read()
def save(f,s): open(B+f,'w',encoding='utf-8').write(s)
class E:
    def __init__(s,f): s.f=f; s.s=load(f)
    def rep(s,a,b,what,k=1):
        assert s.s.count(a)==k,(what,s.s.count(a)); s.s=s.s.replace(a,b)
    def cut(s,a,b,new,what):
        assert s.s.count(a)==1,(what,s.s.count(a)); i=s.s.index(a); j=s.s.index(b,i); s.s=s.s[:i]+new+s.s[j:]
    def done(s): save(s.f,s.s)
Y=E('c_yfilm.js')
# ---- a step without a turn
Y.rep("let x = o.at[0], z = o.at[1], ry = o.ry, w = 0, ph =","let x = o.at[0], z = o.at[1], ry = o.ry, step = null, w = 0, ph =",'step var')
Y.rep("          if (a.face != null) face = a.face; }\n","          if (a.step) step = { t, secs: a.secs || 0.9, d: a.step, k: 0 };                       // (a step back, or aside, facing as they face: [metres, metres] of the ground; the engine's feet step under it)\n          if (a.face != null) face = a.face; }\n",'step act')
Y.rep("        v = i ? (s - s0) * JH : 0; if (v < 0) v = 0;                 // (a new way begins at nought)\n","        v = i ? (s - s0) * JH : 0; if (v < 0) v = 0;                 // (a new way begins at nought)\n        if (step) { const k1 = smo(c01((t - step.t) / step.secs)); x += step.d[0] * (k1 - step.k); z += step.d[1] * (k1 - step.k); step.k = k1; }\n",'step laid')
Y.rep("acts: [{ t, go: [points on from there], v, up, down, then, flee }, { t, stop: seconds }, { t, face: a turn, or [x, z] }] }","acts: [{ t, go: [points on from there], v, up, down, then, flee }, { t, stop: seconds }, { t, face: a turn, or [x, z] }, { t, step: [metres, metres], secs }] }",'words')
# ---- B: at the tree
Y.cut("      const W = waysApart(L, B_MIN, tEnd, 'ending B'); for (const n in W) {","      BW_CACHE.set(T, W); return W;",
"""      const W = waysApart(L, B_MIN, tEnd, 'ending B');
      /* (28 Dec 2026: seen from outside, eight necks turned 52 to 62 degrees round on their chests to look up at it, and half of them could not have seen it at all. A FACE GOES UP AND THE BODY COMES ROUND UNDER IT, as far as leaves a neck a third of a right angle; and on "Walk. Now." they turn for home, those by the road first, before the picture leaves them) */
      B_GOES.forEach((n, k) => { const J = W[n], R = B_WAY[n], q = BST.ring[n]; if (!J || !q) return; const L0 = L.find(o => o.n === n), late = J.from - L0.from, stands = L0.arrive + late, j = BST.tipOrder.indexOf(n), tip = Math.max(T.ring + 0.6 + 0.55 * j, stands + 0.5);
        if (R.by && stands > R.by(T)) console.warn('e5c4 ending B: ' + n + ' stands at ' + stands.toFixed(1) + ' s, after ' + R.by(T).toFixed(1) + ' s');
        const e = angTo(q.ry, Math.atan2(CROWN[0].x - q.x, CROWN[0].z - q.z)), keep = Math.min(0.52, Math.abs(e) * 0.45), up = q.ry + Math.sign(e) * (Math.abs(e) - keep), acts = B_ACTS.get(L0.key).concat([{ t: tip + 0.12 - late, face: up }]);
        if (T.zv54B4 != null) { const [s0, d0] = roadOf(q.x, q.z), a = T.zv54B4 + 2.85 + 0.17 * k - late; acts.push({ t: a, go: [roadPos(s0 - 1.2, lp(d0, 0.1, 0.25)), roadPos(s0 - 6, lp(d0, 0.1, 0.8))], v: 1.35, up: 0.8 }); }
        W[n] = Object.assign(journey(n, Object.assign({}, B_OPTS.get(L0.key), { acts })), { from: J.from, stands, tip }); });
""",'bWalks tips')
Y.rep("        L.push(journey(n, { at: S, ry: q0.ry, from: R.base(T) - 0.1, to: tEnd + 0.1, off: i * 0.37, beat: 0, acts: [{ t: R.base(T), go: pts, v: R.v, up: B_UP, down: B_DOWN, then: q.ry }] })); }",
"""        const opts = { at: S, ry: q0.ry, from: R.base(T) - 0.1, to: tEnd + 0.1, off: i * 0.37, beat: 0 }, acts = [{ t: R.base(T), go: pts, v: R.v, up: B_UP, down: B_DOWN, then: q.ry }], J = journey(n, Object.assign({ acts }, opts)); J.key = n; B_ACTS.set(n, acts); B_OPTS.set(n, opts); L.push(J); }""",'bWalks journeys')
Y.rep("    const BW_CACHE = new WeakMap();\n    function bWalks(T) {","    const BW_CACHE = new WeakMap(), B_ACTS = new Map(), B_OPTS = new Map(), B_GOES = ['desmond', 'lily', 'ravi', 'mala', 'meiling', 'rose', 'benny', 'jason'];      // (who turns for home when)\n    /* where a place of the world lies on the road: [metres along it, metres across it] */\n    function roadOf(x, z) { let b = 0, m = 1e9; for (let s = 0; s < 305; s += 1) { const [a, c] = roadPos(s, 0), d = Math.hypot(a - x, c - z); if (d < m) { m = d; b = s; } } for (let s = b - 1, e = b + 1; s <= e; s += 0.05) { const [a, c] = roadPos(s, 0), d = Math.hypot(a - x, c - z); if (d < m) { m = d; b = s; } } const [a, c] = roadPos(b, 0), [a1, c1] = roadPos(b, 1); return [b, (x - a) * (a1 - a) + (z - c) * (c1 - c)]; }\n    function bWalks(T) {",'caches')
Y.cut("          const j = BST.tipOrder.indexOf(n), tip = Math.max(T.ring + 0.6 + 0.55 * j, w.arrive + 0.5);","      }, (t) => {\n        hairFilm(t < T.walk, c01((t - T.blow - 0.3) / 0.6), t);",
"""          /* (until it is their turn to look up they look at the boy; and "Don't look up. Nobody look up.": one after another they do as they are told, Jason last, their eyes on him who says it) */
          const P1 = cast[n], k = B_GOES.indexOf(n), td = T.zv54B4 + 0.45 + 0.17 * k + (n === 'jason' ? 0.45 : 0), up = smo(c01((t - w.tip) / 0.8)) * (1 - smo(c01((t - td) / 0.7))), at = smo(c01((t - w.stands + 0.3) / 0.8)) * (1 - smo(c01((t - w.tip) / 0.5))), him = smo(c01((t - td - 0.35) / 0.6)) * (1 - smo(c01((t - T.zv54B4 - 2.6 - 0.17 * k) / 0.6)));
          if (!P1 || !P1.ready) return; if (up > 0.002) lookNow(P1, crownPt(), up, 0.9, 0); else if (at > 0.002) lookNow(P1, ryanFace(), at, 0.6, 0); else if (him > 0.002) lookNow(P1, [stand[0], 1.6, stand[2]], him, 0.6, 0); });
""",'B looks')
# ---- C: the eight
Y.cut("      const jaI = others.indexOf('jason'), jJ = journey('jason',","      return stubFilm('endC', keys, rest.looks, (t) => {",
"""      /* (28 Dec 2026: seen from outside, everybody but Jason stood on one spot for forty-three seconds, nine of them after they had been told to walk. Each has a way of their own now, on the words: Mei Ling a step back at "Legs hanging down", Auntie Rose at "Long"; at "It's looking at me" Jason, who had gone nearest, comes back from it a step, and Auntie Lily starts for her
         boy and stops at "Stop."; and on "Everybody walk." they turn and go, one after another, home, and are still going when the picture meets them on the road) */
      const CWAYS = (() => { const back = (m) => { const f = faceIn(STATION.turn.line.s); return [-Math.sin(f) * m, -Math.cos(f) * m]; }, go = T.zv54C3 + 4.35, GO = { rose: 0.2, mala: 0.45, desmond: 0.6, meiling: 0.75, ravi: 0.95, benny: 1.25, lily: 1.5, jason: 1.3 }, V = { rose: 1.33, lily: 1.36, mala: 1.36, meiling: 1.36, ravi: 1.40, benny: 1.34, desmond: 1.52, jason: 1.50 }, LANE = { rose: -0.5, lily: 0.38, mala: -0.36, meiling: 0.52, ravi: -0.3, benny: 0.6, desmond: -1.27, jason: 0.05 };
        return waysApart(['rose', 'mala', 'meiling', 'desmond', 'ravi', 'benny', 'lily', 'jason'].map(n => { const q = spot(n), acts = []; let s0 = q.s, d0 = q.d;
          if (n === 'jason') { acts.push({ t: T.js54C1 - 0.6, go: [jB], v: 1.2, up: 0.7, down: 0.8 }, { t: T.ry54C3 + 0.75, step: back(0.55), secs: 0.9 }); s0 = STATION.turn.line.s + 3.2 - 0.55; d0 = jA.d * 0.5; }
          if (n === 'meiling') acts.push({ t: T.ry54C2 + 0.95, step: back(0.36), secs: 0.85 }); if (n === 'rose') acts.push({ t: T.ry54C2 + 2.0, step: back(0.34), secs: 0.95 });
          if (n === 'lily') { acts.push({ t: T.ry54C3 + 0.55, go: [roadPos(q.s + 1.25, q.d + 0.15)], v: 1.05, up: 0.6, down: 0.6 }); s0 += 1.25; d0 += 0.15; }
          const v = V[n], end = T.village != null ? T.village : T.walk, pts = []; for (let m = 1; m <= Math.ceil((v * (end - go) + 2) / 0.75); m++) pts.push(roadPos(s0 - m * 0.75, lp(d0, LANE[n], smo(c01(m * 0.75 / 3)))));
          acts.push({ t: go + GO[n], go: pts, v, up: 0.85 });
          return journey(n, { at: [q.x, q.z], ry: q.ry, from: 0, to: end + 0.1, off: others.indexOf(n) * 0.41, beat: 0, side: others.indexOf(n) % 2 ? 1 : -1, acts }); }), 0, 0, 'ending C'); })();
""",'C ways')
Y.cut("        others.forEach((n) => { const q = spot(n);\n          if (n === 'jason') journeyF(cast.jason, jJ, t);","      }, (t) => {\n        hairFilm(t < T.walk, c01((t - (T.walk - 1.2)) / 1.0), t);",
"""        cEight(t); });
""",'C laid')
Y.rep("        if (t >= T.walk) { rest.onFrame(t); return; }\n        /* Ryan: his face on the tree all through;","        if (t >= T.walk) { rest.onFrame(t); if (T.village != null && t < T.village) cEight(t); return; }\n        /* Ryan: his face on the tree all through;",'C on the road')
Y.rep("      return stubFilm('endC', keys, rest.looks, (t) => {","""      /* (their faces go up with the words, each on their own; and come down one after another once he has said "Stop.", to him, then to the ground before them) */
      const cEight = (t) => others.forEach((n, i) => { const P1 = cast[n]; journeyF(P1, CWAYS[n], t); if (!P1 || !P1.ready) return; const td = T.zv54C3 + 0.7 + 0.32 * ((i * 3) % 8) + (n === 'jason' ? 0.5 : 0), up = smo(c01((t - tipAt[n]) / 0.9)) * (1 - smo(c01((t - td) / 0.7))), him = smo(c01((t - td - 0.3) / 0.6)) * (1 - smo(c01((t - T.zv54C3 - 4.3 - 0.1 * i) / 0.6)));
        if (up > 0.002) lookNow(P1, crownPt(), up, 0.95, 0); else if (him > 0.002) lookNow(P1, [side[0], 1.55, side[2]], him, 0.6, 0); });
      return stubFilm('endC', keys, rest.looks, (t) => {""",'cEight')
Y.done()
# ---- the way home (B) and the village
H=E('c_yhome.js')
H.cut("    const HOMEBY = {","    function homeGone(k, T, t) {",
"""    /* (28 Dec 2026, MOVE: they stood in fours of two at the cut and set off with him, all in one moment. They are walking already as the picture finds them, each at a pace of their own; metres before him, metres across, metres a second) */
    const HOMEAT = { B: { desmond: [3.5, -0.85, 1.47], jason: [3.3, 0.35, 1.42], ravi: [5.2, -0.72, 1.41], mala: [5.0, 0.2, 1.40], meiling: [6.8, 0.75, 1.39], lily: [6.9, -0.3, 1.40], benny: [8.3, 0.45, 1.36], rose: [8.6, -0.45, 1.38] } };
""",'HOMEAT')
H.cut("      const H = homeGone(k, T, t), L = HOMEBY[k]; homeBoy(k, T, t); if (!L) return;","      /* (B: one after another they look round;",
"""      homeBoy(k, T, t); const L = HOMEAT[k]; if (!L) return; const s0 = homeGone(k, T, T.walk).s0;
      Object.keys(L).forEach((n, i) => { const [on, d, v] = L[n], g = v * (t - T.walk) + 0.25, s = s0 - on - g, [x, z] = roadPos(s, d); gaitF(cast[n], n, x, z, faceOut(s), g, 1, v, t + i * 0.37, i * 0.29); });
""",'homeF')
H.cut("    function villageF(k, T, t) {","      if (k === 'A') { lookIn('lily', 'ryan', t,",
"""    /* (28 Dec 2026, MOVE: they stood there at the cut as if they had been put down. Each comes the last steps to the place and round to him, one after another, in the picture's first two seconds; whoever is spoken to, or speaks, first) */
    const VILLFIRST = { A: ['lily', 'ryan'], B: ['rose', 'benny'], C: ['jason', 'meiling', 'rose'], D: ['lily', 'ryan'] }, VWAYS = new WeakMap();
    function villageWays(k, T) { if (VWAYS.has(T)) return VWAYS.get(T); const F = VILLFIRST[k] || [], order = F.concat(['mala', 'desmond', 'lily', 'ravi', 'rose', 'benny', 'meiling', 'jason', 'ryan'].filter(n => !F.includes(n))), W = {};
      order.forEach((n, i) => { const [a, d, deg] = VILLAT[n], own = VILLRY[k] && VILLRY[k][n], ry = rad54(own != null ? own : deg), s1 = RS.spawn - a, at = T.village + (i < F.length ? -1.15 + 0.12 * i : -0.75 + 0.24 * (i - F.length)), way = 1.9, v = 1.2, t0 = at - way / v - 0.45, from = roadPos(s1 + way, d * 0.92);
        W[n] = journey(n, { at: from, ry: faceOut(s1 + way), from: t0 - 0.05, to: T.morning + 0.1, off: i * 0.37, beat: 0.5 * (i % 2), side: i % 2 ? 1 : -1, acts: [{ t: t0, go: [roadPos(s1, d)], v, up: 0.5, down: 0.8, then: ry }] }); });
      VWAYS.set(T, W); return W; }
    function villageF(k, T, t) {
      const W = villageWays(k, T); NINE.forEach((n) => journeyF(cast[n], W[n], t));
""",'villageF')
H.rep("RS.spawn - a, d), own = VILLRY","RS.spawn - a, d), own = VILLRY",'none',0) if False else None
H.done(); print('done')
