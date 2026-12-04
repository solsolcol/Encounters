import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const d = await io.read(process.argv[2]);
for (const n of d.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; const W = n.getWorldMatrix(); let lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9];
  for (const p of m.listPrimitives()) { const a = p.getAttribute('POSITION'); const v=[]; for (let i=0;i<a.getCount();i++){a.getElement(i,v); const w=[0,1,2].map(k=>W[k]*v[0]+W[4+k]*v[1]+W[8+k]*v[2]+W[12+k]); for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],w[k]);hi[k]=Math.max(hi[k],w[k]);}} }
  console.log(n.getName(), m.listPrimitives().map(p=>p.getMaterial()?.getName()).join(','), lo.map(x=>x.toFixed(4)).join(' '), '|', hi.map(x=>x.toFixed(4)).join(' ')); }
