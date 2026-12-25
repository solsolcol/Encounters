import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move'); from lib import rep
# ---- 1. a way gone on foot, worked out once: before "THE EIGHT COME TO THE RING"'s helpers are used, after goneBy (c_yfilm.js)
rep('c_yfilm.js', """    /* (R85, 16 Dec 2026, Chad: "There's also one where the player tells everyone just walk back, and the devotees suddenly all
       disappear abruptly in one shot".""",
"""    /* ================================================================ A WAY GONE ON FOOT, WORKED OUT ONCE (v35.0, the motion check: of the 756 known faults of this chapter's films the most were made where somebody sets off,
       comes round or stops: a turn of half a circle in four tenths of a second (449 to 672 degrees a second), a walk eased over a fixed time whatever its length, the standing take's clock jumping as
       the walk begins and ends). journey(n, o) walks one of the nine through what `acts` asks, sixty steps a second, once, and keeps it; journeyF poses them at the film's moment t from what was kept,
       so it is a pure function of the clock as everything of a film is (v6.4): a seek, a skip and a slow phone land on one picture.
         o: { at: [x, z], ry, from, to, off (the standing take's own clock ahead of the film's), acts: [{ t, go: [points on from there], v, up, down, then }, { t, stop: seconds }, { t, face: a turn, or [x, z] }] }
       A BODY COMES ROUND BEFORE IT GOES (whoever has more than 50 degrees to turn turns first, and is still finishing it on the first step), at 165 degrees a second at the most, gathering and spending the
       turn; the legs step while it does. IT GOES by the way's own length at v, picking up over `up` and slowing over `down` (goneBy), through rounded corners (bRound). THE LEGS go as fast as the ground
       asks: the walk alone up to a tenth over its own beat, the run let into it by as much as a faster pace needs (legsAt), shorter steps for a slower one, so a foot that is down stays down. The
       standing take under it all keeps one clock from the first frame to the last */
    const JH = 60, JD = Math.PI / 180, JC = 7;
    /* [the run's share in the legs at v metres a second, the ground one cycle of them covers] */
    function legsAt(G, v) {
      const sw = G.w.pace * G.w.cyc, sr = G.r.pace * G.r.cyc, cw = 1.1 / G.w.cyc, cr = 1 / G.r.cyc, f = (b) => ((1 - b) * sw + b * sr) * ((1 - b) * cw + b * cr);
      if (v <= f(0)) return [0, sw]; if (v >= f(1)) return [1, sr];
      let a = 0, c = 1; for (let i = 0; i < 16; i++) { const m = (a + c) / 2; if (f(m) < v) a = m; else c = m; }
      return [a, (1 - a) * sw + a * sr];
    }
    function journey(n, o) {
      const G = GAIT54[n], N = Math.max(2, Math.ceil((o.to - o.from) * JH) + 1), A = new Float32Array(N * JC), acts = o.acts.slice().sort((p, q) => p.t - q.t), own = G.w.pace;
      let x = o.at[0], z = o.at[1], ry = o.ry, w = 0, ph = o.beat || 0, mv = 0, mw = 0, v = 0, s = 0, way = null, stop = null, face = null, k = 0, arrive = null, still = null;
      const near = (a, b, most) => a + Math.max(-most, Math.min(most, b - a));
      for (let i = 0; i < N; i++) { const t = o.from + i / JH;
        while (k < acts.length && t >= acts[k].t - 1e-6) { const a = acts[k++];
          if (a.go) { const path = bRound([[x, z]].concat(a.go)); way = { path, L: path.L[path.L.length - 1], v: a.v, up: a.up || 0.7, down: a.down || 0.9, then: a.then, t0: null }; way.v = Math.min(way.v, 1.98 * way.L / (way.up + way.down));   // (a short way is gone slowly: it has no room to get up to its pace)
            stop = null; face = null; s = 0; }
          if (a.stop != null) stop = { t: t - 1 / JH, v, s, D: a.stop };                 // (from the moment before: they are already slowing at this one)
          if (a.face != null) face = a.face; }
        let to = null; const s0 = s;
        if (way) { const h0 = bHead(way, 0.1);
          if (way.t0 == null) { to = h0; if (Math.abs(angTo(ry, h0)) < 50 * JD) way.t0 = t; }
          if (way.t0 != null) { const u = stop ? Math.min(stop.D, t - stop.t) : 0;
            s = stop ? Math.min(way.L, stop.s + stop.v * u - stop.v * u * u / (2 * stop.D)) : goneBy(t - way.t0, way.v, way.up, way.L, way.down);
            [x, z] = bPt(way, s); if (!(stop && t > stop.t + stop.D * 0.6)) to = bHead(way, s);
            if (!stop && s > way.L - 0.12) { if (way.then != null) { face = way.then; to = null; } if (arrive == null && s > way.L - 0.01) arrive = t; } } }
        v = i ? (s - s0) * JH : 0; if (v < 0) v = 0;                 // (a new way begins at nought)
        if (to == null && face != null) to = Array.isArray(face) ? Math.atan2(face[0] - x, face[1] - z) : face;
        const most = (v > 2 ? 200 : 165) * JD, want = to == null ? 0 : Math.max(-most, Math.min(most, angTo(ry, to) / 0.2)); w = near(w, want, (v > 2 ? 15 : 12) / JH); ry += w / JH;
        const round = v > 0.25 ? 0 : Math.min(1, Math.abs(w) / (95 * JD)), short = Math.max(0.55, Math.min(1, v / (0.88 * own))), [b, ground] = legsAt(G, v);
        { const m = (v > 0.25 ? short : Math.max(0.5 * round, v / 0.25 * 0.55)) - mv; mw = near(mw, Math.max(-3.4, Math.min(3.4, m / 0.1)), 40 / JH); mv = Math.max(0, Math.min(1, mv + mw / JH)); }        // (the share itself gathers and spends its pace: a corner in it is a jolt of the head)
        ph += Math.max(v / (ground * short), round * 0.95 * (1 - Math.min(1, v / 0.25))) / JH;
        if (arrive != null && still == null && mv < 0.004) still = t;
        A.set([x, z, ry, ph, mv, b, v], i * JC); }
      return { n, from: o.from, off: o.off || 0, N, A, arrive, still };       // (arrive: at the way's end; still: come round there and standing)
    }
    /* where they are at the film's moment t: [x, z, ry, the cycle, how much of the legs, the run's share, metres a second] */
    function journeyAt(J, t) { const u = Math.max(0, Math.min(J.N - 1.001, (t - J.from) * JH)), i = Math.floor(u), f = u - i, A = J.A, R = []; for (let c = 0; c < JC; c++) R.push(A[i * JC + c] + (A[i * JC + JC + c] - A[i * JC + c]) * f); return R; }
    function journeyF(P, J, t) {
      if (!P || !J) return; const [x, z, ry, ph, mv, b] = journeyAt(J, t), G = gaitOf(J.n, P), rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts && P.acts[rk];
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true; if (!R) return;
      if (!G || mv < 0.002) { pose(P, rk, t + J.off, true); return; }
      const c = ph - Math.floor(ph), d = R.getClip().duration, run = b * mv > 0.001, still = mv < 0.998;
      pose(P, 'Walking', (G.w.str + c * G.w.cyc) % G.w.dur, true, run ? 'Running' : null, b * mv, (G.r.str + c * G.r.cyc) % G.r.dur, still ? rk : null, 1 - mv, (t + J.off) % d);
    }
    /* SEVERAL PEOPLE'S WAYS, NOBODY THROUGH ANYBODY: `L`, their journeys in the order they go: each held back by a tenth of a second at a time until that one keeps `least` metres (middle to
       middle) from everybody, walking or standing, until t1 */
    function waysApart(L, least, t1, who) {
      const out = {};
      for (const J0 of L) { let best = null;
        for (let k = 0; k <= 45; k++) { const J = Object.assign({}, J0, { from: J0.from + k / 10 }); let worst = 9;
          for (let t = J.from; t < t1; t += 0.05) { const a = journeyAt(J, t);
            for (const o of L) { if (o.n === J.n) continue; const g = out[o.n] ? journeyAt(out[o.n], t) : o.A; worst = Math.min(worst, Math.hypot(a[0] - g[0], a[1] - g[1])); } }   // (who has not gone yet stands where their way begins)
          if (!best || worst > best.worst + 1e-3) best = { J, worst }; if (worst >= least) break; }
        if (best.worst < least) console.warn('e5c4 ' + who + ': ' + J0.n + ' comes within ' + best.worst.toFixed(2) + ' m of another');
        out[J0.n] = best.J; }
      return out;
    }
    /* (R85, 16 Dec 2026, Chad: "There's also one where the player tells everyone just walk back, and the devotees suddenly all
       disappear abruptly in one shot".""")
