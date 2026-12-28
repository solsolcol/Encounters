import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("    /* walls told as boxes (a chapter's blockers):",
  """    /* WHAT IS DRAWN IN A WALL. The box that keeps the player's feet off a wheelchair or out from behind a counter is mostly air: somebody is in the thing only where the thing is (Amma's nurse stood 15 cm inside her chair's box and touched nothing; a shopkeeper stands all day in the box that shuts his counter). Its triangles are found the first time somebody is said to be in it.
       touch(s, box, at(i) => [x, y, z], n, r): how many of n points lie within r of something drawn in it; stands(s, box, x, y, z, r): whether something drawn in it comes within r of that upright line, from knee to chest */
    drawn(s, box) { let D = TRI.get(s); if (D) return D; const TH = K.THREE, bb = box.clone().expandByScalar(0.05), t = new TH.Triangle(), a = new TH.Matrix4(), b = new TH.Box3(); D = []; K.scene.traverse(m => { if (!m.isMesh || m.isSkinnedMesh || !m.geometry || !m.geometry.attributes.position) return; for (let o = m; o; o = o.parent) if (!o.visible) return; if ([].concat(m.material).every(q => !q || q.visible === false || (q.transparent && q.opacity < 0.08))) return; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); for (let i = 0; i < (m.isInstancedMesh ? m.count : 1); i++) { m.updateWorldMatrix(true, false); if (m.isInstancedMesh) { m.getMatrixAt(i, a); a.premultiply(m.matrixWorld); } else a.copy(m.matrixWorld); if (!b.copy(g.boundingBox).applyMatrix4(a).intersectsBox(bb)) continue;
        const p = g.attributes.position, x = g.index, N = x ? x.count : p.count; for (let j = 0; j + 2 < N && D.length < 60000; j += 3) { t.a.fromBufferAttribute(p, x ? x.getX(j) : j).applyMatrix4(a); t.b.fromBufferAttribute(p, x ? x.getX(j + 1) : j + 1).applyMatrix4(a); t.c.fromBufferAttribute(p, x ? x.getX(j + 2) : j + 2).applyMatrix4(a); if (bb.intersectsTriangle(t)) D.push(t.clone()); } } }); TRI.set(s, D); return D; },
    touch(s, box, at, n, r) { const D = Y.drawn(s, box), p = new K.THREE.Vector3(), q = new K.THREE.Vector3(); let c = 0; for (let i = 0; i < n; i++) { p.fromArray(at(i)); for (const t of D) { if (p.y < Math.min(t.a.y, t.b.y, t.c.y) - r || p.y > Math.max(t.a.y, t.b.y, t.c.y) + r) continue; t.closestPointToPoint(p, q); if (q.distanceToSquared(p) < r * r) { c++; break; } } } return c; },
    stands(s, box, x, y, z, r) { const p = [0.45, 0.65, 0.85, 1.05, 1.25].map(h => [x, y + h, z]); return Y.touch(s, box, (i) => p[i], 5, r) > 0; },
    /* walls told as boxes (a chapter's blockers):"""),
 ("WHO = new WeakMap();", "WHO = new WeakMap(), TRI = new Map();"),
])
edit('tools/filmcheck/page.js',[
 ("        if (d < 0.17) fault('wall', nm, t, (0.17 - d) * 100, 'cm into ' + at());\n", "        if (d < 0.17) { if (!GP || C.planted || GP.stands(s, SB, g.x, g.y, g.z, 0.17)) fault('wall', nm, t, (0.17 - d) * 100, 'cm into ' + at()); }\n"),
 ("          if (n >= 3) fault('skin', nm, t, n, 'points of the body inside ' + at()); } } } }",
  "          if (n >= 3 && GP && !C.planted) { const I = []; for (let i = 0; i < pts.length; i += 3) if (pts[i] > SB.min.x + 0.01 && pts[i] < SB.max.x - 0.01 && pts[i + 2] > SB.min.z + 0.01 && pts[i + 2] < SB.max.z - 0.01 && pts[i + 1] > SB.min.y + 0.01 && pts[i + 1] < SB.max.y - 0.01) I.push(i); const k = Math.max(1, Math.floor(I.length / 150)), J = I.filter((_, i) => i % k === 0); n = GP.touch(s, SB, (i) => [pts[J[i]], pts[J[i] + 1], pts[J[i] + 2]], J.length, 0.03) * k; }      // (in the box, and within 3 cm of something drawn in it)\n          if (n >= 3) fault('skin', nm, t, n, 'points of the body inside ' + at()); } } } }"),
])
