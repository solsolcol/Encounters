"""edit1.py: the movement's edits in c_yfilm.js (e5c4), each on its own exact words; every one must be found once"""
import sys
P='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2/masters/v32.0/parts/c_yfilm.js'
s=open(P,encoding='utf-8').read(); n0=len(s)
def cut(a,b,new,what):
    global s
    i=s.index(a); assert s.count(a)==1,(what,s.count(a)); j=s.index(b,i); s=s[:i]+new+s[j:]
def rep(a,b,what,k=1):
    global s
    assert s.count(a)==k,(what,s.count(a)); s=s.replace(a,b)
# whose moment of the same rest
rep("      if (P.acts && P.acts[T]) pose(P, T, t, true);\n    }","      if (P.acts && P.acts[T]) pose(P, T, tk ? t : restSec(P, t), true);      // (restSec, c_ygait.js: each somewhere else in the take they share)\n    }",'standF')
rep("      pose(P, rest, t, true, tk.take, tk.k, tk.t2 % d2);","      pose(P, rest, restSec(P, t), true, tk.take, tk.k, tk.t2 % d2);",'standTalkF')
# Ryan at his side, in A's hold
cut("      const tk = P.takes54 && P.takes54.walk, rest = (P.takes54 && P.takes54.rest) || 'Idle_3', pace = (P.pace && tk && P.pace[tk]) || 1.2;","    }\n    /* (R81/R86, 16 Dec 2026) A PERSON'S GAIT",
"""      const G = goesOf('ryan', P); P.hidden = false; put(P, x, z, faceOut(s), 0); if (P.ready) P.group.visible = true;
      if (G) legsF(P, G, WLK.rDist / G.w.stride, WLK.rMove, 0, restSec(P, t)); else standF(P, x, z, faceOut(s), t);
""",'wkRyan')
# gaitF
cut("      const G = gaitOf(n, P); P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;\n      if (!G) { standF(P, x, z, ry, restT); return; }","    }\n    /* how far one goes by tau seconds",
"""      const G = goesOf(n, P); P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      if (!G) { standF(P, x, z, ry, restT); return; }
      const [b, ground] = legsAt(G, v); legsF(P, G, dist / ground + off, mv, b, restSec(P, restT));      // (28 Dec 2026: their own recorded walk and hurry, c_ygait.js)
""",'gaitF')
rep("gives, each from its left heel's strike (c_play.js GAIT54); its rest under it","gives, each from the moment its left foot passes the right (c_ygait.js GOES54); its rest under it",'gaitF words')
# legsAt has gone into c_ygait.js
cut("    /* [the run's share in the legs at v metres a second, the ground one cycle of them covers] */\n    function legsAt(G, v) {","    /* (a way asked for again in the very same words","",'legsAt')
# the way gone on foot
cut("    function walkedOut(n, o) {","    /* where they are at the film's moment t: [x, z, ry,",
"""    /* (28 Dec 2026, for a lens that stands anywhere: seen from outside whoever came round went round on two feet that stayed together, the knees bent under them, and glided 60 to 124 cm before the legs took hold; and stopped with a stride let go in the air. What changed: WHO COMES ROUND ON THE SPOT STANDS WHILE HE DOES IT, on his own rest, and the engine's
       feet (src/people/feet.mjs) take real steps under him, the outer foot first; a hundred and forty degrees a second, no more. THE WALK BEGINS AND ENDS WITH THE FEET SIDE BY SIDE: its first step is the foot he turned toward, its strides a little longer or shorter all the way (never by more than a fifth) so that the last of them ends as one foot comes up
       beside the other: so every way is walked through twice here, once to count its steps) */
    function walkedOut(n, o) {
      const G = GOES54[n], N = Math.max(2, Math.ceil((o.to - o.from) * JH) + 1), own = G.w.pace, near = (a, b, most) => a + Math.max(-most, Math.min(most, b - a)), CUT = []; let J = null;
      for (let round2 = 0; round2 < 2; round2++) {
      const A = new Float32Array(N * JC), acts = o.acts.slice().sort((p, q) => p.t - q.t); let seg = -1, was = 0; const SEG = [], begin = (p) => { end(p); seg++; SEG[seg] = [p, p]; was = p; }, end = (p) => { if (seg >= 0 && SEG[seg][2] == null) { SEG[seg][1] = p; SEG[seg][2] = 1; } };
      let x = o.at[0], z = o.at[1], ry = o.ry, w = 0, ph = Math.round((o.beat || 0) * 2) / 2, mv = 0, mw = 0, v = 0, s = 0, way = null, stop = null, face = null, k = 0, arrive = null, still = null;
      for (let i = 0; i < N; i++) { const t = o.from + i / JH;
        while (k < acts.length && t >= acts[k].t - 1e-6) { const a = acts[k++];
          if (a.go) { const path = bRound([[x, z]].concat(a.go)); way = { path, L: path.L[path.L.length - 1], v: a.v, up: a.up || 0.8, down: a.down || 0.9, then: a.then, t0: null, flee: a.flee ? 0.35 : 0, t1: t }; way.v = Math.min(way.v, 1.98 * way.L / (way.up + way.down));   // (a short way is gone slowly: it has no room to get up to its pace)
            stop = null; face = null; s = 0; arrive = null; still = null; }
          if (a.stop != null) { stop = { t: t - 1 / JH, v, s, D: a.stop }; begin(ph); }                 // (from the moment before: they are already slowing at this one)
          if (a.face != null) face = a.face; }
        let to = null; const s0 = s;
        if (way) { const h0 = bHead(way, 0.1);
          if (way.t0 == null) { to = h0; const e0 = angTo(ry, h0); if (way.side == null && Math.abs(e0) > 0.35) way.side = e0 > 0 ? 0 : 0.5;      // (the foot on the side they come round to goes first)
            if (Math.abs(e0) < (way.flee ? 125 : 50) * JD) { way.t0 = t; if (v < 0.05 && !way.flee) { if (way.side != null) ph = Math.floor(ph) + way.side; begin(ph); } } }
          if (way.t0 != null) { const u = stop ? Math.min(stop.D, t - stop.t) : 0;
            s = stop ? Math.min(way.L, stop.s + stop.v * u - stop.v * u * u / (2 * stop.D)) : goneBy(t - way.t0, way.v, way.up, way.L, way.down);
            [x, z] = bPt(way, s); if (!(stop && t > stop.t + stop.D * 0.6)) to = bHead(way, s);
            if (!stop && s > way.L - 0.12) { if (way.then != null) { face = way.then; to = null; } if (arrive == null && s > way.L - 0.004) { arrive = t; end(ph); } } } }
        v = i ? (s - s0) * JH : 0; if (v < 0) v = 0;                 // (a new way begins at nought)
        if (stop && t >= stop.t + stop.D && SEG[seg] && SEG[seg][2] == null) end(ph);
        if (to == null && face != null) to = Array.isArray(face) ? Math.atan2(face[0] - x, face[1] - z) : face;
        const fl = way && way.flee ? 1 - smo(c01((t - way.t1 - 0.85) / 0.35)) : 0, most = lp(o.quick || (v > 2 ? 200 : v > 0.3 ? 165 : 140), 440, fl) * JD; let e = to == null ? 0 : angTo(ry, to); if (o.side && Math.abs(e) > 2.4 && e * o.side < 0) e += o.side * 2 * Math.PI;
        w = near(w, Math.max(-most, Math.min(most, e / lp(v > 0.3 ? 0.2 : 0.26, 0.14, fl))), lp(v > 2 ? 16 : v > 0.3 ? 12 : 9, 50, fl && fl * smo(c01((t - way.t1 + 0.02) / 0.12))) / JH); ry += w / JH;
        const short = Math.max(0.55, Math.min(1, v / (0.88 * own))), [b0, g0] = legsAt(G, v), more = way ? Math.max(fl, way.flee * c01((v - 1) / 1.5)) : 0, b = lp(b0, Math.max(b0, Math.min(1, b0 + 0.5)), more), ground = lp(G.w.stride, G.h.stride, b), fit = CUT[seg] || 1;
        { const m = lp(v > 0.25 ? short : v / 0.25 * 0.55, 0.85, fl) - mv; mw = near(mw, Math.max(-3.4, Math.min(lp(3.4, 3, fl), m / 0.1)), lp(40, 26, fl) / JH); mv = Math.max(0, Math.min(1, mv + mw / JH)); }        // (the share itself gathers and spends its pace: a corner in it is a jolt of the head)
        ph += Math.max(v / (ground * short) * fit, 1.15 * fl / G.h.cyc * 0.7) / JH;
        if (arrive != null && still == null && mv < 0.004) still = t;
        A.set([x, z, ry, ph, mv, b, v, s], i * JC); }
      end(ph); J = { n, from: o.from, off: o.off || 0, N, A, arrive, still };       // (arrive: at the way's end; still: come round there and standing)
      if (!round2) SEG.forEach((q, i) => { const d = q[1] - q[0]; if (d < 0.2) { CUT[i] = 1; return; } const goal = Math.max(0.5, Math.round((q[0] + d) * 2) / 2 - q[0]); CUT[i] = Math.max(0.8, Math.min(1.25, goal / d)); });
      }
      return J;
    }
""",'walkedOut')
# journeyF
cut("      if (!P || !J) return; const [x, z, ry, ph, mv, b] = journeyAt(J, t), G = gaitOf(J.n, P)","    }\n    /* the road's own line from s0 to s1",
"""      if (!P || !J) return; const [x, z, ry, ph, mv, b] = journeyAt(J, t), G = goesOf(J.n, P), rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts && P.acts[rk];
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true; if (!R) return;
      if (!G) { pose(P, rk, restSec(P, t + J.off), true); return; }
      legsF(P, G, ph, mv, b, restSec(P, t + J.off));
""",'journeyF')
open(P,'w',encoding='utf-8').write(s); print('c_yfilm.js',n0,'->',len(s))
