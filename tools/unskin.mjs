/* tools/unskin.mjs (v32.0, 15 Dec 2026: the tracker's CP3.5) A BODY OF THE GAME'S, MADE A PLAIN MODEL AGAIN for Meshy to rig
   (R35 to R37 of episode 5 chapter 1: every body's takes Meshy's own, on its own rig; Meshy keeps a task three days, so a
   body from an older chapter is rigged again from OUR copy of it). The game's file is compressed (meshopt) and quantized,
   with a skin: this decodes it, writes its positions in floats, takes the skin, the joints and every take away and keeps
   its paint, so the file Meshy reads is the mesh as the player sees it standing, in metres.
     node tools/unskin.mjs <in.glb> <out.glb> */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize, prune } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const [inp, out] = process.argv.slice(2);
if (!inp || !out) { console.error('usage: node tools/unskin.mjs <in.glb> <out.glb>'); process.exit(2); }
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(inp);
await doc.transform(dequantize());
const R = doc.getRoot();
for (const a of R.listAnimations()) a.dispose();
let prims = 0;
for (const n of R.listNodes()) { if (n.getSkin()) n.setSkin(null); }
for (const m of R.listMeshes()) for (const p of m.listPrimitives()) { prims++;
  for (const s of ['JOINTS_0', 'WEIGHTS_0', 'JOINTS_1', 'WEIGHTS_1']) { const a = p.getAttribute(s); if (a) { p.setAttribute(s, null); a.dispose(); } } }
for (const s of R.listSkins()) s.dispose();
/* (the mesh's own node stays where it stands; the joints' nodes go with nothing pointing at them) */
for (const n of R.listNodes()) if (!n.getMesh() && n.listChildren().every(c => !c.getMesh()) && !R.listScenes().some(sc => sc.listChildren().includes(n) && n.listChildren().some(c => c.getMesh()))) { if (n.listChildren().length === 0) n.dispose(); }
await doc.transform(prune());
for (const e of doc.getRoot().listExtensionsUsed()) if (/meshopt|quantization/i.test(e.extensionName)) e.dispose();
await io.write(out, doc);
const tri = R.listMeshes().reduce((s, m) => s + m.listPrimitives().reduce((t, p) => t + (p.getIndices() ? p.getIndices().getCount() / 3 : p.getAttribute('POSITION').getCount() / 3), 0), 0);
console.log(`unskin: ${out}: ${prims} primitive(s), ${Math.round(tri)} triangles, ${R.listTextures().length} texture(s), no skin, no takes`);
