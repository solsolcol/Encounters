/* where the tablet's stand is in the picture once it is put aside */
const out = [], v = new THREE.Vector3(); 
await PLAY('endA', (t) => { if (Math.round(t * 30) % 6) return; let a = 9, b = -9, c = 9, d = -9, n = 0; for (const m of hin.many.w3htabletstand) { m.updateMatrixWorld(true); const pos = m.geometry.attributes.position, M = new THREE.Matrix4(); m.getMatrixAt(0, M); M.premultiply(m.matrixWorld); for (let i = 0; i < pos.count; i += 7) { v.fromBufferAttribute(pos, i).applyMatrix4(M); const [x, y, ok] = NDC(v.x, v.y, v.z); if (!ok) continue; n++; a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } }
  out.push(t.toFixed(2) + ' the stand ' + [a, b, c, d].map(x => x.toFixed(2)).join(' ') + ' at ' + hin.many.w3htabletstand[0].position.toArray().map(x => x.toFixed(2))); }, 88.2, 90.8);
return out.join('\n');