# ---- 2. his front door: who stands where, and the ways in and out (c_ymorning.js)
rep('c_ymorning.js', """      door:   { lily: [HX - 3.97, -2.86, 0.05], ryan: [HX - 3.62, -3.06, -0.08], rose: [HX - 4.05, -3.5, 0.2], meiling: [HX - 3.6, -3.95, 0.1], benny: [HX - 3.4, -3.8, -0.2] },
""", """      /* (v35.0, the motion check: Uncle Benny and Mei Ling stood 0.25 m from each other for D's whole first shot, one body in the other, and Lily and Ryan 0.40: now nobody stands nearer than 0.49
         to anybody. Uncle Benny still at the frame, his face clear of it; Mei Ling seen between Lily and Ryan, not hidden behind him) */
      door:   { lily: [HX - 3.93, -2.9, 0.05], ryan: [HX - 3.62, -3.3, -0.08], rose: [HX - 4.07, -3.5, 0.2], meiling: [HX - 3.79, -4.06, 0.05], benny: [HX - 3.37, -3.78, -0.2] },
""")
rep('c_ymorning.js', """      /* (build 102's D, photographed on a phone: Mei Ling's way to her place ran 6 cm from Auntie Rose standing in hers, as it
         had since the straight lines: the two places swapped, so the last in stops short of the one before her) */
      inside: { lily: [HX - 3.55, -1.65, 0.6], ryan: [HX - 3.0, -1.95, 0.4], rose: [HX - 4.1, -0.9, 1.2], meiling: [HX - 4.05, -1.4, 0.9], benny: [HX - 2.6, -1.6, 0.2] },
      /* (and Uncle Benny's, from the doorway's middle to his place past Ryan, ran 12 cm from Ryan standing in his: round behind
         him now, along the wall, 0.33 m from his middle) */
      via:    { benny: [[HX - 3.3, -2.36], [HX - 2.62, -2.18]] },
""", """      /* (build 102's D, photographed on a phone: Mei Ling's way to her place ran 6 cm from Auntie Rose standing in hers, as it
         had since the straight lines: the two places swapped, so the last in stops short of the one before her) */
      /* (v35.0: Uncle Benny, the last one in, stops just inside the door behind them all. Past Ryan there is no room for a man: his way there went along the wall, his shoulder in it and 0.32 m from
         Ryan's middle, to a place with his legs against the sofa) */
      inside: { lily: [HX - 3.5, -1.65, 0.6], ryan: [HX - 3.0, -1.95, 0.4], rose: [HX - 4.15, -0.9, 1.2], meiling: [HX - 4.04, -1.42, 0.9], benny: [HX - 3.8, -2.1, 0.25] },
      /* THE WAYS BETWEEN (v35.0): in by `via`, out by `out0`, the middle of the opening (DOORIN) and `out1`; each through the middle of the opening, clear of its jambs and of the open door's leaf (it stands into the room along x HX-4.2 to z -1.7), round whoever
         already stands in their place; the last point of each is the place itself */
      via:    { lily: [[HX - 3.8, -2.7], [HX - 3.74, -2.2]], ryan: [[HX - 3.73, -3.0], [HX - 3.8, -2.66], [HX - 3.78, -2.34], [HX - 3.46, -2.16]], rose: [[HX - 3.86, -2.88], [HX - 3.84, -2.38], [HX - 3.95, -1.72]],
                meiling: [[HX - 3.9, -3.5], [HX - 3.8, -2.78], [HX - 3.84, -2.25], [HX - 3.96, -1.8]], benny: [[HX - 3.62, -3.12], [HX - 3.8, -2.72]] },
      /* (where they stand as the lens comes back to the door, long after: room round each to turn and go) */
      leave:  { lily: [HX - 3.72, -1.78, 0.6], ryan: [HX - 3.0, -1.95, 0.4], rose: [HX - 4.1, -1.0, 1.2] },
      out0:   { lily: [], ryan: [[HX - 3.46, -2.14]], rose: [[HX - 3.86, -1.62]] }, out1: { lily: [[HX - 3.8, -2.8], [HX - 3.55, -3.25]], ryan: [[HX - 3.8, -2.84], [HX - 3.6, -3.28]], rose: [[HX - 3.8, -2.88]] },
""")

