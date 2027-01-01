/* wheels.mjs · WHAT DRIVES TURNS ITS WHEELS (31 Dec 2026, Chad's R387, with the pickup of episode 4 chapter 1's opening ringed: "Do you know the wheels dont move when the car is moving"). No vehicle of the older chapters ever turned them: a model came as one body, and was slid along the road. Which triangles of a file are its wheels is said by where its axles stand and how big its wheels are
   (wheels.json, measured off the files: tools/axles.mjs); they are cut out of the body once, by the list of triangles alone (the points stay where they are and are shared, nothing is copied), and each axle turns about itself as far as the vehicle has gone over the ground, forward or back. A parked one is left whole.
     ctx.props.roll(model, 'e4pickup')                          the model as it was put in the world, its own paint already on it; call it where it lands, under the curtain
     ctx.props.roll(model, 'e4sedanfar', { way: () => metres })  where the road is moved and not the car: how far it has gone, as its chapter knows it
   How far is read as each picture is drawn, off where the vehicle stands then: no clock, nothing for a film to call, right after a seek or a skip. At speed a wheel turns no more than half a radian a picture: faster, five spokes seem to run backwards, as they do in old westerns. The motion check (tools/filmcheck, kind `wheel`) reads every film for a vehicle that goes and is not here */
import TABLE from './wheels.json';
export const WHEELED = TABLE;
export function wheelsLib(THREE, keep = (x) => x) {
  const cuts = new WeakMap(), live = [];
  function split(g, key, W, R) {
    let byKey = cuts.get(g); if (!byKey) cuts.set(g, byKey = new Map()); const k0 = key + ':' + Array.from(R.elements, (v) => v.toFixed(3)).join(); if (byKey.has(k0)) return byKey.get(k0);
    const p = g.attributes.position, ix = g.index, n = p.count, own = new Int8Array(n), v = new THREE.Vector3(), L = W.long === 'x' ? 'x' : 'z', S = L === 'x' ? 'z' : 'x';
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i).applyMatrix4(R); const s = Math.abs(v[S]), pad = W.pad || [0.045, 0.06]; for (let a = 0; a < W.axles.length; a++) { const A = W.axles[a]; if (s >= A.x[0] - pad[0] && s <= A.x[1] + pad[1] && Math.hypot(v[L] - A.at, v.y - (W.y || 0) - A.r) <= (W.rim ? A.r * W.rim : A.r * 1.015 + 0.004)) { own[i] = a + 1; break; } } }
    const body = [], ax = W.axles.map(() => []), m = Math.min(ix.count, g.drawRange.count === Infinity ? ix.count : g.drawRange.start + g.drawRange.count);
    for (let i = g.drawRange.start; i + 2 < m; i += 3) { const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2), o = own[a] && own[a] === own[b] && own[a] === own[c] ? own[a] : 0; (o ? ax[o - 1] : body).push(a, b, c); }
    const made = (list) => { if (!list.length) return null; const q = keep(new THREE.BufferGeometry()); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(list) : new Uint16Array(list), 1)); if (!g.boundingSphere) g.computeBoundingSphere(); q.boundingSphere = g.boundingSphere.clone(); if (g.boundingBox) q.boundingBox = g.boundingBox.clone(); return q; };
    const r = ax.some(l => l.length) ? { body: made(body), none: body.length ? null : made([0, 0, 0]), ax: ax.map(made) } : null; byKey.set(k0, r); return r;
  }
  function roll(root, key, { way = null, only = null } = {}) {
    const W = TABLE[key]; if (!root || !W || root.userData.rolls) return root; root.updateWorldMatrix(true, true);
    const inv = root.matrixWorld.clone().invert(), rec = { root, key, gone: 0, last: null, was: null }, meshes = []; root.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && !(o.isInstancedMesh && o.count !== 1) && (!only || only(o)) && o.geometry && o.geometry.index && !(o.geometry.groups && o.geometry.groups.length)) meshes.push(o); });
    const L = W.long === 'x' ? 0 : 2, dir = new THREE.Vector3(), at = new THREE.Vector3(), T = new THREE.Matrix4(), Q = new THREE.Matrix4(); let scale = 1;
    const step = () => { const e = root.matrixWorld.elements; dir.set(e[L * 4], e[L * 4 + 1], e[L * 4 + 2]); scale = dir.length() || 1; dir.divideScalar(scale); let d = 0;
      if (way) { const w = way(); if (rec.was !== null) d = w - rec.was; rec.was = w; } else { at.set(e[12], e[13], e[14]); if (!rec.last) rec.last = at.clone(); else { const f = at.distanceTo(rec.last); d = f > 3 ? 0 : (at.x - rec.last.x) * dir.x + (at.y - rec.last.y) * dir.y + (at.z - rec.last.z) * dir.z; rec.last.copy(at); } }
      if (d) { const top = 0.5 * W.axles[0].r * scale; rec.gone += Math.max(-top, Math.min(top, d)); } };
    let any = 0; for (const m of meshes) { const R = inv.clone().multiply(m.matrixWorld), I1 = m.isInstancedMesh ? new THREE.Matrix4().fromArray(m.userData.one || m.instanceMatrix.array) : null, c = split(m.geometry, key, W, I1 ? R.clone().multiply(I1) : R); if (!c) continue;      /* (one of a free model, laid by ctx.props.dress: the same kind of drawing, one of it. Its wheels are drawn so too: another kind would be made ready for the chip once more. `only`: which of the things under the root are the vehicle) */ const back = R.clone().invert(); const his = m.onBeforeRender; m.geometry = c.body || c.none;
      c.ax.forEach((g, i) => { if (!g) return; const A = W.axles[i], a = I1 ? keep(new THREE.InstancedMesh(g, m.material, 1)) : new THREE.Mesh(g, m.material), to = new THREE.Matrix4(), home = new THREE.Matrix4(); a.name = 'wheels'; a.userData.wheel = key; if (I1) { a.setMatrixAt(0, I1); a.instanceMatrix.needsUpdate = true; a.boundingSphere = m.boundingSphere; } a.castShadow = m.castShadow; a.receiveShadow = m.receiveShadow; a.renderOrder = m.renderOrder; a.layers.mask = m.layers.mask; a.frustumCulled = m.frustumCulled; a.matrixAutoUpdate = false; m.add(a); any++;
        to.makeTranslation(L === 0 ? A.at : 0, (W.y || 0) + A.r, L === 0 ? 0 : A.at); home.copy(to).invert();
        a.onBeforeRender = (...q9) => { if (his) his.apply(m, q9); step(); const th = rec.gone / (A.r * scale); if (L === 0) T.makeRotationZ(-th); else T.makeRotationX(th); Q.copy(to).multiply(T).multiply(home).multiply(R).premultiply(back); a.matrixWorld.multiplyMatrices(m.matrixWorld, Q); }; }); }
    if (any) { root.userData.rolls = 1; live.push(rec); } else console.warn('wheels: nothing of ' + key + ' is a wheel'); return root;
  }
  return { roll, told: () => live.map(r => ({ key: r.key, gone: +r.gone.toFixed(2) })), clear() { live.length = 0; } };
}
