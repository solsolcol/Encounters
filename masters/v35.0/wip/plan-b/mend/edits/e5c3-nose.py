KEY = 'e5c3'
C = 'c_cast.js'
E = [
# Desmond's nostrils: two pale beads in the dark of the lift
(C, "    cast.desmond = castOne('desmond', 'p53desmond', at0('knock', 'desmond'));\n",
"""    cast.desmond = castOne('desmond', 'p53desmond', at0('knock', 'desmond'));
    /* (v35.0) THE HOLLOWS OF HIS NOSE ARE DARK. The model's own nostrils are painted the colour of his cheeks to their very back, so near him in the lift each held a pale bead, like a stud. The points that lie in the two hollows (along two lines into each, measured on his near body's file from the tip of his nose at `k`,
       in the file's own units: a unit is 0.85 m) are darkened, 380 of its 196,000, and nothing else of him; a file made again with its nostrils dark (the faces' own tool darkens them) needs none of it */
    function noseDark(q, k) {
      const g = q.geometry, p = g.attributes.position, n = g.attributes.normal; if (!p || !n || g.attributes.color) return;
      const N = p.count, c = new Uint8Array(N * 3).fill(255), P = new THREE.Vector3(), U = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3(), cl = (v) => Math.max(0, Math.min(1, v)); let did = 0;
      for (let i = 0; i < N; i++) { P.fromBufferAttribute(p, i); P.x -= k[0]; P.y -= k[1]; P.z -= k[2]; if (Math.abs(P.x) > 0.024 || P.y > 0.016 || P.y < -0.023 || P.z > -0.008 || P.z < -0.052) continue;
        const s = P.x < 0 ? -1 : 1; let w = 0; U.fromBufferAttribute(n, i).normalize(); A.set(s * 0.014, -0.012, -0.0185);
        for (const back of [false, true]) { if (back) B.set(s * 0.0134, -0.0092, -0.037); else B.set(s * 0.0122, 0.006, -0.04);
          B.sub(A); const t = cl(D.copy(P).sub(A).dot(B) / B.lengthSq()); D.copy(A).addScaledVector(B, t).sub(P); const r = D.length(), f = U.dot(D) / (r + 1e-9);
          w = Math.max(w, back ? cl((0.0066 - r) / 0.0018) * cl((-0.0215 - P.z) / 0.004) : Math.max(cl((0.0088 - r) / 0.003) * cl((f - 0.15) / 0.35), cl((0.006 - r) / 0.0016))); }
        if (w > 0.004) { did++; c[i * 3] = 255 * (1 - 0.895 * w); c[i * 3 + 1] = 255 * (1 - 0.934 * w); c[i * 3 + 2] = 255 * (1 - 0.944 * w); } }
      if (did < 100 || did > 2000) { console.warn('p53desmondh: his nostrils are not where they were measured (' + did + ' points): left as they are'); return; }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3, true)); for (const m of [].concat(q.material)) { m.vertexColors = true; m.needsUpdate = true; }
    }
    if (have('p53desmondh')) parseOnce('p53desmondh').then(({ scene: s }) => { if (alive) s.traverse(q => { if (q.isSkinnedMesh) noseDark(q, [-0.000244, 0.796625, 0.143437]); }); }).catch(() => {});      // (its own failure is told where the body is landed)
"""),
]
