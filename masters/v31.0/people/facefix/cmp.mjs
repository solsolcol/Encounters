import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [a, b] = await Promise.all(process.argv.slice(2, 4).map(f => io.read(f)));
const A = a.getRoot().listAccessors(), B = b.getRoot().listAccessors(); let same = 0, diff = 0;
for (let i = 0; i < Math.max(A.length, B.length); i++) {
  const x = A[i] && A[i].getArray(), y = B[i] && B[i].getArray();
  const ok = x && y && x.length === y.length && Buffer.from(x.buffer, x.byteOffset, x.byteLength).equals(Buffer.from(y.buffer, y.byteOffset, y.byteLength));
  ok ? same++ : diff++; }
const an = (d) => d.getRoot().listAnimations().map(x => x.getName()).join(',');
console.log(process.argv[3].split('/').pop(), 'accessors identical', same, 'different', diff, '| animations', a.getRoot().listAnimations().length, b.getRoot().listAnimations().length, an(a) === an(b) ? 'same names' : 'NAMES DIFFER',
  '| nodes', a.getRoot().listNodes().length, b.getRoot().listNodes().length, '| materials', JSON.stringify(a.getRoot().listMaterials().map(m => [m.getBaseColorFactor(), m.getRoughnessFactor(), m.getMetallicFactor()])) === JSON.stringify(b.getRoot().listMaterials().map(m => [m.getBaseColorFactor(), m.getRoughnessFactor(), m.getMetallicFactor()])) ? 'same' : 'DIFFER');
