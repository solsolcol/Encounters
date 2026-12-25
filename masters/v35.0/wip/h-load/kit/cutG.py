# cutG.py <tree> : THE STREET'S PEOPLE SET ON THE GROUND WITHOUT THEIR WHOLE FAMILY ASKED FOR ITS PLACE AT EVERY POINT, number for number
from cutlib import *
import os
for p in [q for q in ('masters/v33.0/parts/b_worldx_life.js','src/chapters/e5/e5c5.js') if os.path.exists(R+q)]:
    s=get(p)
    s=rep(s,"""      const mesh = X.near[0], P = mesh.geometry.attributes.position, v = lfv(0), h = lfv(1); let lo = Infinity, n = 0; X.g.updateWorldMatrix(true, true); X.hips.getWorldPosition(h); X.g.worldToLocal(h);
      for (let i = 0; i < P.count; i += 2) { const py = P.getY(i) * 0.5 + 0.5; if (what === 'feet' ? py > 0.06 : (py < 0.36 || py > 0.56)) continue; mesh.getVertexPosition(i, v); mesh.localToWorld(v); X.g.worldToLocal(v);
""","""      const mesh = X.near[0], P = mesh.geometry.attributes.position, v = lfv(0), h = lfv(1); let lo = Infinity, n = 0; X.g.updateWorldMatrix(true, true); X.hips.getWorldPosition(h); X.g.worldToLocal(h);
      /* (24 Dec 2026, the wait before the opening measured: a second and more of it at a mid phone's speed was here. At every point three's localToWorld and worldToLocal ask every parent up to the world for its place again and turn a matrix over: asked once, for all of them, the same steps by the same numbers) */
      mesh.updateWorldMatrix(true, false); X.g.updateWorldMatrix(true, false); const MW = mesh.matrixWorld, GI = new THREE.Matrix4().copy(X.g.matrixWorld).invert(), SM = FASTSKIN ? skinMats(mesh) : null;
      for (let i = 0; i < P.count; i += 2) { const py = P.getY(i) * 0.5 + 0.5; if (what === 'feet' ? py > 0.06 : (py < 0.36 || py > 0.56)) continue; if (SM) skinVertex(mesh, i, v, SM); else mesh.getVertexPosition(i, v); v.applyMatrix4(MW); v.applyMatrix4(GI);
""")
    s=rep(s,"""pos = new Float32Array(P.count * 3), v = V(0, 0, 0); for (let i = 0; i < P.count; i++) { mesh.getVertexPosition(i, v); mesh.localToWorld(v); pos.set([v.x, v.y, v.z], i * 3); }""","""pos = new Float32Array(P.count * 3), v = V(0, 0, 0); mesh.updateWorldMatrix(true, false); const SM = FASTSKIN ? skinMats(mesh) : null; for (let i = 0; i < P.count; i++) { if (SM) skinVertex(mesh, i, v, SM); else mesh.getVertexPosition(i, v); v.applyMatrix4(mesh.matrixWorld); pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z; }""")
    put(p,s)
print('G laid')
