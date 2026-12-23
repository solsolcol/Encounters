import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
for (const f of process.argv.slice(2)) {
  const d = await io.read(f); const root = d.getRoot(); let tris = 0; const out = { f: f.split('/').pop(), nodes: [] };
  for (const n of root.listNodes()) { const m = n.getMesh(); if (!m) continue; for (const p of m.listPrimitives()) { const idx = p.getIndices(), pos = p.getAttribute('POSITION'); const t = (idx ? idx.getCount() : pos.getCount()) / 3; tris += t;
      const mn = [9e9, 9e9, 9e9], mx = [-9e9, -9e9, -9e9], lo = [0, 0, 0, 9e9, -9e9, 9e9, -9e9], hi = [0, 0, 0], v = [0, 0, 0]; const sc = n.getWorldScale(), tr = n.getWorldTranslation();
      for (let i = 0; i < pos.getCount(); i++) { pos.getElement(i, v); for (let k = 0; k < 3; k++) { v[k] = v[k] * sc[k] + tr[k]; if (v[k] < mn[k]) mn[k] = v[k]; if (v[k] > mx[k]) mx[k] = v[k]; } }
      const y0 = mn[1];
      for (let i = 0; i < pos.getCount(); i++) { pos.getElement(i, v); for (let k = 0; k < 3; k++) v[k] = v[k] * sc[k] + tr[k]; if (v[1] < y0 + 0.3) { lo[0] += v[0]; lo[1] += v[2]; lo[2]++; lo[3] = Math.min(lo[3], v[0]); lo[4] = Math.max(lo[4], v[0]); lo[5] = Math.min(lo[5], v[2]); lo[6] = Math.max(lo[6], v[2]); } }
      out.nodes.push({ node: n.getName(), tris: t, box: [mn.map(x => +x.toFixed(3)), mx.map(x => +x.toFixed(3))], lowSlab: lo[2] ? { n: lo[2], cx: +(lo[0] / lo[2]).toFixed(3), cz: +(lo[1] / lo[2]).toFixed(3), x: [+lo[3].toFixed(3), +lo[4].toFixed(3)], z: [+lo[5].toFixed(3), +lo[6].toFixed(3)] } : null }); } }
  out.tris = tris; console.log(JSON.stringify(out));
}
