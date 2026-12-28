"""edit10.py: the supper again: two sit at their table, two stand under the awning, he is among them; they turn to where he is, and give way as he goes through them"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("const RINGAT = { benny: [-0.15, -2.02, 75], rose: [0.7, -1.82, 130], lily: [-0.28, 1.58, 265],","const RINGAT = { benny: [-0.15, -2.02, 128], rose: [0.88, -1.36, 142], lily: [-0.28, 1.58, 300],",'marks')
Y.rep("desmond: [1.9, 1.18, 262], ravi: [2.95, -1.87, 165], mala: [2.25, -2.32, 90] };","desmond: [1.9, 1.18, 262], ravi: [2.95, -1.87, 150], mala: [2.25, -2.32, 132] };",'marks2')
Y.rep("      return { c, me, at, order };\n    })();","""      return { c, me, at, order };
    })();
    /* AND UNTIL HE CROSSES OVER TO THE PATH (28 Dec 2026, two strangers who saw it without a word: "an eating place where nobody eats, sits, cooks or holds anything", "a line-up"; MAIN's decisions, DIR's places): Uncle Benny and Auntie Rose still sit at their table, across it from each other; the old couple stand a little off, under the awning's edge; and he is one of them, by the kerb, behind the
       boy. RINGAT is where they all stand from the first picture of him alone (`ringCross`, a cut): nobody sees those four get up and come. World metres, degrees as above; `sit`: a stool of the table (b_zvillage.js: 0.445 m) */
    const RINGFIRST = { benny: { x: -1.94, z: 97.3, ry: 0, sit: true }, rose: { x: -1.94, z: 98.7, ry: 180, sit: true }, ravi: { x: -0.95, z: 102.2, ry: 222 }, mala: { x: -1.5, z: 102.4, ry: 138 } };
    for (const n in RINGFIRST) RINGFIRST[n].ry = rad54(RINGFIRST[n].ry);
    const ringCross = (T) => T && T.zv54o3 != null ? T.zv54o3 - 0.15 : -9, ringMark = (n, t, T) => (T && t < ringCross(T) && RINGFIRST[n]) || RING.at[n];
    /* where HE is at the film's moment: by the kerb; then through them and out to the path's first light; where the film's own eye always stood. (c_zzahim.js says it of his body; these are its own numbers, for a film without him) */
    const HEWAY = [[0, 1.72, 97.55], [1.0, 0.64, 97.02], [2.05, 0.33, 95.5], [3.05, 0.2, 94.1]];
    function heAt(t, T) { const H = typeof HIM54 !== 'undefined' && HIM54.at ? HIM54.at('open', T, t) : null; if (H) return H; const u = T && T.zv54o3 != null ? t - T.zv54o3 - 1.0 : 9; if (u >= 3.05) return RING.me; if (u <= 0) return [HEWAY[0][1], HEWAY[0][2]]; let i = 0; while (i < HEWAY.length - 2 && u > HEWAY[i + 1][0]) i++; const a = HEWAY[i], b = HEWAY[i + 1], k = (u - a[0]) / (b[0] - a[0]); return [lp(a[1], b[1], k), lp(a[2], b[2], k)]; }""",'first marks')
# looks: where a turn looks
Y.rep("    const rtPt = (to) => to === 'me' ? [RING.me[0], EYE, RING.me[1]] : to === 'road' ? P3(RS.ring + 36, 0.8, 1.5) : [RING.at[to].x, 1.55, RING.at[to].z];","    const rtPt = (to, t, T) => { if (to === 'me') { const h = heAt(t, T); return [h[0], EYE, h[1]]; } if (to === 'road') return P3(RS.ring + 36, 0.8, 1.5); if (to === 'us') return P3(RS.ring + 5.5, 1.85, 1.5); const q = ringMark(to, t, T); return [q.x, 1.55, q.z]; };",'rtPt')
Y.rep("    const rtBody = (rel) => Math.max(-RTURN.cap, Math.min(RTURN.cap, rel * RTURN.body));\n    const rtFace = (rel) => { const b = rtBody(rel); return b + Math.max(-RTURN.reach, Math.min(RTURN.reach, rel - b)); };","    /* (somebody who sits turns from the waist, and less: the hands lie on the thighs; the neck a little further for it) */\n    const RSIT = { cap: 0.2, reach: 0.74 };\n    const rtBody = (rel, sit) => { const c = sit ? RSIT.cap : RTURN.cap; return Math.max(-c, Math.min(c, rel * RTURN.body)); };\n    const rtFace = (rel, sit) => { const b = rtBody(rel, sit), r = sit ? RSIT.reach : RTURN.reach; return b + Math.max(-r, Math.min(r, rel - b)); };",'rtBody')
# who looks at whom
Y.rep("I.lily.push({ a: -3, b: T.ly54o1 - 0.5, to: 'benny', soft: 0.8 }, { a: T.ry54o1 + 0.4, b: T.js54o1 - 0.2, to: 'me', soft: 0.9 },","I.lily.push({ a: -3, b: T.ly54o1 - 0.5, to: 'benny', soft: 0.8 }, { a: T.ry54o1 + 0.4, b: T.js54o1 - 0.2, to: 'ryan', soft: 0.9 },",'lily looks')
Y.rep("        if (w && I[w]) I[w].push({ a: T[key] - RTURN.lead, b: T[key] + (SECS[key] || 2.5) + RTURN.tail, to }); }","        if (w && I[w]) I[w].push({ a: T[key] - RTURN.lead, b: key === 'ly54o2' ? T[key] + 1.35 : T[key] + (SECS[key] || 2.5) + RTURN.tail, to }); }      // (\"Brother,\" to him; \"this one my nephew. Ryan.\" to the boy she shows him)",'ly54o2')
Y.cut("      if (T.js54o4 != null && T.ds54o2 != null) { const a = T.js54o4 + RTURN.look,","      /* (28 Dec 2026, R295: \"Old Changi Hospital.",
"""      /* ("Auntie, Brother is here what.": they come round to HIM, where he stands among them, one after another: who is nearest to him first, the two at the table last; the boy not at all) */
      if (T.js54o4 != null && T.ds54o2 != null) { const a = T.js54o4 + 0.15, b = T.ds54o2 + (SECS.ds54o2 || 2.5) + RTURN.tail; ['desmond', 'lily', 'meiling', 'jason', 'rose', 'ravi', 'mala', 'benny'].forEach((n, i) => { I[n].push({ a: a + 0.24 * i + (n === 'jason' ? 0.5 : 0), b: b + RTURN.stag[i] * 1.4, to: 'me' }); }); }
      if (T.ly54o3 != null) I.ryan.push({ a: T.ly54o3 + 3.8, b: T.js54o4 - 0.1, to: 'us' });      // (he looks up from the road, once)
