export async function make(THREE, kit) {
  const gl = await kit.load('/assets/fbosling.glb'); let src = null; gl.scene.traverse(o => { if (o.isMesh) src = o; });
  const P = src.geometry.attributes.position, I = src.geometry.index; const K = 1.74 / 65534; const raw = P.array ? P.array : P.data.array, st = P.data ? P.data.stride : P.itemSize, of = P.offset || 0;
  const at = (i, c) => raw[i * st + of + c]; const inn = (i) => { const x = at(i, 0) * K, y = at(i, 1) * K + 0.87, z = at(i, 2) * K; return Math.abs(x) < 0.215 && y > 0.90 && y < 1.53 && z < -0.105; };
  const keep = []; for (let t = 0; t < I.count; t += 3) { const a = I.getX(t), b = I.getX(t + 1), c = I.getX(t + 2); if (inn(a) && inn(b) && inn(c)) keep.push(a, b, c); }
  const g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) if (src.geometry.attributes[k]) g.setAttribute(k, src.geometry.attributes[k]); g.setIndex(keep); console.log('pack triangles', keep.length / 3, 'normalized', P.normalized, 'type', raw.constructor.name, st);
  const m = src.material.clone(); m.side = THREE.DoubleSide; const mesh = new THREE.Mesh(g, m); const sc = P.normalized ? K * 32767 : K; mesh.scale.setScalar(sc); mesh.position.y = 0; mesh.castShadow = mesh.receiveShadow = true;
  const root = new THREE.Group(); root.add(mesh); mesh.position.y = -0.33; const fl = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshStandardMaterial({ color: 0x5a5040 })); fl.rotation.x = -Math.PI / 2; fl.position.y = -0.27; fl.receiveShadow = true; root.add(fl);
  return { root, views: { back: { eye: [0, 0.35, -1.6], at: [0, 0, -0.2], fov: 30 }, side: { eye: [-1.5, 0.3, -0.7], at: [0, 0, -0.2], fov: 30 }, inside: { eye: [0.5, 0.35, 1.4], at: [0, 0, -0.2], fov: 30 }, over: { eye: [-0.7, 1.3, -1.0], at: [0, 0, -0.2], fov: 30 } } };
}
