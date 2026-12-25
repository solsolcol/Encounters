import { NodeIO } from '/home/user/deps/node_modules/@gltf-transform/core/dist/index.js';
import * as EX from '/home/user/deps/node_modules/@gltf-transform/extensions/dist/index.js';
import { MeshoptDecoder } from '/home/user/deps/node_modules/meshoptimizer/index.js'; import fs from 'node:fs';
await MeshoptDecoder.ready; const io = new NodeIO().registerExtensions(EX.ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
for (const f of process.argv.slice(2)) { const d = await io.read('/home/user/Encounters/assets/' + f + '.glb'); d.getRoot().listTextures().forEach((t, i) => { fs.writeFileSync('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/' + f + i + (/png/.test(t.getMimeType()) ? '.png' : /webp/.test(t.getMimeType()) ? '.webp' : '.jpg'), t.getImage()); console.log(f, i, t.getName(), t.getMimeType(), (t.getSize() || []).join('x')); }); }
