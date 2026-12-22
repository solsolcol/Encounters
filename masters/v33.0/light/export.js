/* export.js (v33.0, R69/R72, 22 Dec 2026: the hotel lit for real) · run inside the lab (tools/probes/lab.mjs): every drawn triangle of one place, in
   the world's metres, with its paint's own average colour, for the light's baker (bake.cpp). BOX = [x0,y0,z0,x1,y1,z1]; GROUPS = the groups' names.
   Answers base64 of: u32 nMat, u32 nTri, then nMat x 8 f32 (r g b linear, opacity, er eg eb, side), then nTri x (9 f32 + u32 mat); and the names */
const BOX = __BOX__, NAMES = __NAMES__, THREE = T;
const sc = E.scene, box = new THREE.Box3(new THREE.Vector3(BOX[0], BOX[1], BOX[2]), new THREE.Vector3(BOX[3], BOX[4], BOX[5]));
const avg = new Map(), cv = document.createElement('canvas'); cv.width = cv.height = 16; const cx = cv.getContext('2d', { willReadFrequently: true });
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
function avgOf(tx) { if (!tx || !tx.image) return [1, 1, 1, 1]; if (avg.has(tx.uuid)) return avg.get(tx.uuid); let r = [0.5, 0.5, 0.5, 1];
  try { cx.clearRect(0, 0, 16, 16); cx.drawImage(tx.image, 0, 0, 16, 16); const d = cx.getImageData(0, 0, 16, 16).data; let a = [0, 0, 0, 0]; for (let i = 0; i < d.length; i += 4) { const k = d[i + 3] / 255; a[0] += lin(d[i]) * k; a[1] += lin(d[i + 1]) * k; a[2] += lin(d[i + 2]) * k; a[3] += k; } r = [a[0] / Math.max(a[3], 1e-6), a[1] / Math.max(a[3], 1e-6), a[2] / Math.max(a[3], 1e-6), a[3] / 256]; } catch (e) { r = [0.5, 0.5, 0.5, 1]; }
  avg.set(tx.uuid, r); return r; }
const mats = [], names = [], mi = new Map(), tris = [];
function matOf(m, mesh) { if (mi.has(m.uuid)) return mi.get(m.uuid); const a = avgOf(m.map), c = m.color || { r: 1, g: 1, b: 1 }, e = m.emissive || { r: 0, g: 0, b: 0 }, ei = m.emissiveIntensity == null ? 1 : m.emissiveIntensity, ea = m.emissiveMap ? avgOf(m.emissiveMap) : [1, 1, 1, 1];
  mats.push([c.r * a[0], c.g * a[1], c.b * a[2], m.transparent ? m.opacity : 1, e.r * ei * ea[0], e.g * ei * ea[1], e.b * ei * ea[2], m.side]); names.push([m.name || '', mesh.name || '', m.type, m.color ? m.color.getHexString() : '', m.emissive ? m.emissive.getHexString() + '*' + ei : '', m.metalness == null ? -1 : m.metalness]); mi.set(m.uuid, mats.length - 1); return mats.length - 1; }
const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], bb = new THREE.Box3(), skip = {};
function walk(o) { if (o.visible === false) return; if (o.isMesh && !o.isSkinnedMesh && o.geometry && o.geometry.attributes.position) { const ms = [].concat(o.material), g = o.geometry, pos = g.attributes.position, ix = g.index;
    const bad = ms.every(m => m.isMeshBasicMaterial || m.isShaderMaterial && !m.userData.rlKeep || (m.transparent && m.opacity < 0.6) || m.blending === THREE.AdditiveBlending || m.colorWrite === false);
    o.updateWorldMatrix(true, false); if (!g.boundingBox) g.computeBoundingBox(); bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
    if (bad) { if (bb.intersectsBox(box)) { const k = (o.name || '?') + '|' + ms[0].type; skip[k] = (skip[k] || 0) + 1; } }
    else if (o.isInstancedMesh || bb.intersectsBox(box)) { const n = ix ? ix.count : pos.count, M = new THREE.Matrix4(), I = new THREE.Matrix4(), cnt = o.isInstancedMesh ? o.count : 1, gr = g.groups && g.groups.length && ms.length > 1 ? g.groups : null;
      for (let q = 0; q < cnt; q++) { M.copy(o.matrixWorld); if (o.isInstancedMesh) { o.getMatrixAt(q, I); M.multiply(I); }
        for (let i = 0; i < n; i += 3) { for (let k = 0; k < 3; k++) { v[k].fromBufferAttribute(pos, ix ? ix.getX(i + k) : i + k).applyMatrix4(M); }
          if (Math.max(v[0].x, v[1].x, v[2].x) < BOX[0] || Math.min(v[0].x, v[1].x, v[2].x) > BOX[3] || Math.max(v[0].z, v[1].z, v[2].z) < BOX[2] || Math.min(v[0].z, v[1].z, v[2].z) > BOX[5] || Math.max(v[0].y, v[1].y, v[2].y) < BOX[1] || Math.min(v[0].y, v[1].y, v[2].y) > BOX[4]) continue;
          let mm = ms[0]; if (gr) for (const w of gr) if (i >= w.start && i < w.start + w.count) mm = ms[w.materialIndex] || mm;
          tris.push(v[0].x, v[0].y, v[0].z, v[1].x, v[1].y, v[1].z, v[2].x, v[2].y, v[2].z, matOf(mm, o)); } } } }
  for (const c of o.children) walk(c); }
for (const n of NAMES) { const g = sc.getObjectByName(n); if (g) for (const c of g.children) walk(c); }
const nT = tris.length / 10, buf = new ArrayBuffer(8 + mats.length * 32 + nT * 40), dv = new DataView(buf); dv.setUint32(0, mats.length, true); dv.setUint32(4, nT, true); let o = 8;
for (const m of mats) for (const x of m) { dv.setFloat32(o, x, true); o += 4; } for (let i = 0; i < nT; i++) { for (let k = 0; k < 9; k++) { dv.setFloat32(o, tris[i * 10 + k], true); o += 4; } dv.setUint32(o, tris[i * 10 + 9], true); o += 4; }
const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
return { b64: btoa(s), names, nT, skip };
