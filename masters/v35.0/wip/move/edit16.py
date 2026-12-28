"""edit16.py: hands that are seen: two stands of their own for five of them, the weight from one leg to the other; who looks at whom while others speak; the look back in B; the stool"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
G=E('c_ygait.js')
G.rep("    function legsF(P, G, ph, mv, b, restT) {\n      const rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk], still = mv < 0.998 && !!R; if (mv < 0.002 && R) { pose(P, rk, restT, true); return; }",
"""    function legsF(P, G, ph, mv, b, restT, leg = 0) {
      const two = onTwo(P); if (mv < 0.002 && two) { restF(P, restT, leg); return; }
      const rk = two ? (leg > 0.5 ? 'Stand_R' : 'Stand_L') : (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk], still = mv < 0.998 && !!R; if (mv < 0.002 && R) { pose(P, rk, restT, true); return; }""",'legsF')
G.rep("    /* THE EIGHT WHO HAVE STOPPED BEHIND THE BOY","""    /* HANDS THAT ARE SEEN, AND THE WEIGHT FROM ONE LEG TO THE OTHER (28 Dec 2026, a stranger who saw the opening's pictures: "two men with hands on hips have stumps, no hands. The worst fault"; "people stand like shop dummies"). Measured: Meshy's Hands_Pockets, the rest of Desmond, Uncle Benny and Mei Ling, has 77 to 99 parts in a hundred of each hand 10 to 15 cm inside
       the body: set for his eyes, from in front; from any other side the arm runs into the shirt and ends. Mala's hands were a third and a half in her dress. These five stand on their own two stands now (tools/manwalk.mjs, a stand on the body's own posture with the small life of its old rest: Stand_L on the left leg, Stand_R on the right), both arms hanging, both hands in sight; and about
       every eleven seconds one of them, never two in one moment, puts their weight on the other leg: [the first time, how long between]. Nobody shifts who is about to go or has just come (`busy`) */
    const TWOLEGS = { desmond: [4.1, 11.3], meiling: [7.6, 12.1], ravi: [9.7, 10.7], mala: [1.9, 13.3], benny: [5.9, 12.7] }, SHIFT = 1.2, STANDS = new Map();
    const onTwo = (P) => !!(P && TWOLEGS[P.name54] && P.acts && P.acts.Stand_L && P.acts.Stand_R);
    function legTimes(n, t0, t1, busy) { const W = TWOLEGS[n], L = []; if (!W) return L; for (let t = W[0]; t < t1; t += W[1]) if (t > t0 + 0.4 && !(busy && busy(t - 0.4, t + SHIFT + 0.4))) L.push(t); return L; }
    function legK(L, t) { let k = 0, on = 0; for (const c of L) { if (t <= c) break; const e = smo(c01((t - c) / SHIFT)); k = on ? 1 - e : e; on = 1 - on; } return k; }
    const legAt = (n, t) => { if (!TWOLEGS[n]) return 0; if (!STANDS.has(n)) STANDS.set(n, legTimes(n, 0, 200)); return legK(STANDS.get(n), t); };
    /* at rest at `restT` of it, `leg` how far over the weight is (0 the left, 1 the right); and as much of a third take as is asked (a talk) */
    function restF(P, restT, leg, tk = null, k = 0, t2 = 0) { const D = P.acts.Stand_R.getClip().duration; pose(P, 'Stand_L', restT, true, leg > 0.001 ? 'Stand_R' : null, leg * (1 - k), restT % D, tk, k, t2); }
    /* THE EIGHT WHO HAVE STOPPED BEHIND THE BOY""",'stands')
G.done()
Y=E('c_yfilm.js')
Y.rep("      if (P.acts && P.acts[T]) pose(P, T, tk ? t : restSec(P, t), true);","      if (!tk && onTwo(P)) restF(P, restSec(P, t), legAt(P.name54, t)); else if (P.acts && P.acts[T]) pose(P, T, tk ? t : restSec(P, t), true);",'standF')
Y.rep("      const rest = (P.rest && P.rest.take) || 'Idle_3'; if (!P.acts[rest]) return;\n      const d2 = P.acts[tk.take].getClip().duration;","      const rest = (P.rest && P.rest.take) || 'Idle_3', d2 = P.acts[tk.take].getClip().duration; if (onTwo(P)) { restF(P, restSec(P, t), legAt(P.name54, t), tk.take, tk.k, tk.t2 % d2); return; } if (!P.acts[rest]) return;",'standTalkF')
Y.rep("      legsF(P, G, ph, mv, b, restSec(P, t + J.off));","      legsF(P, G, ph, mv, b, restSec(P, t + J.off), J.legs.length ? legK(J.legs, t) : 0);",'journeyF')
Y.rep("      if (!G) { pose(P, rk, restSec(P, t + J.off), true); return; }","      if (!G) { pose(P, rk, restSec(P, t + J.off), true); return; }",'same')
Y.rep("off: o.off || 0, N, A, arrive, still };","off: o.off || 0, N, A, arrive, still, legs: round2 ? legTimes(n, o.from, o.to, (a, c) => { for (let i = Math.max(0, Math.floor((a - o.from) * JH)); i < Math.min(N, (c - o.from) * JH); i++) if (A[i * JC + 4] > 0.001) return true; return false; }) : [] };",'journey legs')
# who looks at whom while somebody else speaks
Y.rep("      /* (he stands at their table: the joke is told to him as well,","""      /* WHO ONLY STANDS LISTENS (the same stranger: "nobody touches him or plainly looks at him"): the four who have few lines look to whoever speaks, each in their own time, and then at one another again: [who, from, to, whom] */
      const S9 = (k, a) => (T[k] == null ? 1e9 : T[k] + a);
      for (const [n, a, b, to] of [
        ['mala', S9('bn54o1', 2.3), S9('rs54o1', 0.4), 'benny'], ['mala', S9('rs54o1', 1.0), S9('rs54o1', 3.7), 'rose'], ['mala', S9('ry54o1', 0.8), S9('ly54o2', 1.9), 'ryan'], ['mala', S9('zv54o2', -0.9), S9('js54o1', 1.6), 'ryan'], ['mala', S9('js54o1', 2.2), S9('ml54o1', 0.2), 'jason'], ['mala', S9('ds54o1', 0.9), S9('js54o3', 0.4), 'desmond'], ['mala', S9('ly54o3', 1.3), S9('ly54o3', 5.2), 'lily'],
        ['ravi', S9('bn54o1', 1.5), S9('bn54o1', 4.6), 'benny'], ['ravi', S9('ly54o1', 1.6), S9('ly54o1', 4.4), 'lily'], ['ravi', S9('zv54o2', -0.5), S9('js54o1', 2.0), 'ryan'], ['ravi', S9('ds54o1', 1.5), S9('ds54o1', 4.2), 'desmond'], ['ravi', S9('js54o3', 1.0), S9('js54o3', 3.5), 'jason'], ['ravi', S9('ly54o3', 2.0), S9('ly54o3', 6.2), 'lily'],
        ['meiling', S9('bn54o1', 3.2), S9('rs54o1', 2.0), 'rose'], ['meiling', S9('ly54o1', 0.8), S9('ly54o1', 4.0), 'lily'], ['meiling', S9('ly54o2', 0.9), S9('js54o1', -0.2), 'ryan'], ['meiling', S9('ds54o1', 0.8), S9('js54o3', 0.3), 'desmond'], ['meiling', S9('ly54o3', 1.0), S9('ly54o3', 4.8), 'lily'],
        ['desmond', S9('bn54o1', 1.9), S9('bn54o1', 4.5), 'benny'], ['desmond', S9('ly54o1', 1.2), S9('ly54o1', 4.4), 'lily'], ['desmond', S9('ly54o2', 2.6), S9('zv54o2', 1.4), 'me'], ['desmond', S9('js54o1', 0.5), S9('js54o1', 3.2), 'jason'] ]) if (a < 1e8) I[n].push({ a, b, to });
      /* (he stands at their table: the joke is told to him as well,""",'listen')
Y.s=Y.s.replace("ravi: { x: -0.95, z: 102.2, ry: 222 }, mala: { x: -1.5, z: 102.4, ry: 138 }","ravi: { x: -0.95, z: 102.2, ry: 196 }, mala: { x: -1.5, z: 102.4, ry: 138 }")
Y.done()
H=E('c_yhome.js')
H.cut("      if (k === 'B') ['jason', 'rose', 'meiling', 'benny'].forEach((n, i) => lookIn(","      looksLay();\n    }\n    /* BACK UNDER","""      if (k === 'B') [['jason', 0.3, 1], ['rose', 0.95, -1], ['meiling', 1.55, -1], ['benny', 2.15, 1]].forEach(([n, a, sg]) => overShoulder(cast[n], t, T.walk + a, 0.75, sg, 2.7));      // (over a shoulder, the head and what a neck gives: what they look at is behind them)
""",'B look round') if H.s.count("      looksLay();\n    }\n    /* BACK UNDER")==1 else print('homeF tail?')
H.done()
M=E('c_ymorning.js')
M.rep("      M0.stool.visible = onBalc; if (onBalc) {","      M0.stool.visible = t >= T.balcony; if (M0.stool.visible) {      // (it stays where he sat when they have gone: DIR's last picture of A)\n       ",'stool')
M.done(); print('ok')
