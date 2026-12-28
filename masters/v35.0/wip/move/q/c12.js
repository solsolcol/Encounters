/* the ring of the lost ones: how much of her face each way leaves clear, how much of each of the seven is in the picture, how near the wall the sixth comes */
const out = [], v = new THREE.Vector3(), headOf0 = (P) => { let h = null; P.model.traverse(o => { if (o.isBone && /head$/i.test(o.name)) h = o; }); return h; };
const skins = (P) => { const L = []; P.group.traverse(o => { if (o.isSkinnedMesh) L.push(o); }); let best = null; for (const m of L) if (!best || m.geometry.attributes.position.count < best.geometry.attributes.position.count) best = m; return best; };
const pts = (P, st) => { const m = skins(P), n = m.geometry.attributes.position.count, r = []; m.updateMatrixWorld(true); for (let i = 0; i < n; i += Math.max(1, Math.floor(n / st))) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); r.push(v.clone()); } return r; };
const was = LOST_RING.map(r => r.slice());
const W0 = {
  now: was,
  a: [[0.36, -0.24], [-0.70, 0.18], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [-0.54, -0.34], [-0.20, 0.50]],
  b: [[0.36, -0.24], [-0.72, 0.24], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [-0.62, -0.22], [-0.20, 0.50]],
  c: [[0.36, -0.24], [-0.64, 0.10], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [-0.60, -0.36], [-0.20, 0.50]],
  d: [[0.36, -0.24], [-0.64, 0.04], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [0.10, -0.52], [-0.20, 0.50]],
  e: [[0.36, -0.24], [-0.64, 0.04], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [0.20, -0.52], [-0.20, 0.50]] };
for (const k in W0) { W0[k].forEach((r, i) => { LOST_RING[i][0] = r[0]; LOST_RING[i][1] = r[1]; });
  const seen = [0, 0, 0, 0, 0, 0, 0], cover = [], by = [0, 0, 0, 0, 0, 0, 0]; let n = 0, minZ = 9;
  await PLAY('lost', (t) => { if (Math.round(t * 30) % 15 || t > 5.6) return; n++; const h = NDC(headOf0(cast.amma)); const box = [h[0] - 0.2, h[0] + 0.2, h[1] - 0.03, h[1] + 0.16], cells = new Set();
    spirits.wander.forEach((P, i) => { if (!LOST_RING[i] || !P.ready) return; const L = pts(P, 1400); let inn = 0, own = new Set(); for (const q of L) { if (i === 5) minZ = Math.min(minZ, q.z); const [x, y, ok] = NDC(q.x, q.y, q.z); if (ok && Math.abs(x) < 1 && Math.abs(y) < 0.75) inn++; if (ok && x > box[0] && x < box[1] && y > box[2] && y < box[3]) { const c = Math.floor((x - box[0]) / 0.04) + ',' + Math.floor((y - box[2]) / 0.02); cells.add(c); own.add(c); } } seen[i] += inn / L.length; by[i] += own.size; });
    cover.push(+(cells.size / (10 * 9.5)).toFixed(2)); });
  out.push(k + ' | her face under green, each half second: ' + cover.join(' ') + ' | by whom ' + by.map(x => Math.round(x / n)).join(' ') + ' | in the picture ' + seen.map(x => (x / n).toFixed(2)).join(' ') + ' | sixth z from ' + minZ.toFixed(2)); }
was.forEach((r, i) => { LOST_RING[i][0] = r[0]; LOST_RING[i][1] = r[1]; }); return out.join('\n');
