    /* ================================================================ WHO STANDS WITH WHOM, AND WHO LOOKS AT WHOM, NOW THAT THE LENS STANDS ANYWHERE (masters/v32.0/parts/c_yhome.js; 28 Dec 2026, Chad's R291 and R295; the pictures: z_shots.js, their reasons: docs/V35.0-E5C4.md 7). Until today every
       picture of these films was his own eyes', and the nine stood for them as for a photograph: a row at one distance from one another, each square to him; whoever was not before him was hidden. A lens that goes round them sees a line-up. THEY ARE FRIENDS WHO HAVE JUST EATEN: twos and threes, an arm's length inside a pair,
       two metres from one to the next, half turned to each other, and they come round to him one after another when it falls on him. One set of marks a scene, for his eyes and every other lens: nobody jumps between two pictures. No line, second or sound moves; all of it is a pure function of the film's clock (v6.4) */
    /* A BODY THAT COMES ROUND (from, how long, to): farther than a neck and a chest go (RTURN), and so with a foot (the engine's feet step under a body that turns). His aunt, who has to turn from the old couple's joke to him, to "Brother", to Jason and back to him; the boy a little, out of manners; and (28 Dec 2026, MOVE: from behind them all nine backs stayed in one plane while
       nine heads went round) those who stand with their backs or sides to it at "Down the road only.": Desmond first, who does not like it, Uncle Benny, Mala; Desmond on to Jason to say so; and at "Brother is here what" the same three to him, chests and all */
    const RT_BASE = new WeakMap();
    function ringTurns(T) { if (!RT_BASE.has(T)) RT_BASE.set(T, {
      lily: [[T.ly54o1 - 2.1, 2.9, 135], [T.ry54o1 + 0.3, 1.9, 205], [T.ry54o1 + 1.3, 2.4, 292], [T.ly54o2 + 2.5, 2.5, 380], [T.js54o1 + 0.2, 2.9, 330], [T.js54o2 + 0.2, 2.8, 232], [T.js54o2 + 3.3, 2.4, 292], [T.js54o4 + 0.55, 1.7, 335], [T.zv54o3 + 1.6, 1.9, 250], [T.ds54o2 + 0.2, 2.0, 135]],
      ryan: [[T.ry54o1 - 0.75, 1.5, 222], [T.ry54o1 + 2.15, 2.0, 168]],
      desmond: [[T.js54o2 + 0.6, 1.9, 212], [T.ds54o1 - 0.6, 2.2, 302], [T.js54o4 + 0.2, 3.0, 184]] }); return RT_BASE.get(T); }
    function ringBase(n, t, T) { let ry = ringMark(n, t, T).ry; const L = T && ringTurns(T)[n]; if (L) for (const [a, d, to] of L) { if (t <= a) break; ry = lp(ry, rad54(to), rtEase(c01((t - a) / d))); } return ry; }
    const _hmV = new THREE.Vector3();
    /* where somebody's head is now; or a place as it is given */
    const headNow = (w) => { if (Array.isArray(w)) return w; const P = cast[w]; if (!P || !P.ready || !P.head || !P.group.visible) return null; P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_hmV); return [_hmV.x, _hmV.y, _hmV.z]; };
    /* A LOOK LAID ON SOMEBODY from one moment to another, eased in and out, the head alone within a neck's reach (lookNow: undone by the next pose) */
    /* (28 Dec 2026: two looks that follow one another overlap, and the later one was laid over the earlier: the face went from the wall to him in one picture. All of a person's looks of this moment are gathered, and laid once, between them: `looksLay`, at the end of a frame) */
    const LOOKING = new Map();
    function lookIn(n, to, t, t0, t1, reach = 0.8, inn = 0.9, out = 1.1) { const P = cast[n]; if (!P || !P.ready || t <= t0 || t >= t1 + out) return; const at = headNow(to), k = smo(c01((t - t0) / inn)) * (1 - smo(c01((t - t1) / out))); if (!at || !(k > 0.002)) return; const L = LOOKING.get(n) || LOOKING.set(n, []).get(n); L.push([at, k]); L.reach = Math.max(L.reach || 0, reach); }
    function looksLay() { for (const [n, L] of LOOKING) lookMix(cast[n], L, L.reach); LOOKING.clear(); }

    /* AT THE FENCE they look up at it, let down; at him when he speaks; Jason once more as he calls. THE BOY DOES NOT LOOK AT IT: he has half turned, and looks back down the road, the way they came (whoever sees the film without a word sees one who looks elsewhere, as at the supper; what he looks at is never shown) */
    const FHIM = () => P3(RS.stair - 1.4, -0.5, 1.6), FWALL = () => P3(RS.stair - HILLTOP.blk, XS.left - 7.4 - HILLTOP.run, HILLTOP.rise + 6), FROADB = () => P3(RS.stair - 70, 1.6, 1.4);
    function fenceLooks(t, T) {
      FENCE.order.forEach((n, i) => { const w = 0.07 * i;
        if (n === 'ryan') { lookIn(n, FROADB(), t, -2, T.zv54f4 + 3.6, 0.85); return; }
        if (n === 'jason') lookIn(n, 'meiling', t, T.rs54f1 - 0.6, T.rs54f1 + 1.6, 0.7);
        if (n !== 'benny' && n !== 'meiling') lookIn(n, FWALL(), t, n === 'jason' ? T.rs54f1 + 2.6 : -2, T.bn54f1 + 1.2 + w * 4);
        if (n === 'benny') { lookIn(n, FWALL(), t, -2, T.bn54f1 + 2.0); lookIn(n, 'rose', t, T.bn54f1 + 3.1, T.ml54f1 - 0.2, 0.7); }
        if (n === 'rose') lookIn(n, 'benny', t, T.bn54f1 + 2.4, T.ml54f1 - 0.1, 0.7);
        if (n === 'meiling') lookIn(n, FWALL(), t, -2, T.zv54f1 - 0.2);
        lookIn(n, FHIM(), t, T.zv54f1 + 0.15 + w, n === 'jason' ? T.js54f2 - 1.4 : T.zv54f2 + 6, 0.7);
        if (n === 'jason') { lookIn(n, FWALL(), t, T.js54f2 - 0.45, T.ly54f1 + 0.35); lookIn(n, FHIM(), t, T.zv54f2 + 1.0, T.js54f3 - 1.4, 0.7); lookIn(n, 'meiling', t, T.js54f3 - 0.3, T.ds54f1 + 0.6, 0.7); }
        if (n === 'meiling') lookIn(n, 'jason', t, T.js54f3 + 0.3, T.ds54f1 + 1.0, 0.7);
        if (n === 'desmond') lookIn(n, FHIM(), t, T.ds54f1 - 0.4, T.zv54f4 + 0.35, 0.7);
        if (n === 'jason') lookIn(n, FWALL(), t, T.zv54f4 + 3.4, T.zv54f4 + 5.2, 0.9, 0.7, 0.7); });      // (the last of them, once more)
      looksLay();
    }

    /* GOING HOME (A, B, C): he goes last, between them and it; the boy at his side; the others two by two ahead of him, no two pairs at one distance. His own way is picEnd's (the footway from s0, 1.4 m a second by walkProf), theirs keeps it, so nobody closes on anybody */
    /* (28 Dec 2026, MOVE: they stood in fours of two at the cut and set off with him, all in one moment. They are walking already as the picture finds them, each at a pace of their own; metres before him, metres across, metres a second) */
    const HOMEAT = { B: { desmond: [3.5, -0.85, 1.47], jason: [3.3, 0.35, 1.42], ravi: [5.2, -0.72, 1.41], mala: [5.0, 0.2, 1.40], meiling: [6.8, 0.75, 1.39], lily: [6.9, -0.3, 1.40], benny: [8.3, 0.45, 1.36], rose: [8.6, -0.45, 1.38] } };
    /* (28 Dec 2026: he and the boy set off as the picture cut to them and had stopped by its end, a start and a stop nobody has a reason for: they are on their way, before it and after) */
    const HOMEEVEN = { ta: 0.02, td: 0.02 }, HOMEOUT = 0.3;      // (seconds of it before the cut and after)
    function homeGone(k, T, t) { const s0 = RS.lampA - (k === 'A' ? 0.9 : 2), v = 1.4; return { s0, g: v * (t - T.walk), v }; }
    /* (the road's direction goes from step to step: beside its middle a place went 4 mm on or back at every one, and who walked there turned a third of a degree in one picture. Read over a metre and a half about them instead) */
    function roadSoft(s, d) { const a = roadPos(s - 0.75, 0), b = roadPos(s + 0.75, 0), m = roadPos(s, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / l, tz = (b[1] - a[1]) / l; return [m[0] - tz * d, m[1] + tx * d, Math.atan2(tx, tz) + Math.PI]; }
    function homeBoy(k, T, t) { const H = homeGone(k, T, t), s = H.s0 - 0.42 - H.g, [x, z, out] = roadSoft(s, -0.74); gaitF(cast.ryan, 'ryan', x, z, out, H.g + 0.4, smo(c01(H.v / 0.7)), Math.max(0.6, H.v), t, 0.2); }
    function homeF(k, T, t) {
      homeBoy(k, T, t); const L = HOMEAT[k]; if (!L) return; const s0 = homeGone(k, T, T.walk).s0;
      Object.keys(L).forEach((n, i) => { const [on, d, v] = L[n], g = v * (t - T.walk) + 0.25, s = s0 - on - g, [x, z, out] = roadSoft(s, d); gaitF(cast[n], n, x, z, out, g, 1, v, t + i * 0.37, i * 0.29); });
      /* (B: one after another they look round; C: nobody does, they have been told) */
      if (k === 'B') [['jason', 0.3, 1], ['rose', 0.95, -1], ['meiling', 1.55, -1], ['benny', 2.15, 1]].forEach(([n, a, sg]) => overShoulder(cast[n], t, T.walk + a, 1.0, sg, 2.7));      // (over a shoulder, the head and what a neck gives: what they look at is behind them)
    }

    /* BACK UNDER THE VILLAGE'S LAST LAMP (metres from the lamp toward the tables, metres to the road's side, degrees as at the supper): the same twos, closer, turned to him, who still stands between them and the dark */
    const VILLAT = { lily: [-0.6, -0.8, 172], ryan: [-0.2, -1.55, 158], rose: [-0.5, 0.65, 180], benny: [0.15, 1.2, 202], jason: [1.6, -0.35, 170], meiling: [1.85, 0.45, 188], desmond: [1.4, -2.1, 157], ravi: [1.75, 1.7, 188], mala: [1.2, 2.3, 210] };
    const VILLRY = { A: { lily: 218, ryan: 144 }, C: { jason: 158 }, B: { benny: 212 } };      // (who is half turned to whom in this ending)
    /* (28 Dec 2026, MOVE: they stood there at the cut as if they had been put down. Each comes the last steps to the place and round to him, one after another, in the picture's first two seconds; whoever is spoken to, or speaks, first) */
    const VILLFIRST = { A: ['lily', 'ryan'], B: ['rose', 'benny'], C: ['jason', 'meiling', 'rose'], D: ['lily', 'ryan'] }, VWAYS = new WeakMap();
    function villageWays(k, T) { if (VWAYS.has(T)) return VWAYS.get(T); const F = VILLFIRST[k] || [], order = F.concat(['mala', 'desmond', 'lily', 'ravi', 'rose', 'benny', 'meiling', 'jason', 'ryan'].filter(n => !F.includes(n))), W = {};
      order.forEach((n, i) => { const [a, d, deg] = VILLAT[n], own = VILLRY[k] && VILLRY[k][n], ry = rad54(own != null ? own : deg), s1 = RS.spawn - a, at = T.village + (i < F.length ? -1.15 + 0.12 * i : -0.75 + 0.24 * (i - F.length)), way = 1.9, v = 1.2, t0 = at - way / v - 0.45, from = roadPos(s1 + way, d * 0.92);
        W[n] = journey(n, { at: from, ry: faceOut(s1 + way), from: t0 - 0.05, to: T.morning + 0.1, off: i * 0.37, beat: 0.5 * (i % 2), side: i % 2 ? 1 : -1, acts: [{ t: t0, go: [roadPos(s1, d)], v, up: 0.5, down: 0.8, then: ry }] }); });
      VWAYS.set(T, W); return W; }
    function villageF(k, T, t) {
      const W = villageWays(k, T); NINE.forEach((n) => journeyF(cast[n], W[n], t));
      if (k === 'A') { lookIn('lily', 'ryan', t, T.ly54A1 - 0.6, T.zv54A5 - 0.1, 0.95); lookIn('ryan', 'lily', t, T.ly54A1 + 0.7, T.zv54A5 - 0.4, 0.95); }
      if (k === 'C') { const far = P3(RS.spawn + 70, 2.0, 2.2); lookIn('jason', 'meiling', t, T.js54C2 + 1.3, T.ml54C1 + 1.4, 0.95); lookIn('meiling', far, t, T.ml54C1 - 0.6, T.morning + 1, 0.6); lookIn('rose', far, t, T.rs54C1 - 0.6, T.morning + 1, 0.6); }
      if (k === 'B') { lookIn('benny', 'rose', t, T.village - 1, T.bn54B1 - 0.5, 0.8); lookIn('rose', 'benny', t, T.bn54B1 + 0.6, T.zv54B5, 0.8); }
      if (k === 'D') { lookIn('ryan', P3(RS.spawn + 4, 0.1, 0.4), t, T.village - 1, T.morning + 1, 0.5); lookIn('rose', 'benny', t, T.village - 1, T.ly54D1 + 1.2, 0.8); }
      looksLay();
    }
