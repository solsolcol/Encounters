const out = [], v = new THREE.Vector3(), bone = (P, re) => { let h = null; P.model.traverse(o => { if (o.isBone && re.test(o.name)) h = o; }); return h; };
const skins = (P) => { const L = []; P.group.traverse(o => { if (o.isSkinnedMesh) L.push(o); }); let best = null; for (const m of L) if (!best || m.geometry.attributes.position.count < best.geometry.attributes.position.count) best = m; return best; };
let done = false;
await PLAY('trance', (t) => { if (done || t < 17.0) return; done = true; const P = spirits.oppress, m = skins(P), n = m.geometry.attributes.position.count;
  for (let s = 1.6; s < 5.4; s += 0.2) { pose(P, 'cry', s); P.group.updateMatrixWorld(true); let inn = 0, k = 0; for (let i = 0; i < n; i += 9) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); const [x, y, ok] = NDC(v.x, v.y, v.z); k++; if (ok && Math.abs(x) < 1 && Math.abs(y) < 0.75) inn++; }
    out.push(s.toFixed(1) + ' head ' + NDC(bone(P, /head$/i)).slice(0, 2) + ' | L hand ' + NDC(bone(P, /left.?hand$/i)).slice(0, 2) + ' | R hand ' + NDC(bone(P, /right.?hand$/i)).slice(0, 2) + ' | in the picture ' + (inn / k).toFixed(2)); } }, 16.9, 17.2);
return out.join('\n');
