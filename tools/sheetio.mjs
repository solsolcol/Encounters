/* v33.0: a model's BASE COLOUR SHEET out and back, nothing else touched (tools/paintmend.py mends it between the two).
     node tools/sheetio.mjs get <in.glb> <out-image>          its base colour image's own bytes (prints the mime and size)
     node tools/sheetio.mjs put <in.glb> <image> <out.glb>    the same model with that image as its base colour sheet
   A model whose primitives share one sheet has that one replaced; one with several base colour sheets is refused (name
   it first). The written file is the input's every other byte: meshes, skin, takes, the other maps. */
import fs from 'node:fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const [cmd, inp, a, b] = process.argv.slice(2);
if (!['get', 'put'].includes(cmd) || !inp || !a || (cmd === 'put' && !b)) { console.log('usage: get <in.glb> <out-image> | put <in.glb> <image> <out.glb>'); process.exit(2); }
const doc = await io.read(inp);
const sheets = [...new Set(doc.getRoot().listMaterials().map(m => m.getBaseColorTexture()).filter(Boolean))];
if (sheets.length !== 1) { console.log(`refused: ${sheets.length} base colour sheets in ${inp}`); process.exit(1); }
const t = sheets[0];
if (cmd === 'get') { fs.writeFileSync(a, Buffer.from(t.getImage())); console.log(t.getMimeType(), JSON.stringify(t.getSize()), t.getImage().length, 'bytes ->', a); }
else {
  const img = fs.readFileSync(a), mime = a.endsWith('.png') ? 'image/png' : a.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
  t.setImage(new Uint8Array(img)); t.setMimeType(mime);
  await io.write(b + '.new.glb', doc); fs.renameSync(b + '.new.glb', b);
  console.log('wrote', b, 'with', a, `(${mime}, ${img.length} bytes)`);
}
