    /* ================================================================ WHO STANDS WITH WHOM, AND WHO LOOKS AT WHOM, NOW THAT THE LENS STANDS ANYWHERE (masters/v32.0/parts/c_yhome.js; 28 Dec 2026, Chad's R291 and R295; the pictures: z_shots.js, their reasons: docs/V35.0-E5C4.md 7). Until today every
       picture of these films was his own eyes', and the nine stood for them as for a photograph: a row at one distance from one another, each square to him; whoever was not before him was hidden. A lens that goes round them sees a line-up. THEY ARE FRIENDS WHO HAVE JUST EATEN: twos and threes, an arm's length inside a pair,
       two metres from one to the next, half turned to each other, and they come round to him one after another when it falls on him. One set of marks a scene, for his eyes and every other lens: nobody jumps between two pictures. No line, second or sound moves; all of it is a pure function of the film's clock (v6.4) */
    /* A BODY THAT COMES ROUND (from, how long, to): farther than a neck and a chest go (RTURN): only his aunt, who has to turn from the old couple's joke to him, to "Brother", to Jason and back to him; and the boy a little, out of manners */
    const RT_BASE = new WeakMap();
    function ringTurns(T) { if (!RT_BASE.has(T)) RT_BASE.set(T, {
      lily: [[T.ly54o1 - 0.75, 1.9, 135], [T.ry54o1 + 0.35, 2.0, 205], [T.js54o2 + 3.1, 1.9, 265], [T.ds54o2 + 0.2, 2.0, 135]],
      ryan: [[T.ry54o1 - 1.3, 1.5, 200], [T.ly54o2 + 1.3, 2.2, 168]] }); return RT_BASE.get(T); }
    function ringBase(n, t, T) { let ry = RING.at[n].ry; const L = T && ringTurns(T)[n]; if (L) for (const [a, d, to] of L) { if (t <= a) break; ry = lp(ry, rad54(to), rtEase(c01((t - a) / d))); } return ry; }
    const _hmV = new THREE.Vector3();
    /* where somebody's head is now; or a place as it is given */
    const headNow = (w) => { if (Array.isArray(w)) return w; const P = cast[w]; if (!P || !P.ready || !P.head || !P.group.visible) return null; P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_hmV); return [_hmV.x, _hmV.y, _hmV.z]; };
    /* A LOOK LAID ON SOMEBODY from one moment to another, eased in and out, the head alone within a neck's reach (lookNow: undone by the next pose) */
    function lookIn(n, to, t, t0, t1, reach = 0.8, inn = 0.9, out = 1.1) { const P = cast[n]; if (!P || !P.ready || t <= t0 || t >= t1 + out) return; const at = headNow(to); if (at) lookNow(P, at, smo(c01((t - t0) / inn)) * (1 - smo(c01((t - t1) / out))), reach, 0); }

    /* AT THE FENCE they look up at it, let down; at him when he speaks; Jason once more as he calls. THE BOY DOES NOT LOOK AT IT: he has half turned, and looks back down the road, the way they came (whoever sees the film without a word sees one who looks elsewhere, as at the supper; what he looks at is never shown) */
    const FHIM = () => P3(RS.stair - 1.4, -0.5, 1.6), FWALL = () => P3(RS.stair - HILLTOP.blk, XS.left - 7.4 - HILLTOP.run, HILLTOP.rise + 6), FROADB = () => P3(RS.stair - 70, 1.6, 1.4);
    function fenceLooks(t, T) {
      FENCE.order.forEach((n, i) => { const w = 0.07 * i;
        if (n === 'ryan') { lookIn(n, FROADB(), t, -2, T.end + 2, 0.85); return; }
        if (n === 'jason') lookIn(n, 'meiling', t, T.rs54f1 - 0.6, T.rs54f1 + 1.6, 0.7);
        if (n !== 'benny' && n !== 'meiling') lookIn(n, FWALL(), t, n === 'jason' ? T.rs54f1 + 2.6 : -2, T.bn54f1 + 1.2 + w * 4);
        if (n === 'benny') { lookIn(n, FWALL(), t, -2, T.bn54f1 + 2.0); lookIn(n, 'rose', t, T.bn54f1 + 3.1, T.ml54f1 - 0.2, 0.7); }
        if (n === 'rose') lookIn(n, 'benny', t, T.bn54f1 + 2.4, T.ml54f1 - 0.1, 0.7);
        if (n === 'meiling') lookIn(n, FWALL(), t, -2, T.zv54f1 - 0.2);
        lookIn(n, FHIM(), t, T.zv54f1 + 0.15 + w, n === 'jason' ? T.js54f2 - 1.4 : T.zv54f2 + 6, 0.7);
        if (n === 'jason') { lookIn(n, FWALL(), t, T.js54f2 - 0.45, T.ly54f1 + 0.35); lookIn(n, FHIM(), t, T.zv54f2 + 1.0, T.js54f3 - 1.4, 0.7); lookIn(n, 'meiling', t, T.js54f3 - 0.3, T.ds54f1 + 0.6, 0.7); }
        if (n === 'meiling') lookIn(n, 'jason', t, T.js54f3 + 0.3, T.ds54f1 + 1.0, 0.7);
        if (n === 'desmond') lookIn(n, FHIM(), t, T.ds54f1 - 0.4, T.back, 0.7); });
    }

    /* GOING HOME (A, B, C): he goes last, between them and it; the boy at his side; the others two by two ahead of him, no two pairs at one distance. His own way is picEnd's (the footway from s0, 1.4 m a second by walkProf), theirs keeps it, so nobody closes on anybody */
    const HOMEBY = { B: ['rose', 'benny', 'lily', 'meiling', 'mala', 'ravi', 'jason', 'desmond'], C: ['lily', 'rose', 'mala', 'ravi', 'meiling', 'benny', 'jason', 'desmond'] };
    const HOMEAT = [[3.4, -0.45], [3.65, 0.45], [5.1, -0.62], [4.9, 0.22], [6.6, -0.28], [6.9, 0.58], [8.5, -0.6], [8.2, 0.25]];
    function homeGone(k, T, t) { const s0 = RS.lampA - (k === 'A' ? 0.9 : 2), s1 = Math.max(RS.spawn + 10, s0 - 1.4 * (T.village - T.walk)), W = walkProf(t, T.walk, T.village - 0.01); return { s0, g: W.u * (s0 - s1), v: W.v * W.vm * (s0 - s1) }; }
    function homeBoy(k, T, t) { const H = homeGone(k, T, t), s = H.s0 - 0.42 - H.g, [x, z] = roadPos(s, -0.74); gaitF(cast.ryan, 'ryan', x, z, faceOut(s), H.g + 0.4, smo(c01(H.v / 0.7)), Math.max(0.6, H.v), t, 0.2); }
    function homeF(k, T, t) {
      const H = homeGone(k, T, t), L = HOMEBY[k]; homeBoy(k, T, t); if (!L) return;
      L.slice().reverse().forEach((n, i) => { const [back, d] = HOMEAT[i], s = H.s0 - back - H.g, [x, z] = roadPos(s, d); gaitF(cast[n], n, x, z, faceOut(s), H.g + i * 0.53, smo(c01(H.v / 0.7)), Math.max(0.6, H.v), t + i * 0.37, i * 0.29); });
      /* (B: one after another they look round; C: nobody does, they have been told) */
      if (k === 'B') ['jason', 'rose', 'meiling', 'benny'].forEach((n, i) => lookIn(n, [CROWN[0].x, 5.5, CROWN[0].z], t, T.walk + 0.25 + 0.55 * i, T.walk + 1.5 + 0.55 * i, 1.0, 0.5, 0.6));
    }

    /* BACK UNDER THE VILLAGE'S LAST LAMP (metres from the lamp toward the tables, metres to the road's side, degrees as at the supper): the same twos, closer, turned to him, who still stands between them and the dark */
    const VILLAT = { lily: [-0.6, -0.8, 172], ryan: [-0.2, -1.55, 158], rose: [-0.5, 0.65, 180], benny: [0.15, 1.2, 202], jason: [1.6, -0.35, 170], meiling: [1.85, 0.45, 188], desmond: [1.4, -2.1, 157], ravi: [1.75, 1.7, 188], mala: [1.2, 2.3, 210] };
    const VILLRY = { A: { lily: 218, ryan: 144 }, C: { jason: 158 }, B: { benny: 212 } };      // (who is half turned to whom in this ending)
    function villageF(k, T, t) {
      NINE.forEach((n, i) => { const [a, d, deg] = VILLAT[n], [x, z] = roadPos(RS.spawn - a, d), own = VILLRY[k] && VILLRY[k][n]; standF(cast[n], x, z, rad54(own != null ? own : deg), t + i * 0.37); });
      if (k === 'A') { lookIn('lily', 'ryan', t, T.ly54A1 - 0.6, T.zv54A5 - 0.1, 0.95); lookIn('ryan', 'lily', t, T.ly54A1 + 0.7, T.zv54A5 - 0.4, 0.95); }
      if (k === 'C') { const far = P3(RS.spawn + 70, 2.0, 2.2); lookIn('jason', 'meiling', t, T.js54C2 + 1.3, T.ml54C1 + 1.4, 0.95); lookIn('meiling', far, t, T.ml54C1 - 0.6, T.morning + 1, 0.6); lookIn('rose', far, t, T.rs54C1 - 0.6, T.morning + 1, 0.6); }
      if (k === 'B') { lookIn('benny', 'rose', t, T.village - 1, T.bn54B1 - 0.5, 0.8); lookIn('rose', 'benny', t, T.bn54B1 + 0.6, T.zv54B5, 0.8); }
      if (k === 'D') { lookIn('ryan', P3(RS.spawn + 4, 0.1, 0.4), t, T.village - 1, T.morning + 1, 0.5); lookIn('rose', 'benny', t, T.village - 1, T.ly54D1 + 1.2, 0.8); }
    }