P0="""       opening's front, inside its jambs (x HX-3.9..-3.7, z -2.95), through its middle (HX-3.8, -2.25), then to his place;
       one after another, the nearest the door first, 0.8 s apart, at a walk (0.9 m/s on average); and out the same way) */
"""
src=open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/tree/parts/c_ymorning.js',encoding='utf-8').read()
a=src.index("    const DOORIN = "); b=src.index("    function morningFrame(k, T, t) {")
rep('c_ymorning.js', P0+src[a:b], """       opening's front, inside its jambs, through its middle, then to his place; one after another, the nearest the door first, at
       a walk; and out the same way) */
    /* (v35.0, the motion check, 176 faults of the four mornings: each of them turned round half a circle in 0.4 to 0.6 s (up to 706 degrees a second), jumped by up to 15 cm where the standing take's
       clock was changed as the walk began and as it ended, and went by each other at 0.32 to 0.38 m. The ways are journeys now (c_yfilm.js): the body comes round before it goes, the legs go as the
       ground asks, and each sets off when the one before has made room (0.45 m at the least, middle to middle, whoever stands or walks). As they leave, the lens finds them standing, and one after another they turn and go) */
    const DOORIN = [HX - 3.8, -2.25], DOOR_V = 0.95, DOOR_ROOM = 0.45, DOOR_FIRST = ['lily', 'ryan', 'rose', 'meiling', 'benny'], MWAYS = new WeakMap();
    function morningWays(k, T) {
      if (MWAYS.has(T)) return MWAYS.get(T);
      const atDoor = END_AT_DOOR[k], names = DOOR_FIRST.filter(n => atDoor.includes(n)), comeIn = T[{ A: 'zv54A7', B: 'zv54B6', C: 'zv54C6', D: 'zv54D5' }[k]], later = T.later != null ? T.later : T.black;
      /* "Come in" (the line that says it, or two seconds before the altar): the door group walks a step inside */
      const tIn = comeIn != null ? comeIn + 1.2 : T.altar - 3;
      const go = (n, j, a, way, b, turn, t0) => journey(n, { at: [a[0], a[1]], ry: a[2], from: t0, to: t0 + 11, off: atDoor.indexOf(n) * 0.4, beat: 0.15 + 0.5 * (j % 2),
        acts: [{ t: t0, go: way.concat([[b[0], b[1]]]), v: Math.min(DOOR_V, 0.92 * GAIT54[n].w.pace), up: 0.6, down: 0.8, then: turn }] });
      const W = { in: waysApart(names.map((n, j) => go(n, j, MORNAT.door[n], MORNAT.via[n], MORNAT.inside[n], MORNAT.inside[n][2], tIn)), DOOR_ROOM, tIn + 14, 'ending ' + k + ', coming in'),
        out: k === 'D' ? null : waysApart(names.map((n, j) => go(n, j, MORNAT.leave[n], MORNAT.out0[n].concat([DOORIN], MORNAT.out1[n]), MORNAT.out[n], Math.PI / 2, later + 0.25 + 0.7 * j)), DOOR_ROOM, later + 12, 'ending ' + k + ', going') };
      MWAYS.set(T, W); return W;
    }
""")
rep('c_ymorning.js', """      /* "Come in" (the line that says it, or two seconds before the altar): the door group walks a step inside */
      const comeIn = T[{ A: 'zv54A7', B: 'zv54B6', C: 'zv54C6', D: 'zv54D5' }[k]];
      const tIn = comeIn != null ? comeIn + 1.2 : T.altar - 3;
      const order = doorOrder(atDoor);
      atDoor.forEach((n, i) => { const P = cast[n]; if (!P) return; const j = order.indexOf(n);
""", """      const W = morningWays(k, T);
      atDoor.forEach((n, i) => { const P = cast[n]; if (!P) return;
""")
rep('c_ymorning.js', """        if (t >= later && k !== 'D') { /* (later: they go out of the door, the first in the first out) */ const a = MORNAT.inside[n], po = pathOut(n), t0 = later + 0.6 + DOOR_GAP * j;
          if (t < t0) standF(P, a[0], a[1], a[2], t + i * 0.4); else walkPathF(P, po, t0, t0 + Math.max(1.6, pathLen(po) / DOOR_V), t, Math.PI / 2, a[2]); return; }
        const a = MORNAT.door[n], b = MORNAT.inside[n], pi = pathIn(n), t0 = tIn + DOOR_GAP * j;
        if (t < t0) standF(P, a[0], a[1], a[2], t + i * 0.4);
        else walkPathF(P, pi, t0, t0 + Math.max(1.6, pathLen(pi) / DOOR_V), t, b[2], a[2]); });
""", """        /* (later: they go out of the door, the first in the first out) */
        journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); });
""")
rep('c_yfilm.js', """      for (const K of morningKeys(k, T)) keys.push(K);
""", """      for (const K of morningKeys(k, T)) keys.push(K);
      morningWays(k, T);                 // (their ways worked out as the film is made, never on one of its frames)
""")