""",'to him')
# the turn itself: its mark, its base, sitting
Y.rep("      const q = RING.at[n], ry0 = ringBase(n, t, T); let body = 0,","      const q = ringMark(n, t, T), sit = !!q.sit, ry0 = ringBase(n, t, T); let body = 0,",'ringTurn q')
Y.rep("        if (e.to != null) { const g = rtPt(e.to), rel =","        if (e.to != null) { const g = rtPt(e.to, t, T), rel =",'rtPt call')
Y.rep("          const fT = rtFace(rel), bT = rtBody(rel), f0 = look ? face : 0;","          const fT = rtFace(rel, sit), bT = rtBody(rel, sit), f0 = look ? face : 0;",'faces')
Y.rep("    function lookLevel(P, tp, k) {","    function lookLevel(P, tp, k, reach = RTURN.reach) {",'lookLevel')
Y.rep("      lookNow(P, [tp[0], _rtA.y + _rtB.y / fh * dh, tp[2]], k, RTURN.reach, 0);","      lookNow(P, [tp[0], _rtA.y + _rtB.y / fh * dh, tp[2]], k, reach, 0);",'lookLevel reach')
Y.cut("    function ringF(t, T) { for (const n of RING.order)","    function picOpen(T) {",
"""    /* TWO WHO STILL SIT (28 Dec 2026). Pong's own upright sitting (episode 4), laid on each of them and set on a stool of 44.5 cm (tools/seatlay.mjs: Sit_Stool): the hands flat on the thighs as the take has them; and the library's seated talk (Sit_Talk) while they speak, from a moment of it at which both hands are over the table's top: [the second it begins at, how fast]. The trunk turns from the waist,
       the feet stay */
    const SITTALK = { bn54o1: [5.2, 1.0], rs54o1: [0.1, 0.75] }, _swQ = new THREE.Quaternion(), _swP = new THREE.Quaternion(), _swY = new THREE.Vector3(0, 1, 0);
    function fromWaist(P, a) { if (!(Math.abs(a) > 1e-4)) return; const B = P.waist54 || (P.waist54 = (() => { const L = []; let b = P.hips; while (b) { b = b.children.find(c => c.isBone && /Spine/.test(c.name)); if (b) L.push(b); } return L; })()); for (const b of B) { P.group.updateWorldMatrix(true, true); b.parent.getWorldQuaternion(_swP); _swQ.setFromAxisAngle(_swY, a / B.length); b.quaternion.premultiply(_swP).premultiply(_swQ).premultiply(_swP.invert()); b.updateWorldMatrix(false, true); } }
    function sitF(P, n, q, t, T) {
      P.hidden = false; put(P, q.x, q.z, q.ry, 0); if (P.ready) P.group.visible = true; if (!P.acts || !P.acts.Sit_Stool) { if (P.acts && P.acts.Idle_3) pose(P, 'Idle_3', restSec(P, t), true); return; }
      if (P.model && !(P.rise && P.rise.Sit_Stool)) { fallCurve(P, 'Sit_Stool'); fallCurve(P, 'Sit_Talk'); }      // (both soles on the ground, whichever take has him)
      let k = 0, s = 0; for (const key in SITTALK) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n) continue; const a = T[key], b = a + (SECS[key] || 2.5), w = smo(c01((t - a + 0.55) / 0.75)) * smo(c01((b + 0.75 - t) / 0.95)); if (w > k) { k = w; s = SITTALK[key][0] + SITTALK[key][1] * Math.max(0, t - a + 0.55); } }
      const d = P.acts.Sit_Talk ? P.acts.Sit_Talk.getClip().duration : 1; pose(P, 'Sit_Stool', restSec(P, t), true, k > 0.001 && P.acts.Sit_Talk ? 'Sit_Talk' : null, k, s % d);
    }
    /* (the four who come over to the path while nobody sees them have just come: a last step each, one after another) */
    const RINGCOME = { benny: 0.35, rose: 0.7, ravi: 0.95, mala: 1.2 };
    /* THE TWO NEAREST GIVE WAY as he goes through them, half a step, and look after him: Auntie Lily toward the boy, Desmond back: [seconds after his thought begins, over how long, x, z] */
    const RINGGIVE = { lily: [0.72, 0.8, 0.17, -0.13], desmond: [0.95, 0.85, 0.12, 0.24] };
    function ringF(t, T) { for (const n of RING.order) { const P = cast[n];
        if (!T) { const q = RING.at[n]; standF(P, q.x, q.z, q.ry, t + RING.order.indexOf(n) * 0.41); continue; }
        const q = ringMark(n, t, T), tw = ringTurn(n, t, T), dB = tw ? tw.body : 0, ry0 = ringBase(n, t, T); if (!P) continue;
        if (q.sit) { sitF(P, n, q, t, T); if (P.ready && tw) { fromWaist(P, dB); if (tw.k > 0.002 && tw.tp) lookLevel(P, tw.tp, tw.k, RSIT.reach); } continue; }
        let x = q.x, z = q.z; const G = RINGGIVE[n]; if (G && T.zv54o3 != null) { const k = smo(c01((t - T.zv54o3 - G[0]) / G[1])); x += G[2] * k; z += G[3] * k; }
        standTalkF(P, x, z, ry0 + dB, t + RING.order.indexOf(n) * 0.41, T, SAID.open, t);
        if (tw && P.ready) { if (Math.abs(dB) > 1e-4) pivotHips(P, ry0, dB); if (tw.k > 0.002 && tw.tp) lookLevel(P, tw.tp, tw.k); } } }
