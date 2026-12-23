import { createRequire } from 'node:module'; const require = createRequire('/home/user/Encounters/package.json');
const { NodeIO } = require('@gltf-transform/core'), { ALL_EXTENSIONS } = require('@gltf-transform/extensions'), { MeshoptDecoder } = require('meshoptimizer'); const sharp = require('sharp');
await MeshoptDecoder.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
let all = 0; for (const f of process.argv.slice(2)) { const d = await io.read('/home/user/Encounters/assets/' + f + '.glb'); let mb = 0; const out = [];
  for (const m of d.getRoot().listMaterials()) for (const [n, t] of [['base', m.getBaseColorTexture()], ['mr', m.getMetallicRoughnessTexture()], ['nor', m.getNormalTexture()], ['em', m.getEmissiveTexture()], ['ao', m.getOcclusionTexture()]]) if (t) { const q = await sharp(Buffer.from(t.getImage())).metadata(); mb += q.width * q.height * 4 * 4 / 3 / 1048576; out.push(n + ' ' + q.width + 'x' + q.height + ' ' + (t.getImage().length / 1024 | 0) + 'KB'); }
  all += mb; console.log(f.padEnd(12), mb.toFixed(1) + ' MB on the chip', out.join(', ')); } console.log('all', all.toFixed(0), 'MB');
