# s7 (25 Dec 2026, what the judge of L-CAM's pictures named "wrong in both", MAIN's word at 02:05): the fallen man's own shadow; the road's look on the cut; the bowl kept until the cut
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move')
from lib import rep
F='c_yfilm.js'
rep(F, "      fallCurve(P, name); for (const [n, w, t] of was) { P.acts[n].setEffectiveWeight(w); P.acts[n].time = t; } P.mixer.update(0);\n", r"""      fallCurve(P, name); shadeOwn(P, o, P.acts[name], d, only); for (const [n, w, t] of was) { P.acts[n].setEffectiveWeight(w); P.acts[n].time = t; } P.mixer.update(0);
""")
rep(F, "    function picEndD(T) {\n", r"""    /* HE LIES IN HIS OWN SHADOW (v35.0). A judge of the pictures, who was not told which game was which, wrote of both: "he hangs in the air, belly clear of the ground, a dark blob under him". By measure his hips and
       back lie on the footway to a centimetre and a half: it was the blob, a round one, a hand nearer the lens than he is. The ground under him is darkened by himself as he lies there: black where he touches it, softer
       and fainter as a part of him leaves it. Made once, with the fall */
    function shadeOwn(P, o, A, d, only) {
      const S = DBM.shadow; if (!S || !A) return; only(); A.time = d - 1e-3; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
      const W = 128, M = 2.6, v = new THREE.Vector3(), c = P.group.getWorldPosition(new THREE.Vector3()), q = P.group.getWorldQuaternion(new THREE.Quaternion()).invert(), n = o.geometry.attributes.position.count, by = Math.max(1, Math.floor(n / 4000)), L = [], D = new Float32Array(W * W); let low = Infinity;
      for (let j = 0; j < n; j += by) { o.getVertexPosition(j, v); v.applyMatrix4(o.matrixWorld).sub(c).applyQuaternion(q); L.push([v.x, v.y, v.z]); if (v.y < low) low = v.y; }
      let cx = 0, cz = 0, m = 0; for (const p of L) if (p[1] - low < 0.4) { cx += p[0]; cz += p[2]; m++; } if (!m) return; cx /= m; cz /= m;       // (the middle of him: he lies a metre from where his run left him)
      /* (each point of the ground as dark as the nearest part of him makes it, by how high that is and how far to the side: not by how many of his points lie there, which are ten times closer in a hand than in a back) */
      const R = 0.3, cell = M / W, k = Math.ceil(R / cell), f = (s) => 0.92 * Math.exp(-s / 0.06) + 0.3 * Math.exp(-s / 0.22);
      for (const [x, y, z] of L) { const h = y - low; if (h > 0.4) continue; const u = (0.5 + (x - cx) / M) * W - 0.5, w = (0.5 - (z - cz) / M) * W - 0.5, i0 = Math.round(u), j0 = Math.round(w);
        for (let j = Math.max(0, j0 - k); j <= Math.min(W - 1, j0 + k); j++) for (let i = Math.max(0, i0 - k); i <= Math.min(W - 1, i0 + k); i++) { const e = h + Math.hypot(i - u, j - w) * cell; if (e < R + h && e < 0.62) { const a = f(e); if (a > D[j * W + i]) D[j * W + i] = a; } } }
      const px = new Uint8Array(W * W * 4); for (let i = 0; i < W * W; i++) px[i * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0, D[i] - 0.05) / 0.95));
      const tx = new THREE.DataTexture(px, W, W); tx.magFilter = tx.minFilter = THREE.LinearFilter; tx.needsUpdate = true; owned.push(tx); S.material.map = tx; S.material.needsUpdate = true; DBM.print = { M, x: cx, z: cz };
    }
    function picEndD(T) {
""")
rep(F, "S.rotation.set(0, ry, 0); S.scale.set(1.15, 1, 2.05); S.material.opacity = op; }", "S.rotation.set(0, ry, 0); if (DBM.print) S.scale.set(DBM.print.M, 1, DBM.print.M); else S.scale.set(1.15, 1, 2.05); S.material.opacity = op; }")
rep(F, "            fallShadow(roadPos(benAt.s + 0.3, benAt.d), faceOut(sB), 0.8 * smo(c01((t - tFall - 0.6) / 0.4))); return; }", "            const O = DBM.print; if (O) fallShadow([x + O.x * Math.cos(ry) + O.z * Math.sin(ry), z - O.x * Math.sin(ry) + O.z * Math.cos(ry)], ry, 0.94 * smo(c01((t - tFall - 0.75) / 0.5))); else fallShadow(roadPos(benAt.s + 0.3, benAt.d), faceOut(sB), 0.8 * smo(c01((t - tFall - 0.6) / 0.4))); return; }")
# the road's look comes with the cut to the road
rep(F, "      return stubFilm('endD', keys, rest.looks, (t) => {\n", "      /* (v35.0: the road's light came at Uncle Benny's fall, in the middle of the shot: the whole picture grew lighter in one frame, as if a haze were switched off. It comes with the cut to the road, where the eye is on the road already) */\n      return stubFilm('endD', keys, rest.looks.map(q => q[1] === 'ROAD' ? [T.zv54D2, q[1]] : q), (t) => {\n")
# the bowl stands on his altar until the picture has left it
rep('c_ymorning.js', "      if (things.mrnBowl) things.mrnBowl.visible = t < T.balcony - 0.05;", "      if (things.mrnBowl) things.mrnBowl.visible = t < T.balcony;       // (until the cut itself: a twentieth of a second before it, it was gone from the altar for the shot's last picture)")
# (L-CAM's judge, pair 10: "in the new one they stand until the cut, and are suddenly on their way") they start at the scream itself, so that the turn is seen inside Auntie Rose's shot
rep(F, "      const tRun = T.rs54D1 + 0.35, tFall = T.js54D2 - 0.9;\n", "      const tRun = T.rs54D1 + 0.18, tFall = T.js54D2 - 0.9;       // (0.35 until v35.0: at 0.35 the half turn, which takes a body most of a second, was over only after the cut to the road)\n")
rep(F, "return tRun + 0.15 * (nrB - Math.floor(i / 2)) + (i % 2) * 0.07 + runOf(n).j; };", "return tRun + 0.1 * (nrB - Math.floor(i / 2)) + (i % 2) * 0.07 + runOf(n).j; };")
# (both columns came round towards the middle, row by row: a dance step. Two of the eight come round the other way)
rep(F, "off: i * 0.41, beat: 0.1 + (i % 3) * 0.3, side: i % 2 ? 1 : -1, quick: 222, acts });", "off: i * 0.41, beat: 0.1 + (i % 3) * 0.3, side: (i % 2 ? 1 : -1) * (n === 'desmond' || n === 'meiling' ? -1 : 1), quick: 222, acts });       // (not everybody round by the middle of the footway: two by the outside)")
