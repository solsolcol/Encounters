"""edit2.py: ending A's way home and ending B's coming to the tree"""
P='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2/masters/v32.0/parts/c_yfilm.js'
s=open(P,encoding='utf-8').read(); n0=len(s)
def cut(a,b,new,what):
    global s
    assert s.count(a)==1,(what,s.count(a)); i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
def rep(a,b,what,k=1):
    global s
    assert s.count(a)==k,(what,s.count(a)); s=s.replace(a,b)
cut("    const LWAYS = new WeakMap(), LATE54 =","    function picEndA(T) {",
"""    /* (28 Dec 2026: from outside, four rows of two at one distance and one speed: a school class. WHO GOES WITH WHOM: the two aunties first, side by side, Auntie Lily half a step behind and once a look back for her boy; Ravi comes up to his wife, who has waited for him, and they go on together; Uncle Benny by himself on the road's side; Desmond, who wants to be home,
       quick, along the hill's side, past two of them; and Mei Ling stands turned to Jason until he has come, the last of them. `go`: seconds after "Walk first." they begin to come round; `v`; `to`: [metres on, metres across the road], where they are by then; `wait`: whom they stand turned to until they go. Nobody goes on the grass by more than a foot) */
    const LWAYS = new WeakMap(), HOME54 = {
      rose: { go: 0.0, v: 1.36, to: [[3, -0.45]] }, lily: { go: 0.2, v: 1.37, to: [[3, 0.45]] }, ravi: { go: 0.3, v: 1.40, to: [[1.6, 0.1], [4, 0.22]] }, mala: { go: 1.75, v: 1.40, to: [[3, -0.58]] },
      desmond: { go: 0.45, v: 1.52, to: [[1.5, -1.1], [3, -1.38]] }, benny: { go: 0.65, v: 1.38, to: [[0.9, 1.3], [2.3, 1.36], [5, 0.98]] }, jason: { go: 0.8, v: 1.45, to: [[3, -0.12], [7, -0.18]] }, meiling: { go: 3.1, v: 1.45, to: [[4, 0.62]], wait: 'jason', turn: 0.55 } };
    const HOME_ORDER = ['rose', 'lily', 'ravi', 'mala', 'desmond', 'jason', 'benny', 'meiling'];
    function lineWays(order, s0, dir, T, t0) {
      if (LWAYS.has(T)) return LWAYS.get(T);
      const at = (n) => { const i = order.indexOf(n), q = lineSpot(i, order.length, s0, dir), [x, z] = roadPos(q.s, q.d); return { i, q, x, z }; };
      const J = waysApart(HOME_ORDER.filter(n => order.includes(n)).map(n => { const { i, q, x, z } = at(n), H = HOME54[n], s1 = q.s - H.v * (T.village - t0) - 2, W = H.wait && order.includes(H.wait) ? at(H.wait) : null, pts = [], K = [[0, q.d]].concat(H.to);
          for (let m = 1; m <= Math.ceil((q.s - s1) / 0.75); m++) { const on = m * 0.75; let j = 0; while (j < K.length - 1 && K[j + 1][0] < on) j++; const a = K[j], b = K[Math.min(j + 1, K.length - 1)], u = b[0] > a[0] ? smo(c01((on - a[0]) / (b[0] - a[0]))) : 1; pts.push(roadPos(q.s - on, lp(a[1], b[1], u))); }
          return journey(n, { at: [x, z], ry: q.ry, from: t0 - 0.05, to: T.village + 0.1, off: i * 0.37, beat: 0, side: n === 'lily' || n === 'desmond' || n === 'jason' ? 1 : -1,
            acts: (W ? [{ t: t0 + H.turn, face: [W.x, W.z] }] : []).concat([{ t: t0 + H.go, go: pts, v: H.v, up: 0.85 }]) }); }), 0.7, T.village, 'ending A, going home');
      LWAYS.set(T, J); return J;
    }
""",'lineWays')
# the ways' own points close together are no corners: a way's corners are rounded only where it turns
rep("      const P = [pts[0]];\n      for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], la","      const P = [pts[0]];\n      for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1]; if (Math.abs(angTo(Math.atan2(b[0] - a[0], b[1] - a[1]), Math.atan2(c[0] - b[0], c[1] - b[1]))) < 0.02) { P.push(b); continue; }\n        const la",'bRound')
# ending A: Lily's look back
rep("        else if (t < T.village) { for (const n of others) journeyF(cast[n], LW[n], t); hideF(cast.ryan); morningOff(); }","        else if (t < T.village) { for (const n of others) journeyF(cast[n], LW[n], t); homeLooks(t, tGo); hideF(cast.ryan); morningOff(); }",'A looks')
rep("    function picEndA(T) {\n","""    /* a look over a shoulder on the way home: Auntie Lily for her boy, a second and a half; Jason to Mei Ling as he comes up to her (the head alone, within a neck's reach) */
    function homeLooks(t, t0) { const L = cast.lily, b = smo(c01((t - t0 - 4.3) / 0.45)) * (1 - smo(c01((t - t0 - 5.7) / 0.6))); if (L && L.ready && b > 0.002) { const p = L.group.position, y = L.group.rotation.y + 2.2; lookNow(L, [p.x + Math.sin(y) * 4, 1.5, p.z + Math.cos(y) * 4], b, 0.95, 0); }
      const J = cast.jason, M = cast.meiling, c = smo(c01((t - t0 - 3.0) / 0.6)) * (1 - smo(c01((t - t0 - 6.4) / 0.9))); if (J && M && J.ready && M.ready && c > 0.002) { const p = M.group.position, q = J.group.position; lookNow(J, [p.x, 1.5, p.z], c, 0.7, 0); lookNow(M, [q.x, 1.55, q.z], c, 0.7, 0); } }
    function picEndA(T) {
""",'homeLooks')
# ending B: each one's way a journey
cut("    const bTc = (w) => Math.max(B_UP + B_DOWN,","    const ryanFace = () => {",
"""    /* (28 Dec 2026: a journey each, as every other way in these films: they come round by steps before they go, they stop with their feet side by side, turned to the tree, and nobody goes in anybody's step (Jason and Uncle Benny had walked ten and a half seconds side by side as one)) */
    const BW_CACHE = new WeakMap();
    function bWalks(T) {
      if (BW_CACHE.has(T)) return BW_CACHE.get(T);
      const others = BST.others, tEnd = T.walk != null ? T.walk : T.ring + 12, L = [];
      for (const n of B_ORDER) { const R = B_WAY[n], i = others.indexOf(n), q = BST.ring[n]; if (!R || i < 0 || !q) continue; const q0 = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), S = roadPos(q0.s, q0.d), D = [q.x, q.z];
        const pts = R.s.map(o => [S[0] + o[0], S[1] + o[1]]).concat(R.d.map(o => [D[0] + o[0], D[1] + o[1]]), [D]), path = bRound([S].concat(pts));
        for (let k = 1; k < path.P.length; k++) if (BST.segBlocked(path.P[k - 1], path.P[k])) { console.warn('e5c4 ending B: ' + n + "'s way meets the bus stop"); break; }
        L.push(journey(n, { at: S, ry: q0.ry, from: R.base(T) - 0.1, to: tEnd + 0.1, off: i * 0.37, beat: 0, acts: [{ t: R.base(T), go: pts, v: R.v, up: B_UP, down: B_DOWN, then: q.ry }] })); }
      const W = waysApart(L, B_MIN, tEnd, 'ending B'); for (const n in W) { const R = B_WAY[n]; W[n].arrive += W[n].from - (R.base(T) - 0.1); if (R.by && W[n].arrive > R.by(T)) console.warn('e5c4 ending B: ' + n + ' stands at ' + W[n].arrive.toFixed(1) + ' s, after ' + R.by(T).toFixed(1) + ' s'); }
      BW_CACHE.set(T, W); return W;
    }
""",'bWalks')
rep("BST.others.forEach((n) => { const w = BW[n]; if (!w) return; bWalkF(cast[n], n, w, t);","BST.others.forEach((n) => { const w = BW[n]; if (!w) return; journeyF(cast[n], w, t);",'B laid')
open(P,'w',encoding='utf-8').write(s); print('c_yfilm.js',n0,'->',len(s))
