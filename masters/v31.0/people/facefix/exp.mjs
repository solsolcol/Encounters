/* R63 scratch: write a GLB's skinned body (bind pose, world metres), its UVs, triangles and texture transform to raw files for numpy. */
import fs from 'fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [src, out] = process.argv.slice(2);
const doc = await io.read(src);
const info = { prims: [] };
let pi = 0;
const mul = (A, B) => { const C = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) C[c*4+r] += A[k*4+r] * B[c*4+k]; return C; };
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; let M = node.getWorldMatrix();
  const skin = node.getSkin();
  if (skin) { const J = skin.listJoints(), ibm = skin.getInverseBindMatrices(), e16 = new Array(16).fill(0); const Ms = [];
    for (const j of [0, 1, Math.floor(J.length / 2)]) { ibm.getElement(j, e16); Ms.push(mul(J[j].getWorldMatrix(), e16.slice())); }
    M = Ms[0]; info.bindCheck = Ms.map(m => m.map(v => +v.toFixed(5))); info.joints = J.length; }
  for (const prim of mesh.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'), uv = prim.getAttribute('TEXCOORD_0'), idx = prim.getIndices();
    const n = pos.getCount(), t = idx.getCount() / 3, P = new Float32Array(n * 3), U = new Float32Array(n * 2), I = new Uint32Array(t * 3), el = [0, 0, 0], e2 = [0, 0];
    for (let i = 0; i < n; i++) { pos.getElement(i, el); P[i*3] = M[0]*el[0]+M[4]*el[1]+M[8]*el[2]+M[12]; P[i*3+1] = M[1]*el[0]+M[5]*el[1]+M[9]*el[2]+M[13]; P[i*3+2] = M[2]*el[0]+M[6]*el[1]+M[10]*el[2]+M[14];
      uv.getElement(i, e2); U[i*2] = e2[0]; U[i*2+1] = e2[1]; }
    for (let i = 0; i < t * 3; i++) I[i] = idx.getScalar(i);
    const mat = prim.getMaterial(), ti = mat && mat.getBaseColorTextureInfo(), tex = mat && mat.getBaseColorTexture();
    const tt = ti && ti.getExtension('KHR_texture_transform');
    fs.writeFileSync(`${out}-p${pi}-P.f32`, Buffer.from(P.buffer)); fs.writeFileSync(`${out}-p${pi}-U.f32`, Buffer.from(U.buffer)); fs.writeFileSync(`${out}-p${pi}-I.u32`, Buffer.from(I.buffer));
    if (tex) fs.writeFileSync(`${out}-p${pi}-tex.${tex.getMimeType().split('/')[1]}`, Buffer.from(tex.getImage()));
    info.prims.push({ node: node.getName(), n, t, uvNorm: uv.getNormalized(), uvType: uv.getComponentType(), posType: pos.getComponentType(), texMime: tex && tex.getMimeType(), texUri: tex && tex.getURI(),
      tt: tt ? { offset: tt.getOffset(), scale: tt.getScale(), rotation: tt.getRotation() } : null, mat: mat && mat.getName(), texCoord: ti && ti.getTexCoord() });
    pi++;
  } }
info.textures = doc.getRoot().listTextures().map(x => ({ mime: x.getMimeType(), bytes: x.getImage().length, uri: x.getURI(), name: x.getName() }));
info.extensions = doc.getRoot().listExtensionsUsed().map(e => e.extensionName);
fs.writeFileSync(`${out}-info.json`, JSON.stringify(info, null, 1));
console.log(JSON.stringify(info));