""",'ringF')
Y.s=Y.s.replace("headOf(RING.at[w]) : mid, { fp: 64, fd: 54 })","headOf(ringMark(w, T[n], T)) : mid, { fp: 64, fd: 54 })")
Y.done()
H=E('c_yhome.js')
H.cut("      lily: [[T.ly54o1 - 0.75, 1.9, 135],","    function ringBase(n, t, T) {",
"""      lily: [[T.ly54o1 - 0.75, 1.9, 135], [T.ry54o1 + 0.35, 2.0, 218], [T.js54o2 + 3.1, 1.9, 268], [T.js54o4 + 0.55, 1.8, 335], [T.zv54o3 + 1.15, 1.9, 250], [T.ds54o2 + 0.2, 2.0, 135]],
      ryan: [[T.ry54o1 - 0.75, 1.5, 222], [T.ry54o1 + 2.15, 2.0, 168]],
      desmond: [[T.js54o2 + 0.7, 1.5, 212], [T.ds54o1 - 0.35, 1.7, 302], [T.js54o4 + 0.3, 1.9, 184]] }); return RT_BASE.get(T); }
""",'ringTurns')
H.rep("    function ringBase(n, t, T) { let ry = RING.at[n].ry;","    function ringBase(n, t, T) { let ry = ringMark(n, t, T).ry;",'ringBase')
H.done(); print('ok')
