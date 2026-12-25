import { NodeIO } from '/home/user/deps/node_modules/@gltf-transform/core/dist/index.js';
import * as EX from '/home/user/deps/node_modules/@gltf-transform/extensions/dist/index.js';
import { MeshoptDecoder } from '/home/user/deps/node_modules/meshoptimizer/index.js';
await MeshoptDecoder.ready; const io = new NodeIO().registerExtensions(EX.ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const d = await io.read('/home/user/Encounters/assets/w55cuts.glb'); const by = {}; for (const n of d.getRoot().listNodes()) { const x = n.getExtras(); if (!x.k) continue; (by[x.k + '|' + x.m + (x.d ? ' depth' : '')] = by[x.k + '|' + x.m + (x.d ? ' depth' : '')] || []).push(n.getMesh().listPrimitives()[0].getIndices().getCount() / 3 + ' e' + x.e + ' of ' + x.c / 3 + ' g' + x.g); }
for (const k in by) console.log(k, by[k].join(' · '));
