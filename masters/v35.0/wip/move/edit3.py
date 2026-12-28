P='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2/masters/v32.0/parts/c_yfilm.js'
s=open(P,encoding='utf-8').read()
def cut(a,b,new,what):
    global s
    assert s.count(a)==1,(what,s.count(a)); i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
cut("    /* (28 Dec 2026: from outside, four rows of two at one distance and one speed: a school class.","    function lineWays(order, s0, dir, T, t0) {",
"""    /* (28 Dec 2026: from outside, four rows of two at one distance and one speed: a school class. WHO GOES WITH WHOM: they leave from the front, as they stand: the two aunties, Auntie Lily half a step behind and once a look back for her boy; Mala and Mei Ling; Ravi comes up to his wife's side; Uncle Benny a little behind everybody, slowly; Desmond, who wants
       to be home, across behind them and past three of them on the road's side; and Jason last, by himself, with a look back up at it. `go`: seconds after "Walk first." they begin to come round; `v`, metres a second; `to`: [metres on, metres across the road], where they are by then. Nobody is on the grass by more than a hand) */
    const LWAYS = new WeakMap(), HOME54 = {
      rose: { go: 0.0, v: 1.37, to: [[3, -0.5]] }, lily: { go: 0.25, v: 1.355, to: [[3, 0.4]] }, mala: { go: 0.35, v: 1.385, to: [[4, -0.42]] }, meiling: { go: 0.5, v: 1.385, to: [[4, 0.4]] },
      ravi: { go: 0.62, v: 1.48, to: [[2.5, -1.12], [6, -1.18]] }, desmond: { go: 0.55, v: 1.61, to: [[0.5, -0.2], [2.4, 1.28]] }, benny: { go: 0.8, v: 1.40, to: [[4, 0.45]] }, jason: { go: 1.0, v: 1.46, to: [[4, -0.2]] } };
    const HOME_ORDER = ['rose', 'lily', 'mala', 'meiling', 'ravi', 'benny', 'desmond', 'jason'];
""",'HOME54')
cut("      const J = waysApart(HOME_ORDER.filter(n => order.includes(n)).map(n => {","      LWAYS.set(T, J); return J;",
"""      const J = waysApart(HOME_ORDER.filter(n => order.includes(n)).map(n => { const { i, q, x, z } = at(n), H = HOME54[n], s1 = q.s - H.v * (T.village - t0) - 2, pts = [], K = [[0, q.d]].concat(H.to);
          for (let m = 1; m <= Math.ceil((q.s - s1) / 0.5); m++) { const on = m * 0.5; let j = 0; while (j < K.length - 1 && K[j + 1][0] < on) j++; const a = K[j], b = K[Math.min(j + 1, K.length - 1)], u = b[0] > a[0] ? smo(c01((on - a[0]) / (b[0] - a[0]))) : 1; pts.push(roadPos(q.s - on, lp(a[1], b[1], u))); }
          return journey(n, { at: [x, z], ry: q.ry, from: t0 - 0.05, to: T.village + 0.1, off: i * 0.37, beat: 0, side: { rose: -1, lily: 1, mala: -1, meiling: 1, ravi: -1, benny: 1, desmond: -1, jason: 1 }[n] || 1, acts: [{ t: t0 + H.go, go: pts, v: H.v, up: 0.85 }] }); }), 0.7, T.village, 'ending A, going home');
""",'lineWays')
cut("    /* a look over a shoulder on the way home:","    function picEndA(T) {",
"""    /* a look over a shoulder on the way home: Auntie Lily for her boy, a second and a half; Jason, last, up at it once more (the head and what a neck gives, no more) */
    function overShoulder(P, t, t0, secs, sg, up = 1.5) { const k = smo(c01((t - t0) / 0.45)) * (1 - smo(c01((t - t0 - secs) / 0.6))); if (!P || !P.ready || !(k > 0.002)) return; const p = P.group.position, y = P.group.rotation.y + sg * 2.2; lookNow(P, [p.x + Math.sin(y) * 4, up, p.z + Math.cos(y) * 4], k, 0.95, 0); }
    function homeLooks(t, t0) { overShoulder(cast.lily, t, t0 + 4.3, 1.4, 1); overShoulder(cast.jason, t, t0 + 5.6, 1.1, 1, 3.4); }
""",'homeLooks')
open(P,'w',encoding='utf-8').write(s)
