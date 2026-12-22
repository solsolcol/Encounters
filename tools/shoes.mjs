/* tools/shoes.mjs · A PAIR OF SHOES MOVED FROM ONE BODY TO ANOTHER (v33.0, 22 Dec 2026: Master Zavier's body, made for a flat, is in socks; the finale's
   films show him in a hotel's lobby). Both bodies on a rig with the same foot and toe bones: the donor's shoe (every triangle its foot and toe bones carry,
   under `TOP` metres over its sole) is turned, sized and stood where the wearer's own foot is, bone by bone, `GROW` metres longer than that foot; its paint
   read off the donor's sheet into its vertices (a shoe is nearly one colour); the wearer's own foot under it becomes a piece of its own, `zsock`, so the
   game can show the one or the other: two materials, `zshoe` and `zsock`, on the same bones.
     node tools/shoes.mjs <wearer.glb> <donor.glb> <out.glb>        TOP=0.115 GROW=0.026 TINT=r,g,b TRIS=9000; SOCK=0 leaves the foot under it out of the file (it is never shown) */
import fs from 'node:fs'; import sharp from 'sharp'; import * as THREE from 'three';
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { prune, quantize, reorder } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
await MeshoptEncoder.ready; await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const [,, WEAR, DON, OUT] = process.argv, TOP = +(process.env.TOP || 0.115), GROW = +(process.env.GROW || 0.026), TRIS = +(process.env.TRIS || 9000), TINT = (process.env.TINT || '1,1,1').split(',').map(Number);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const short = (n) => n.replace(/^mixamorig:?/, '');
/* a body read into its bind pose in metres (its hip height taken as the rig's own scale): each vertex by its first bone's inverse bind, which for a bind pose is the same for all */
async function body(f) { const d = await io.read(f), r = d.getRoot(), node = r.listNodes().find(n => n.getMesh() && n.getSkin() && n.getMesh().listPrimitives()[0].getMaterial().getBaseColorTexture()), skin = node.getSkin(), J = skin.listJoints(), ib = skin.getInverseBindMatrices();
  const inv = J.map((_, i) => new THREE.Matrix4().fromArray(ib.getElement(i, []))), bind = inv.map(m => m.clone().invert()), ix = Object.fromEntries(J.map((j, i) => [short(j.getName()), i]));
  return { d, r, node, skin, J, inv, bind, ix }; }
const W = await body(WEAR), D = await body(DON), pos = (B, n) => new THREE.Vector3().setFromMatrixPosition(B.bind[B.ix[n]]);
/* (a file's own units: its bind's metres are read off the leg, hip joint to ankle, against the body's own height in its skin) */
function verts(B) { const p = B.node.getMesh().listPrimitives()[0], P = p.getAttribute('POSITION'), JO = p.getAttribute('JOINTS_0'), WE = p.getAttribute('WEIGHTS_0'), N = p.getAttribute('NORMAL'), UV = p.getAttribute('TEXCOORD_0'), n = P.getCount(), o = { n, pos: [], nor: [], uv: [], jo: [], we: [], ix: p.getIndices().getArray(), prim: p };
  const a = []; for (let i = 0; i < n; i++) { o.pos.push(P.getElement(i, a).slice(0, 3)); o.nor.push(N.getElement(i, a).slice(0, 3)); o.uv.push(UV.getElement(i, a).slice(0, 2)); o.jo.push(JO.getElement(i, a).slice(0, 4)); o.we.push(WE.getElement(i, a).slice(0, 4)); } return o; }
