/* v30.0 (E5C2 THINGS): the see-through materials of a made thing, set by NAME after tools/prepmeshy.mjs (which makes
   every material opaque): `glass` (a tumbler, the jar on the shelf), `water`, `acrylic` (a case), `screen` (the till's,
   left opaque: the chapter lays its glow on it). Each gets a faint tint, alpha-blended, smooth, not metal; the game draws
   these with depthWrite off (e4c1's mGlass rule, as e5c1's w51glass). A thing with none of these names is left as it is.
     node masters/v30.0/props/code/mats.mjs <file.glb> */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { dequantize, meshopt, clearNodeTransform } from '@gltf-transform/functions';
import fs from 'fs';
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const F = process.argv[2]; const d = await io.read(F); let n = 0;
const LOOK = { glass: [0.86, 0.92, 0.94, 0.14, 0.05], water: [0.72, 0.84, 0.88, 0.12, 0.02], acrylic: [0.93, 0.95, 0.95, 0.16, 0.04] };
for (const m of d.getRoot().listMaterials()) {
  const k = Object.keys(LOOK).find(k => m.getName().startsWith(k)); if (!k) continue;
  const [r, g, b, a, rough] = LOOK[k];
  m.setBaseColorTexture(null).setMetallicRoughnessTexture(null).setBaseColorFactor([r, g, b, a]).setAlphaMode('BLEND')
   .setMetallicFactor(0).setRoughnessFactor(rough).setDoubleSided(false); n++;
}
/* AXIS=r (a round thing with a handle or a spoon to one side, the cup and the saucer): prepmeshy centres the BOX, so the
   round body's own axis stands off the origin; the thing is moved along x so its body's axis is on the origin (the
   body's far edge at x = -r). The ground and every other number are untouched. */
let moved = 0;
if (process.env.AXIS) { const r = Number(process.env.AXIS); await d.transform(dequantize()); for (const nd of d.getRoot().listNodes()) if (nd.getMesh()) clearNodeTransform(nd);
  let lo = Infinity; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const a = p.getAttribute('POSITION').getArray(); for (let i = 0; i < a.length; i += 3) lo = Math.min(lo, a[i]); }
  moved = -r - lo;
  for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const acc = p.getAttribute('POSITION'), a = acc.getArray().slice(); for (let i = 0; i < a.length; i += 3) a[i] += moved; acc.setArray(a); }
  await d.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' })); console.log(`  AXIS: moved ${moved.toFixed(4)} m along x (the body's axis on the origin)`); }
if (n || moved) { const tmp = F.replace(/\.glb$/, '.writing.glb'); await io.write(tmp, d); fs.renameSync(tmp, F); console.log(`  MATS: ${n} see-through`); }
