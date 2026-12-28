# THE DRAWN PAGE LAID ON THE BOOK (episode 4's chapters 2 and 3): the same rays, each asked only of the triangles that lie over or under it. python3 -I older2.py <tree/>
import sys
R = sys.argv[1]; rd = lambda p: open(R + p, encoding='utf-8').read()
def wr(p, s): open(R + p, 'w', encoding='utf-8').write(s)
def rep(p, *pairs):
    s = rd(p)
    for a, b in pairs: assert s.count(a) == 1, (p, s.count(a), a[:90]); s = s.replace(a, b)
    wr(p, s); print(p)
FALL = """{I}/* (25 Dec 2026, R239: the wait) WHERE MANY RAYS THAT FALL STRAIGHT DOWN MEET A MODEL: the library's own answer, ray by ray, each asked only of the triangles that lie over or under it, in the model's own order: the same numbers to the last bit. (All 441 through all 40,000 triangles of the book were 8 to 12 s of a slow phone's
{I}   wait.) `O` where each begins, in the world; `meshes` stand where they stand; -> what each meets first, or undefined */
{I}const fallOn = (meshes, O) => { const C = 0.01, cells = new Map(), hits = O.map(() => []), rc = new THREE.Raycaster(), dn = new THREE.Vector3(0, -1, 0), v = new THREE.Vector3(), cell = (x, z) => Math.floor(x / C) * 100003 + Math.floor(z / C);
{I}  O.forEach((o, r) => { const k = cell(o.x, o.z); if (cells.has(k)) cells.get(k).push(r); else cells.set(k, [r]); });
{I}  for (const m of meshes) { const g = m.geometry, P = g.attributes.position, ix = g.index, n = ix ? ix.count : P.count, X = new Float64Array(P.count), Z = new Float64Array(P.count), L = O.map(() => null);
{I}    if (Array.isArray(m.material) || g.morphAttributes.position) { O.forEach((o, r) => { rc.set(o, dn); m.raycast(rc, hits[r]); }); continue; }
{I}    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); X[i] = v.x; Z[i] = v.z; }
{I}    for (let i = 0; i + 2 < n; i += 3) { const a = ix ? ix.getX(i) : i, b = ix ? ix.getX(i + 1) : i + 1, c = ix ? ix.getX(i + 2) : i + 2, e = 1e-5, x0 = Math.min(X[a], X[b], X[c]) - e, x1 = Math.max(X[a], X[b], X[c]) + e, z0 = Math.min(Z[a], Z[b], Z[c]) - e, z1 = Math.max(Z[a], Z[b], Z[c]) + e;
{I}      for (let p = Math.floor(x0 / C); p <= Math.floor(x1 / C); p++) for (let q = Math.floor(z0 / C); q <= Math.floor(z1 / C); q++) for (const r of cells.get(p * 100003 + q) || []) if (O[r].x >= x0 && O[r].x <= x1 && O[r].z >= z0 && O[r].z <= z1) (L[r] = L[r] || []).push(a, b, c); }
{I}    if (!g.boundingSphere) g.computeBoundingSphere(); const t = new THREE.Mesh(new THREE.BufferGeometry(), m.material); t.geometry.setAttribute('position', P); t.geometry.boundingSphere = g.boundingSphere; t.matrixWorld.copy(m.matrixWorld);
{I}    O.forEach((o, r) => { if (!L[r]) return; t.geometry.setIndex(L[r]); rc.set(o, dn); t.raycast(rc, hits[r]); }); }
{I}  return hits.map(h => h.sort((a, b) => a.distance - b.distance)[0]); };
"""
b = 'masters/v25.0/parts/b_build4.js'
rep(b, ("""      const onBook = (m) => {
""", FALL.replace('{I}', '      ') + """      const onBook = (m) => {
"""),
    ("""pos = g.attributes.position, rc = new THREE.Raycaster();
        const meshes = []; m.traverse(c => { if (c.isMesh) meshes.push(c); });
        const o = new THREE.Vector3(), dn = new THREE.Vector3(0, -1, 0);
        for (let i = 0; i < pos.count; i++) {
          o.set(-pos.getX(i), 0.3, pos.getY(i)); bk.localToWorld(o); rc.set(o, dn);   // the plane's (x, y) is the book's (-x, z)
          const hit = rc.intersectObjects(meshes, false)[0];
          pos.setZ(i, (hit ? bk.worldToLocal(hit.point).y : 0.04) + 0.0015 - pg.position.y);
        }
""", """pos = g.attributes.position;
        const meshes = []; m.traverse(c => { if (c.isMesh) meshes.push(c); });
        const O = Array.from({ length: pos.count }, (_, i) => bk.localToWorld(new THREE.Vector3(-pos.getX(i), 0.3, pos.getY(i))));   // the plane's (x, y) is the book's (-x, z)
        fallOn(meshes, O).forEach((hit, i) => pos.setZ(i, (hit ? bk.worldToLocal(hit.point).y : 0.04) + 0.0015 - pg.position.y));
"""))
c = 'masters/v26.0/parts/c_zfx.js'
rep(c, ("""          const g = new THREE.PlaneGeometry(0.42, 0.28, 48, 8), pos = g.attributes.position, rc = new THREE.Raycaster(), meshes = []; m.traverse(q => { if (q.isMesh) meshes.push(q); });
          const o = new THREE.Vector3(), dn = new THREE.Vector3(0, -1, 0);
          for (let i = 0; i < pos.count; i++) { o.set(-pos.getX(i), 0.3, pos.getY(i)); bk.localToWorld(o); rc.set(o, dn);      // (the plane's (x, y) is the book's (-x, z))
            const hit = rc.intersectObjects(meshes, false)[0]; pos.setZ(i, (hit ? bk.worldToLocal(hit.point).y : 0.04) + 0.0015 - pg.position.y); }
""", FALL.replace('{I}', '          ') + """          const g = new THREE.PlaneGeometry(0.42, 0.28, 48, 8), pos = g.attributes.position, meshes = []; m.traverse(q => { if (q.isMesh) meshes.push(q); });
          const O = Array.from({ length: pos.count }, (_, i) => bk.localToWorld(new THREE.Vector3(-pos.getX(i), 0.3, pos.getY(i))));      // (the plane's (x, y) is the book's (-x, z))
          fallOn(meshes, O).forEach((hit, i) => pos.setZ(i, (hit ? bk.worldToLocal(hit.point).y : 0.04) + 0.0015 - pg.position.y));
"""))
