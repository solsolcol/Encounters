    /* ================================================================ HOW EACH OF THE NINE GOES, IN THE FILMS (masters/v32.0/parts/c_ygait.js; 28 Dec 2026, Chad's R291: "You can vary between wide shots ... zoomed out shots": seen from outside they went home like a school class, all eight on one walk of Meshy's at one beat, Auntie Rose and Mala in one step for six seconds of
       fifteen, Jason and Uncle Benny for ten and a half of ten and eight tenths). R270 to R273: how a person walks is somebody's own, recorded, never a take bent by code. So each has a walk of their own (`Walk_Own`) and, for the fright, a hurry of their own (`Hurry_Own`): nine recorded people's of the CMU library, laid on these nine bodies by tools/manwalk.mjs
       (masters/v32.0/people/moves.sh says whose is whose), four strides and three that are not quite alike. Ryan alone sprints, on the run that came with his rig. Play keeps the walk and the run it always had (c_play.js GAIT54).
       READ ON EACH BODY (28 Dec 2026): `stride`, the ground one stride covers, by the foot that bears as the other passes it; `secs` and `n`, how long the take is and how many strides it holds; `at`, the second of it at which the left foot passes the right, going forward: where a stride is counted from, here, in every take alike, so two of them crossed go on the same foot */
    const GOES54 = (() => {
      const G = (take, stride, secs, n, at = 0) => ({ take, stride, secs, n, at, cyc: secs / n, pace: stride * n / secs }), W = (stride, secs) => G('Walk_Own', stride, secs, 4), H = (stride, secs) => G('Hurry_Own', stride, secs, 3), R = (stride, secs) => G('Run_Own', stride, secs, 2);
      return { ryan: { w: W(1.265, 4.3243), h: G('Running', 3.175, 0.6333, 1, 0.605) }, jason: { w: W(1.309, 4.2553), h: H(2.011, 2.2222), r: R(2.383, 1.3559) }, lily: { w: W(1.135, 3.6697), h: H(1.076, 2.0690), r: R(1.366, 1.2500) }, desmond: { w: W(1.294, 3.9024), h: H(1.892, 2.2642) }, benny: { w: W(1.161, 3.9604), h: H(1.060, 2.2222), r: R(1.528, 1.4035) },
               rose: { w: W(1.125, 3.6036), h: H(1.309, 2.3529), r: R(1.462, 1.3115) }, meiling: { w: W(1.321, 3.9409), h: H(1.65, 2.1818), r: R(1.909, 1.3559) }, ravi: { w: W(1.291, 4.1667), h: H(1.884, 2.1818) }, mala: { w: W(1.207, 3.9024), h: H(1.087, 2.1429), r: R(1.236, 1.2121) } }; })();
    /* (a body whose own walk has not come with its file: the walk and the run that came with its rig, as before 28 Dec 2026) */
    const goesOf = (n, P) => { const G = GOES54[n]; if (!G || !P || !P.acts) return null; if (P.acts.Walk_Own && P.acts[G.h.take]) return G; const O = GAIT54[n]; if (!O || !P.acts.Walking || !P.acts.Running) return null;
      return G.old || (G.old = { w: { take: 'Walking', stride: O.w.pace * O.w.cyc, secs: O.w.cyc, n: 1, at: 0.012, cyc: O.w.cyc, pace: O.w.pace }, h: { take: 'Running', stride: O.r.pace * O.r.cyc, secs: O.r.cyc, n: 1, at: 0.605, cyc: O.r.cyc, pace: O.r.pace } }); };
    /* (WHO FLEES RUNS: 28 Dec 2026, five strangers of ending D: "nobody runs; they stroll at the camera like a tour group". The hurries above are people late for a bus, two metres a second and less, their arms hanging. `r`: a recorded person's own run, elbows bent, knees up, both feet off the ground between steps: Run_Own, on six of them; Desmond's and Ravi's hurries are runs already, and Ryan sprints) */
    const runsOf = (n, P) => { const G = goesOf(n, P), r = GOES54[n] && GOES54[n].r; if (!G || !r || G !== GOES54[n] || !P.acts[r.take]) return G; return G.run || (G.run = { w: G.w, h: r }); };
    /* [how much of the hurry is in the legs at v metres a second, the ground a stride of them covers]: the walk alone up to a sixth over its own beat (people late for a bus step quicker before they step longer), then as much of the hurry as a faster pace needs */
    function legsAt(G, v) {
      const sw = G.w.stride, sr = G.h.stride, cw = 1.16 / G.w.cyc, cr = 1.06 / G.h.cyc, f = (b) => ((1 - b) * sw + b * sr) * ((1 - b) * cw + b * cr);
      if (v <= f(0)) return [0, sw]; if (v >= f(1)) return [1, sr];
      let a = 0, c = 1; for (let i = 0; i < 16; i++) { const m = (a + c) / 2; if (f(m) < v) a = m; else c = m; }
      return [a, (1 - a) * sw + a * sr];
    }
    /* THE LEGS LAID: `ph` strides gone, `mv` how much of the walk is on them, `b` how much of that is the hurry; what is left is their rest, at `restT` of it */
    const strideAt = (q, ph) => (q.at + (((ph % q.n) + q.n) % q.n) * q.cyc) % q.secs;
    function legsF(P, G, ph, mv, b, restT, leg = 0) {
      const two = onTwo(P); if (mv < 0.002 && two) { restF(P, restT, leg); return; }
      const rk = two ? (leg > 0.5 ? 'Stand_R' : 'Stand_L') : (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk], still = mv < 0.998 && !!R; if (mv < 0.002 && R) { pose(P, rk, restT, true); return; }
      const run = b * mv > 0.001; pose(P, G.w.take, strideAt(G.w, ph), true, run ? G.h.take : null, b * mv, strideAt(G.h, ph), still ? rk : null, 1 - mv, still ? restT % R.getClip().duration : 0);
    }
    /* WHOSE MOMENT OF THE SAME REST: four of them rest on one take and three on another, and stood in it four tenths of a second apart: two aunties breathing as one. Each is somewhere else in it, by more than a breath */
    const RESTAT54 = { ryan: 0, jason: 3.4, lily: 0, rose: 3.9, ravi: 6.6, mala: 1.9, desmond: 0, benny: 2.9, meiling: 5.3 };
    const restSec = (P, t) => t + ((P && RESTAT54[P.name54]) || 0);
    /* HANDS THAT ARE SEEN, AND THE WEIGHT FROM ONE LEG TO THE OTHER (28 Dec 2026, a stranger who saw the opening's pictures: "two men with hands on hips have stumps, no hands. The worst fault"; "people stand like shop dummies"). Measured: Meshy's Hands_Pockets, the rest of Desmond, Uncle Benny and Mei Ling, has 77 to 99 parts in a hundred of each hand 10 to 15 cm inside
       the body: set for his eyes, from in front; from any other side the arm runs into the shirt and ends. Mala's hands were a third and a half in her dress. These five stand on their own two stands now (tools/manwalk.mjs, a stand on the body's own posture with the small life of its old rest: Stand_L on the left leg, Stand_R on the right), both arms hanging, both hands in sight; and about
       every eleven seconds one of them, never two in one moment, puts their weight on the other leg: [the first time, how long between]. Nobody shifts who is about to go or has just come (`busy`) */
    const TWOLEGS = { desmond: [4.1, 11.3], meiling: [7.6, 12.1], ravi: [9.7, 10.7], mala: [1.9, 13.3], benny: [5.9, 12.7] }, SHIFT = 1.2, STANDS = new Map();
    const onTwo = (P) => !!(P && TWOLEGS[P.name54] && P.acts && P.acts.Stand_L && P.acts.Stand_R);
    function legTimes(n, t0, t1, busy) { const W = TWOLEGS[n], L = []; if (!W) return L; for (let t = W[0]; t < t1; t += W[1]) if (t > t0 + 0.4 && !(busy && busy(t - 0.4, t + SHIFT + 0.4))) L.push(t); return L; }
    function legK(L, t) { let k = 0, on = 0; for (const c of L) { if (t <= c) break; const e = smo(c01((t - c) / SHIFT)); k = on ? 1 - e : e; on = 1 - on; } return k; }
    const legAt = (n, t) => { if (!TWOLEGS[n]) return 0; if (!STANDS.has(n)) STANDS.set(n, legTimes(n, 0, 200)); return legK(STANDS.get(n), t); };
    /* at rest at `restT` of it, `leg` how far over the weight is (0 the left, 1 the right); and as much of a third take as is asked (a talk) */
    function restF(P, restT, leg, tk = null, k = 0, t2 = 0) { const D = P.acts.Stand_R.getClip().duration; pose(P, 'Stand_L', restT, true, leg > 0.001 ? 'Stand_R' : null, leg * (1 - k), restT % D, tk, k, t2); }
    /* THE EIGHT WHO HAVE STOPPED BEHIND THE BOY (the turn, and the endings' first scene). Play's line (c_cast.js lineSpot: two by two, a metre and a half apart) is what walks behind him in play and is let be; seen from outside it was a file halted on parade. Here they have stopped as they came: nobody level with anybody, each a little turned to what has stopped them (road metres on
       from the line's own first place toward the boy, metres across, degrees off the road's own way) */
    const STOOD54 = { desmond: [0.15, -0.62, 7], jason: [-0.42, 0.55, -8], ravi: [-1.5, -0.86, 9], benny: [-1.85, 0.2, -4], mala: [-2.75, -0.4, 6], meiling: [-3.05, 0.8, -12], lily: [-4.15, 0.36, -5], rose: [-4.5, -0.62, 8] };
    function turnSpot(i) { const n = LINE.back.filter(m => m !== 'ryan')[i], [a, d, deg] = STOOD54[n], s = STATION.turn.line.s + a; return { s, d, ry: faceIn(s) + deg * Math.PI / 180 }; }
    function turnLineF(t) { LINE.back.filter(m => m !== 'ryan').forEach((n, i) => { const q = turnSpot(i), [x, z] = roadPos(q.s, q.d); standF(cast[n], x, z, q.ry, t + i * 0.37); }); }
    /* THEY STOP INTO THE PICTURE (the turn's first second; it had them standing already, as if they had never walked): each comes the last step or two back up the path to where they will stand, one after another, and is still */
    let TSTOP = null;
    function turnStopF(t) {
      if (!TSTOP) { const L = LINE.back.filter(m => m !== 'ryan'), ON = { desmond: [0.95, -0.55], jason: [1.05, -0.1], ravi: [0.85, -0.35], benny: [0.7, 0.05], mala: [0.8, -0.15], meiling: [0.9, 0.2], lily: [1.0, -0.4], rose: [0.75, 0.3] };
        TSTOP = {}; L.forEach((n, i) => { const q = turnSpot(i), [m, at] = ON[n]; TSTOP[n] = journey(n, { at: roadPos(q.s - m, q.d * 0.9), ry: faceIn(q.s - m), from: at - 0.75, to: 3, off: i * 0.37, beat: 0.5 * (i % 2), side: i % 2 ? 1 : -1, acts: [{ t: at - 0.7, go: [roadPos(q.s, q.d)], v: 1.1, up: 0.3, down: 0.75, then: q.ry }] }); }); }
      LINE.back.forEach((n) => { if (TSTOP[n]) journeyF(cast[n], TSTOP[n], t); }); }

