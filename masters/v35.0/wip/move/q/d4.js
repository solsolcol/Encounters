/* the shot on the altar: when it is seen, where she, the bowl and the tablet's stand are in the picture, and how near her skin is to the altar's cloth */
const out = [], v = new THREE.Vector3(), P = cast.aunt; let first = true;
const plate = () => { const im = hin.many.w3htabletstand, r = []; for (const m of im) { const g = m.geometry, pos = g.attributes.position, M = new THREE.Matrix4(); m.getMatrixAt(0, M); M.premultiply(m.matrixWorld); for (let i = 0; i < pos.count; i += 7) { v.fromBufferAttribute(pos, i).applyMatrix4(M); r.push(v.clone()); } } return r; };
await PLAY('endA', (t, W) => {
  const Q = plate(), top = Q.filter(q => q.y > 1.4), pole = Q.filter(q => q.y < 1.2 && q.y > 0.7), foot = Q.filter(q => q.y < 0.6);
  const ext = (L) => { let a = 9, b = -9, c = 9, d = -9, n = 0; for (const q of L) { const [x, y, ok] = NDC(q.x, q.y, q.z); if (!ok) continue; n++; a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return n ? [a, b, c, d].map(z => z.toFixed(2)).join(' ') : '-'; };
  const wext = (L) => { let a = [9e9, 9e9, 9e9], b = [-9e9, -9e9, -9e9]; for (const q of L) { a = [Math.min(a[0], q.x), Math.min(a[1], q.y), Math.min(a[2], q.z)]; b = [Math.max(b[0], q.x), Math.max(b[1], q.y), Math.max(b[2], q.z)]; } return a.map(z => z.toFixed(2)) + ' to ' + b.map(z => z.toFixed(2)); };
  if (first) { first = false; out.push('plate in the world ' + wext(top) + ' | pole ' + wext(pole) + ' | foot ' + wext(foot)); }
  let hd = null; P.model.traverse(o => { if (o.isBone && /head$/i.test(o.name)) hd = o; });
  if (Math.round(t * 30) % 6 === 0) out.push(t.toFixed(2) + ' yaw ' + YAW() + ' fov ' + camera.fov.toFixed(1) + ' | bowl ' + NDC(TABLE_BAI[0], TABLE_BAI[1] + 0.1, TABLE_BAI[2]) + ' | head ' + (hd ? NDC(hd) : '') + ' | plate ' + ext(top) + ' | pole ' + ext(pole));
}, 88.2, 92);
return out.join('\n');
