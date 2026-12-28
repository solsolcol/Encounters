import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move'); from lib import rep
rep("c_cast.js", "    function castOne(name) {\n",
r"""    /* A TAKE WITH ITS HIPS ELSEWHERE, THE FEET WHERE THEY WERE (v35.0). takeAgain reads a take key by key as its file lands, moves the hips at each key by what `move` says, lets each leg reach down
       again to the ankle just where the take has it (the knee bent the way it bends, the foot's own turn kept), and writes the same take with those seven joints changed: everything above the hips,
       every hand and look, is Meshy's own, and every film, blend and phase plays it as before. `calm`: the turns of the pelvis, the spine and the head read over their neighbours round a take that
       closes, so many thirtieths of a second wide. Worked out once a body, some ten milliseconds */
    function takeAgain(P, name, move, calm) {
      const A0 = P.acts && P.acts[name]; if (!A0 || !P.hips) { console.warn(P.key + ' has no take ' + name + ' to lay again'); return null; }
      const S = ['Left', 'Right'].map(q => ({ up: slipperBone(P, q + 'UpLeg'), leg: slipperBone(P, q + 'Leg'), foot: slipperBone(P, q + 'Foot'), R: [] }));
      if (S.some(s => !s.up || !s.leg || !s.foot)) { console.warn(P.key + ': its legs are not all there: ' + name + ' left as it is'); return null; }
      const clip = A0.getClip(), d = clip.duration, N = Math.round(d * 30), V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), H = [], was = Object.keys(P.acts).map(k => [P.acts[k], P.acts[k].getEffectiveWeight(), P.acts[k].time]);
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
      for (let i = 0; i <= N; i++) { A0.time = Math.min(d - 1e-4, d * i / N); P.mixer.update(0); P.group.updateWorldMatrix(true, true);
        H.push({ p: P.hips.getWorldPosition(V()), q: P.hips.getWorldQuaternion(Q()) });
        for (const s of S) { const r = { U: s.up.getWorldPosition(V()), K: s.leg.getWorldPosition(V()), A: s.foot.getWorldPosition(V()), qU: s.up.getWorldQuaternion(Q()), qL: s.leg.getWorldQuaternion(Q()), qF: s.foot.getWorldQuaternion(Q()) };
          r.a = r.U.distanceTo(r.K); r.b = r.K.distanceTo(r.A); s.R.push(r); } }
      const G = move(H, S, N), back = (B) => { for (const [a, w, t] of was) { const b = a === A0 && B ? B : a; b.setEffectiveWeight(w); b.time = t; } P.mixer.update(0); };       // (G: how far the hips go at each key, in the room)
      if (!G || !G.every(g => Number.isFinite(g.x + g.y + g.z))) { console.warn(P.key + ': ' + name + ' cannot be laid again: left as it is'); back(); return null; }
      const par = P.hips.parent, parQ = par.getWorldQuaternion(Q()).invert(), TRUNK = /^(mixamorig:?)?(Spine\d*|[Nn]eck|Head)\.quaternion$/;
      /* (n turns read over their neighbours: each brought to the middle one's side first) */
      const even = (at) => { const R = []; for (let i = 0; i <= N; i++) { const o = at(i % N), s = [0, 0, 0, 0]; for (let k = -6; k <= 6; k++) { const g = Math.exp(-k * k / (2 * calm * calm)), p = at((((i + k) % N) + N) % N), m = p[0] * o[0] + p[1] * o[1] + p[2] * o[2] + p[3] * o[3] < 0 ? -g : g; for (let c = 0; c < 4; c++) s[c] += m * p[c]; } R.push(Q().fromArray(s).normalize()); } return R; };
      const hq = calm ? even(i => H[i].q.toArray()) : H.map(h => h.q), hl = [];
      const T = new Map([].concat(...S.map(s => [s.up, s.leg, s.foot])).map(b => [b, []])), hp = [], v = V(), ax = V(), K = V(), U = V(), A = V(), q = Q();
      const put4 = (b, x) => { const L = T.get(b), n = L.length, m = n && L[n - 4] * x.x + L[n - 3] * x.y + L[n - 2] * x.z + L[n - 1] * x.w < 0 ? -1 : 1; L.push(m * x.x, m * x.y, m * x.z, m * x.w); };
      H.forEach((h, i) => { par.worldToLocal(v.copy(h.p).add(G[i])); hp.push(v.x, v.y, v.z); const dq = calm ? hq[i].clone().multiply(h.q.clone().invert()) : null; if (calm) { q.copy(parQ).multiply(hq[i]); const n = hl.length, m = n && hl[n - 4] * q.x + hl[n - 3] * q.y + hl[n - 2] * q.z + hl[n - 1] * q.w < 0 ? -1 : 1; hl.push(m * q.x, m * q.y, m * q.z, m * q.w); }
        for (const s of S) { const r = s.R[i]; U.copy(r.U); if (dq) U.sub(h.p).applyQuaternion(dq).add(h.p); U.add(G[i]); A.copy(r.A); let c = U.distanceTo(A); const most = (r.a + r.b) * 0.9985; if (c > most) { A.lerp(U, 1 - most / c); c = most; }       // (a leg at its full length brings its foot along)
          ax.copy(A).sub(U).divideScalar(c); const along = (r.a * r.a + c * c - r.b * r.b) / (2 * c), out = Math.sqrt(Math.max(0, r.a * r.a - along * along));
          K.copy(r.K).sub(U); K.addScaledVector(ax, -K.dot(ax)).normalize().multiplyScalar(out).addScaledVector(ax, along).add(U);
          const qU = Q().setFromUnitVectors(r.K.clone().sub(r.U).normalize(), K.clone().sub(U).normalize()).multiply(r.qU), qL = Q().setFromUnitVectors(r.A.clone().sub(r.K).normalize(), A.clone().sub(K).normalize()).multiply(r.qL);
          put4(s.up, q.copy(hq[i]).invert().multiply(qU)); put4(s.leg, q.copy(qU).invert().multiply(qL)); put4(s.foot, q.copy(qL).invert().multiply(r.qF)); } });
      const times = Float32Array.from(H, (_, i) => d * i / N), mine = new Map([[P.hips.name + '.position', hp]]); for (const [b, L] of T) mine.set(b.name + '.quaternion', L); if (calm) mine.set(P.hips.name + '.quaternion', hl);
      let laid = 0; const tracks = clip.tracks.map(t => { const m = mine.get(t.name); if (!m) { if (!calm || !TRUNK.test(t.name)) return t; const it = t.createInterpolant(new Float32Array(4)), K4 = []; for (let i = 0; i < N; i++) K4.push(Array.from(it.evaluate(d * i / N))); return new t.constructor(t.name, times, Float32Array.from([].concat(...even(i => K4[i]).map(x => x.toArray())))); }
        laid++; return new t.constructor(t.name, times, Float32Array.from(m)); });
      if (laid !== mine.size) { console.warn(P.key + ': ' + name + ' has ' + laid + ' of the ' + mine.size + ' joints to lay again: left as it is'); back(); return null; }
      A0.stop(); P.mixer.uncacheAction(clip); const B = P.mixer.clipAction(new THREE.AnimationClip(name, d, tracks)); B.enabled = true; B.play(); P.acts[name] = B; back(B); return G;
    }
    /* A STAND STOOD UP (the motion check's `stoop`: Jason, in every film, on knees bent by 25 to 44 degrees, his trunk 16 degrees further forward than anybody who stands at ease: Meshy's
       Long_Breathe_and_Look_Around is a runner getting his breath back). No other take of the game looks about as it does, so it stays his, his looks, his breath and his arms with it. The hips are
       lifted and brought over the feet: the knee at its straightest `lo` degrees, `keep` of the take's own give left in it; his trunk turned back by the machinery's own way (o.upright) */
    const EASY54 = { jason: { lo: 7, keep: 0.4, fwd: 0.038, trunk: -11, neck: 6, nod: 5 } };
    function standEasy(P, name, E) {
      const DEG = Math.PI / 180, F = new THREE.Vector3(0, 0, 1).applyQuaternion(P.group.getWorldQuaternion(new THREE.Quaternion())); F.y = 0; F.normalize().multiplyScalar(E.fwd || 0);
      takeAgain(P, name, (H, S, N) => {
        const bendOf = (r) => { const c = r.U.distanceTo(r.A); return Math.PI - Math.acos(Math.max(-1, Math.min(1, (r.a * r.a + r.b * r.b - c * c) / (2 * r.a * r.b)))); };
        const liftTo = (r, w) => { const x = r.U.x + F.x - r.A.x, z = r.U.z + F.z - r.A.z; return Math.sqrt(Math.max(0, r.a * r.a + r.b * r.b + 2 * r.a * r.b * Math.cos(w) - x * x - z * z)) - (r.U.y - r.A.y); };       // (what leaves the leg bent by w)
        const least = H.map((_, i) => Math.min(bendOf(S[0].R[i]), bendOf(S[1].R[i]))), low = Math.min(...least), top = H.map((_, i) => Math.min(liftTo(S[0].R[i], 3 * DEG), liftTo(S[1].R[i], 3 * DEG)));
        const raw = H.map((_, i) => { const w = E.lo * DEG + E.keep * (least[i] - low); return Math.min(top[i], liftTo(S[0].R[i], w), liftTo(S[1].R[i], w)); });
        /* (read over a fifth of a second either side, round the take's end: which leg is the straighter changes from one moment to the next) */
        return raw.map((_, i) => { let s = 0, n = 0; for (let k = -6; k <= 6; k++) { const g = 1 + Math.cos(Math.PI * k / 7); s += g * raw[(((i + k) % N) + N) % N]; n += g; } return new THREE.Vector3(F.x, Math.min(s / n, top[i]), F.z); }); });
    }
    function castOne(name) {
""")
rep("c_cast.js", "      if (R.meshy) o.loops = LOOPS54;\n", """      if (R.meshy) o.loops = LOOPS54;
      const E = EASY54[name]; if (E && E.trunk) o.upright = { [R.rest]: { trunk: E.trunk, head: E.neck || 0, nod: E.nod || 0, arms: 1 } };
""")
rep('c_cast.js', "      P.name54 = name; P.takes54 = R;\n", """      P.name54 = name; P.takes54 = R;
      if (E) P.then.push(() => standEasy(P, R.rest, E));
""")