const vw = verts(W), vd = verts(D);
const ext = (v) => { let a = Infinity, b = -Infinity; for (const p of v.pos) { a = Math.min(a, p[1]); b = Math.max(b, p[1]); } return [a, b]; };
const hw = ext(vw), hd = ext(vd), MW = +(process.env.HW || 1.75) / (hw[1] - hw[0]), MD = +(process.env.HD || 1.72) / (hd[1] - hd[0]); console.log('metres a unit: wearer', MW.toFixed(5), 'donor', MD.toFixed(5));
const img = await sharp(Buffer.from(D.node.getMesh().listPrimitives()[0].getMaterial().getBaseColorTexture().getImage())).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const px = (u, v) => { const x = Math.min(img.info.width - 1, Math.max(0, Math.round(u * img.info.width - 0.5))), y = Math.min(img.info.height - 1, Math.max(0, Math.round(v * img.info.height - 0.5))), k = (y * img.info.width + x) * 3; return [img.data[k], img.data[k + 1], img.data[k + 2]].map(c => Math.pow(c / 255, 2.2)); };
const shoes = { pos: [], nor: [], col: [], jo: [], we: [], ix: [] }, sockT = new Set();
for (const S of ['Left', 'Right']) {
  const iF = S + 'Foot', iT = S + 'ToeBase', carried = (B, v, i) => { let w = 0; for (let k = 0; k < 4; k++) if (v.jo[i][k] === B.ix[iF] || v.jo[i][k] === B.ix[iT] || v.jo[i][k] === B.ix[S + 'Toe_end']) w += v.we[i][k]; return w; };
  const frame = (B, v, M, w0, top) => { let y0 = Infinity; const c = []; for (let i = 0; i < v.n; i++) if (carried(B, v, i) > w0) { c.push(i); y0 = Math.min(y0, v.pos[i][1]); }
    const a = pos(B, iF), t = pos(B, iT), f = new THREE.Vector3(t.x - a.x, 0, t.z - a.z).normalize(), r = new THREE.Vector3(f.z, 0, -f.x); let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const i of c) { const p = v.pos[i]; if ((p[1] - y0) * M > (top || 0.07)) continue; const dx = p[0] - a.x, dz = p[2] - a.z, u = dx * f.x + dz * f.z, q = dx * r.x + dz * r.z; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, q); v1 = Math.max(v1, q); }
    return { c, y0, a, t, f, r, u0, u1, v0, v1, M }; };
  const FW = frame(W, vw, MW, 0.5), FD = frame(D, vd, MD, 0.5);
  const len = (F) => (F.u1 - F.u0) * F.M, wid = (F) => (F.v1 - F.v0) * F.M, s = (len(FW) + GROW) / len(FD), sw = Math.max(s, (wid(FW) + 0.008) / wid(FD)); console.log(S, 'his foot', len(FW).toFixed(3), 'x', wid(FW).toFixed(3), 'm, the shoe', len(FD).toFixed(3), 'x', wid(FD).toFixed(3), 'sized', s.toFixed(3), 'and', sw.toFixed(3), 'across');
  /* the donor's shoe: its triangles, in the donor's foot frame, laid in the wearer's: heel 40 % of the extra length behind his heel */
  const inS = new Uint8Array(vd.n); for (const i of FD.c) if ((vd.pos[i][1] - FD.y0) * MD < TOP) inS[i] = 1; const map = new Map(); const sole = +(process.env.SOLE || 0.012);
  const put = (i) => { if (map.has(i)) return map.get(i); const p = vd.pos[i], dx = p[0] - FD.a.x, dz = p[2] - FD.a.z, u = ((dx * FD.f.x + dz * FD.f.z) - FD.u0) * MD * s - GROW * 0.4, q = ((dx * FD.r.x + dz * FD.r.z) - (FD.v0 + FD.v1) / 2) * MD * sw, y = (p[1] - FD.y0) * MD * s - sole;
    const uu = FW.u0 + u / MW, qq = (FW.v0 + FW.v1) / 2 + q / MW, k = shoes.pos.length; shoes.pos.push([FW.a.x + FW.f.x * uu + FW.r.x * qq, FW.y0 + y / MW, FW.a.z + FW.f.z * uu + FW.r.z * qq]);
    const n = vd.nor[i], nu = n[0] * FD.f.x + n[2] * FD.f.z, nq = n[0] * FD.r.x + n[2] * FD.r.z, nn = new THREE.Vector3(FW.f.x * nu + FW.r.x * nq, n[1], FW.f.z * nu + FW.r.z * nq).normalize(); shoes.nor.push([nn.x, nn.y, nn.z]);
    const c = px(vd.uv[i][0], vd.uv[i][1]); shoes.col.push(c.map((x, j) => Math.min(1, x * TINT[j]))); let wt = 0, wf = 0; for (let k2 = 0; k2 < 4; k2++) { if (vd.jo[i][k2] === D.ix[iT]) wt += vd.we[i][k2]; else wf += vd.we[i][k2]; } const tot = wt + wf || 1; shoes.jo.push([W.ix[iF], W.ix[iT], 0, 0]); shoes.we.push([wf / tot, wt / tot, 0, 0]); map.set(i, k); return k; };
  for (let t = 0; t < vd.ix.length; t += 3) if (inS[vd.ix[t]] && inS[vd.ix[t + 1]] && inS[vd.ix[t + 2]]) shoes.ix.push(put(vd.ix[t]), put(vd.ix[t + 1]), put(vd.ix[t + 2]));
  /* the wearer's own foot, from a little over the shoe's collar down */
  const inW = new Uint8Array(vw.n), y1 = +(process.env.SOCKTOP || 0.085); for (const i of FW.c) if ((vw.pos[i][1] - FW.y0) * MW < y1) inW[i] = 1; for (let t = 0; t < vw.ix.length; t += 3) if (inW[vw.ix[t]] && inW[vw.ix[t + 1]] && inW[vw.ix[t + 2]]) sockT.add(t);
}
/* the shoes brought to their triangles, their edges kept */
let six = Uint32Array.from(shoes.ix); const fp = Float32Array.from(shoes.pos.flat()); if (six.length / 3 > TRIS) { const [q] = MeshoptSimplifier.simplify(six, fp, 3, Math.floor(TRIS) * 3, 0.01, ['LockBorder']); six = q; }
const doc = W.d, buf = W.r.listBuffers()[0], acc = (name, arr, type) => doc.createAccessor(name).setArray(arr).setType(type).setBuffer(buf), prim0 = vw.prim, mat0 = prim0.getMaterial();
const rest = [], sock = []; for (let t = 0; t < vw.ix.length; t += 3) (sockT.has(t) ? sock : rest).push(vw.ix[t], vw.ix[t + 1], vw.ix[t + 2]);
prim0.setIndices(acc('restix', Uint32Array.from(rest), 'SCALAR'));
const sk = mat0.clone().setName('zsock'), sp = doc.createPrimitive().setMaterial(sk).setIndices(acc('sockix', Uint32Array.from(sock), 'SCALAR')); for (const s of prim0.listSemantics()) sp.setAttribute(s, prim0.getAttribute(s));
const sm = doc.createMaterial('zshoe').setBaseColorFactor([1, 1, 1, 1]).setRoughnessFactor(0.82).setMetallicFactor(0).setDoubleSided(true);
const hp = doc.createPrimitive().setMaterial(sm).setIndices(acc('shoeix', six, 'SCALAR')).setAttribute('POSITION', acc('shoepos', fp, 'VEC3')).setAttribute('NORMAL', acc('shoenor', Float32Array.from(shoes.nor.flat()), 'VEC3')).setAttribute('COLOR_0', acc('shoecol', Float32Array.from(shoes.col.flat()), 'VEC3')).setAttribute('JOINTS_0', acc('shoejo', Uint8Array.from(shoes.jo.flat()), 'VEC4')).setAttribute('WEIGHTS_0', acc('shoewe', Float32Array.from(shoes.we.flat()), 'VEC4'));
const par = W.node.getParentNode ? W.node.getParentNode() : null; for (const [nm, p] of (process.env.SOCK === '0' ? [['zshoe', hp]] : [['zsock', sp], ['zshoe', hp]])) { const nn = doc.createNode(nm).setMesh(doc.createMesh(nm).addPrimitive(p)).setSkin(W.skin).setTranslation(W.node.getTranslation()).setRotation(W.node.getRotation()).setScale(W.node.getScale()); if (par) par.addChild(nn); else W.r.listScenes()[0].addChild(nn); }
await doc.transform(prune({ keepAttributes: true }), reorder({ encoder: MeshoptEncoder, target: 'size' }), quantize({ quantizePosition: 16, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8, quantizeWeight: 8, quantizationVolume: 'scene' }));
if (!W.r.listExtensionsUsed().some(e => e.extensionName === 'EXT_meshopt_compression')) doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await io.write(OUT, doc); console.log('wrote', OUT, (fs.statSync(OUT).size / 1e6).toFixed(2), 'MB; the shoes', six.length / 3, 'triangles, his own feet', sock.length / 3);
