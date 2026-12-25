# m1.py : THE FOUR ROOTS every film of the chapter shares (c_yfilm.js): a rest's own moment as the second take of a mix, a walk's; a path's corners; a turn's speed
P='/root/e5n/tree/masters/v28.0/parts/c_yfilm.js'; s=open(P,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""    function fmWalk(P, t, t0, pts, v, rest, ryEnd, o = {}) {
      if (!P || !P.ready) return false;
""","""    /* (v35.0) ROUND A CORNER: he faces where the path goes from 0.35 m behind him to 0.35 m ahead, and his way is the mean of it 0.25 m
       to either side, so a corner is walked round; the facing and the way were the leg's he was on, and both changed in one picture
       (up to 80 degrees, his feet with them). On a straight leg, and at both ends, it is the path itself */
    function fmPathHead(pts, s, d = 0.35) { const L = fmPathLen(pts), a = fmPathAt(pts, Math.max(0, s - d)), b = fmPathAt(pts, Math.min(L, s + d));
      return Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-4 ? Math.atan2(b[0] - a[0], b[1] - a[1]) : fmPathAt(pts, s)[2]; }
    function fmPathRound(pts, s, r0 = 0.25) { const L = fmPathLen(pts), r = Math.min(r0, s, L - s); if (!(r > 1e-3)) return fmPathAt(pts, s);
      let x = 0, z = 0, at = 0; const a = s - r, b = s + r;
      for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u0 = Math.max(a, at), u1 = Math.min(b, at + l);
        if (l > 1e-6 && u1 > u0) { const k = ((u0 + u1) / 2 - at) / l, w = (u1 - u0) / (b - a); x += w * lp(p[0], q[0], k); z += w * lp(p[1], q[1], k); } at += l; }
      return [x, z]; }
    /* (v35.0) A TAKE'S MOMENT AS THE SECOND OF A MIX: pose() holds a second take at its END when asked for a later moment, so a rest that
       goes round and round (Ton, Jun, Mr Koh) leapt there in one picture as each walk and each line began, and back as it ended, and a
       walk leapt to the end of its stride as it began to stop: asked for here where in its own round it is */
    const fmIn = (P, take, t, loop = true) => { const A = loop && P.acts && P.acts[take], d = A ? A.getClip().duration : 0; return d > 0 ? ((t % d) + d) % d : t; };
    /* (v35.0) HOW LONG A TURN TAKES: never less than `least`, and never faster at its middle than 190 degrees a second */
    const fmTurnSecs = (a, b, least) => Math.max(least, Math.abs(angTo(a, b)) * 1.5 / 3.32);
    function fmWalk(P, t, t0, pts, v, rest, ryEnd, o = {}) {
      if (!P || !P.ready) return false;
""")
rep("""      const restT = (q) => (rest[1] != null ? rest[1] : 0) + (rest[2] ? q * rest[2] : 0);
      if (tw <= 0) { const a = pts[0]; put(P, a[0], a[1], o.ry0 != null ? o.ry0 : fmPathAt(pts, 0)[2]); pose(P, rest[0], restT(t), !!rest[3]); return false; }
      if (tw >= T) { const b = pts[pts.length - 1]; const turnK = smo(c01((tw - T) / 0.6)), h = fmPathAt(pts, L)[2];
        put(P, b[0], b[1], ryEnd != null ? h + angTo(h, ryEnd) * turnK : h); pose(P, rest[0], restT(t), !!rest[3]); return false; }
""","""      /* (v35.0: `rest` is restOf5's own three: the take, its moment NOW, and whether it goes round. Read as a rate, its third laid the
         clock on it a second time and its round was lost: every one of them stood out his rest before and after a walk on its last picture, frozen) */
      const loop = !!rest[2], restT = fmIn(P, rest[0], rest[1] != null ? rest[1] : 0, loop);
      if (tw <= 0) { const a = pts[0]; put(P, a[0], a[1], o.ry0 != null ? o.ry0 : fmPathHead(pts, 0)); pose(P, rest[0], restT, loop); return false; }
      if (tw >= T) { const b = pts[pts.length - 1], h = fmPathHead(pts, L), turnK = ryEnd != null ? smo(c01((tw - T) / fmTurnSecs(h, ryEnd, 0.6))) : 0;
        put(P, b[0], b[1], ryEnd != null ? h + angTo(h, ryEnd) * turnK : h); pose(P, rest[0], restT, loop); return false; }
""")
rep("""      const sc = Math.max(0, Math.min(L, s)), at = fmPathAt(pts, sc), r0 = o.ry0 != null ? o.ry0 : at[2];
      put(P, at[0], at[1], r0 + angTo(r0, at[2]) * smo(c01(tw / 0.35)));
""","""      const sc = Math.max(0, Math.min(L, s)), at = fmPathRound(pts, sc), hd = fmPathHead(pts, sc), r0 = o.ry0 != null ? o.ry0 : hd;
      put(P, at[0], at[1], r0 + angTo(r0, hd) * smo(c01(tw / (o.ry0 != null ? fmTurnSecs(o.ry0, fmPathHead(pts, 0), 0.35) : 0.35))));
""")
rep("""      if (outOf <= 0) pose(P, 'Walking', sc / pace, true, rest[0], 1 - into, restT(t));
      else pose(P, rest[0], restT(t), !!rest[3], 'Walking', 1 - outOf, sc / pace);
      return true;
""","""      if (outOf <= 0) pose(P, 'Walking', sc / pace, true, rest[0], 1 - into, restT);
      else pose(P, rest[0], restT, loop, 'Walking', 1 - outOf, fmIn(P, 'Walking', sc / pace));
      return true;
""")
rep("""      pose(P, A.tk, tt(A), true, r[0], 1 - W, r[1]);
    }
    /* A LOOK THAT MOVES""","""      pose(P, A.tk, tt(A), true, r[0], 1 - W, fmIn(P, r[0], r[1], r[2]));
    }
    /* A LOOK THAT MOVES""")
rep("""      pose(P, tk, tt, true, r[0], Math.max(1 - into, outOf), r[1]);
    }
""","""      pose(P, tk, tt, true, r[0], Math.max(1 - into, outOf), fmIn(P, r[0], r[1], r[2]));
    }
""")
open(P,'w',encoding='utf-8').write(s); print('m1 laid')
