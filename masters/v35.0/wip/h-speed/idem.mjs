import fs from 'node:fs'; import { NodeIO, Document } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const [IN, OUT] = process.argv.slice(2), d = await io.read(IN), D = new Document(), buf = D.createBuffer(), scene = D.createScene('cuts');
for (const n of d.getRoot().listScenes()[0].listChildren()) { const a = n.getMesh().listPrimitives()[0].getIndices().getArray(); const q = D.createPrimitive().setIndices(D.createAccessor().setType('SCALAR').setArray(a.slice()).setBuffer(buf)); scene.addChild(D.createNode(n.getName()).setMesh(D.createMesh(n.getName()).addPrimitive(q)).setExtras(n.getExtras())); }
scene.setExtras(d.getRoot().listScenes()[0].getExtras()); D.createExtension(EXTMeshoptCompression).setRequired(true); fs.writeFileSync(OUT, await io.writeBinary(D));
