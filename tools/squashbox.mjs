/* v31.0 (E5C3, 10 Dec 2026) · A PIECE OF A MODEL LAID FLAT: every point inside a box (the model's own metres, as prepared)
   is brought down to the height Y, so what stood there becomes a flat patch at Y and the surface stays closed (a piece cut
   out of a generated shell leaves a hole into its inside; laid flat it leaves none). Chad, R6 of docs/V31.0-E5C3-PLAN.md:
   "I think inside the spirit house, the statue should not look like the buddha, it should look more like a nang kwak or
   something similar": the seated figure Meshy made in the spirit house's niche is laid flat onto its plinth's foot, and his
   own Nang Kwak (e4nangkwak) is seated on it by the chapter.
     node tools/squashbox.mjs <in.glb> <out.glb> x0 x1 y0 y1 z0 z1 Y
   Every other point, triangle, attribute, sheet and extension is kept as it was (the file written with the extensions it
   was read with: meshopt, quantised). Prints how many points it moved and the box's own count before, so a box that
   caught nothing (or too much) is seen. */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
const [IN, OUT, ...R] = process.argv.slice(2);
const [x0, x1, y0, y1, z0, z1, Y] = R.map(Number);
if (!IN || !OUT || R.length !== 7 || R.map(Number).some(v => !Number.isFinite(v))) {
  console.error('usage: node tools/squashbox.mjs <in.glb> <out.glb> x0 x1 y0 y1 z0 z1 Y'); process.exit(2); }
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(IN);
let moved = 0, total = 0;
for (const node of doc.getRoot().listNodes()) {
  const mesh = node.getMesh(); if (!mesh) continue;
  /* (a prepared file is quantised: its mesh node carries the scale and offset that give the points their metres; a node
     that also turns them is refused, the box being in metres along the model's own axes) */
  const M = node.getWorldMatrix();
  if ([1, 2, 3, 4, 6, 7, 8, 9, 11].some(i => Math.abs(M[i]) > 1e-9)) { console.error('squashbox: a mesh node turns its points (' + node.getName() + '): bake it first'); process.exit(3); }
  for (const prim of mesh.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'); if (!pos) continue;
    const v = [0, 0, 0], yq = (Y - M[13]) / M[5];
    for (let i = 0; i < pos.getCount(); i++) { total++; pos.getElement(i, v);
      const x = M[0] * v[0] + M[12], y = M[5] * v[1] + M[13], z = M[10] * v[2] + M[14];
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1 && z >= z0 && z <= z1) { v[1] = yq; pos.setElement(i, v); moved++; } }
  }
}
await io.write(OUT, doc);
console.log(`squashbox ${OUT}: ${moved} of ${total} points laid at y ${Y} (box x ${x0}..${x1}, y ${y0}..${y1}, z ${z0}..${z1})`);
if (!moved) process.exit(4);
