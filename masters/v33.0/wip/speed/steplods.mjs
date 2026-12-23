/* steplods.mjs (v33.0, R157 of episode 5 chapter 5) · ONE STATIC MODEL IN SEVERAL LEVELS, EACH KNOWN BY HOW FAR IT STRAYS FROM THE FIRST. Node `<name>_l0e0` is the file exactly as it is;
   `<name>_l1e<n>`, `_l2e<n>` ... are index lists over the SAME vertices, each a cut of the one before to a share of the triangles, `n` the farthest the cut strays from the whole
   model in TENTHS OF A MILLIMETRE: its shape and its picture together (a picture slid over the surface counts as metres slid, by the model's own metres a picture's width). A scene
   then draws the lightest level whose straying is under a third of a pixel from where the lens stands (b_world.js STEP55), so no switch can be seen by its measure, and a car thirty
   metres off is not thirty thousand triangles.
     node tools/steplods.mjs in.glb out.glb name [SHARES=0.5,0.25,0.12,0.06]     one mesh of one primitive (nodes without a mesh are left) */
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; 
import { MeshoptSimplifier as MS, MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
await Promise.all([MS.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const [IN, OUT, NAME] = process.argv.slice(2); if (!NAME) throw new Error('usage: steplods.mjs in.glb out.glb name');
const SH = (process.env.SHARES || '0.5,0.25,0.12,0.06').split(',').map(Number), d = await io.read(IN);   // (its own vertices and maps stay byte for byte: nothing is dequantized, reordered or packed again; a level is an index list and nothing else)
const root = d.getRoot(), scene = root.listScenes()[0], ns = root.listNodes().filter(n => n.getMesh()); if (ns.length !== 1 || ns[0].getMesh().listPrimitives().length !== 1) throw new Error('expects one mesh node with one primitive: ' + ns.map(n => n.getName()).join(','));
const node = ns[0], p = node.getMesh().listPrimitives()[0], pos = p.getAttribute('POSITION'), uv = p.getAttribute('TEXCOORD_0'), nor = p.getAttribute('NORMAL'), N = pos.getCount();
let I = p.getIndices() ? new Uint32Array(p.getIndices().getArray()) : new Uint32Array([...Array(N).keys()]); const I0 = I, P = new Float32Array(N * 3), v = [0, 0, 0], sc = node.getWorldScale();
for (let i = 0; i < N; i++) { pos.getElement(i, v); P.set(v, 3 * i); }
/* the model's own metres to one width of its picture: the square root of its area over its picture's */
let a3 = 0, a2 = 0; const U = new Float32Array(N * 2), w = [0, 0]; if (uv) for (let i = 0; i < N; i++) { uv.getElement(i, w); U.set(w, 2 * i); }
for (let k = 0; k < I.length; k += 3) { const [a, b, c] = [I[k], I[k + 1], I[k + 2]], e = [0, 1, 2].map(j => P[3 * b + j] - P[3 * a + j]), f = [0, 1, 2].map(j => P[3 * c + j] - P[3 * a + j]);
  a3 += Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) / 2; a2 += Math.abs((U[2 * b] - U[2 * a]) * (U[2 * c + 1] - U[2 * a + 1]) - (U[2 * c] - U[2 * a]) * (U[2 * b + 1] - U[2 * a + 1])) / 2; }
const span = MS.getScale(P, 3), mpu = a2 > 1e-9 ? Math.sqrt(a3 / a2) : 0, WU = mpu / span, WN = +(process.env.WN || 0.02), A = new Float32Array(N * 5), n3 = [0, 0, 0];
for (let i = 0; i < N; i++) { A[5 * i] = U[2 * i]; A[5 * i + 1] = U[2 * i + 1]; if (nor) { nor.getElement(i, n3); A.set(n3, 5 * i + 2); } }
node.setName(`${NAME}_l0e0`); const rep = [`l0 ${I.length / 3}`], T0 = I.length / 3; let prev = T0;
for (let q = 0; q < SH.length; q++) {
  const want = Math.floor(T0 * SH[q]) * 3; let [idx, err] = MS.simplifyWithAttributes(I0, P, 3, A, 5, [WU, WU, WN, WN, WN], null, want, 1.0, ['Permissive', 'Prune']);
  if (idx.length / 3 > prev * 0.85) { rep.push(`(${SH[q]}: stuck at ${idx.length / 3})`); continue; }
  const mm = Math.max(1, Math.ceil(err * span * Math.max(...sc) * 10000)), nm = `${NAME}_l${q + 1}e${mm}`; prev = idx.length / 3;
  const fp = d.createPrimitive().setMaterial(p.getMaterial()).setIndices(d.createAccessor().setType('SCALAR').setArray(new Uint32Array(idx)).setBuffer(root.listBuffers()[0])); for (const s of p.listSemantics()) fp.setAttribute(s, p.getAttribute(s));
  const fn = d.createNode(nm).setMesh(d.createMesh(nm).addPrimitive(fp)); fn.setTranslation(node.getTranslation()).setRotation(node.getRotation()).setScale(node.getScale()); (node.getParentNode() || scene).addChild(fn); rep.push(`l${q + 1} ${prev} strays ${(mm / 10).toFixed(1)} mm`); }
await io.write(OUT, d);
console.log(`steplods ${NAME}: ${rep.join(', ')} (its picture ${mpu.toFixed(2)} m wide on it)`);
