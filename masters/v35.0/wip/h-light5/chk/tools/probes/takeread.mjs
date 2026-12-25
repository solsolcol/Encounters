/* v29.1 (R116's blind look): A RIG'S TAKES READ OFFLINE, with no browser: a GLB's bones posed by each of its animations at
   moments over the take's length (forward kinematics over the node tree; meshopt-compressed and quantized data decoded),
   and where its hips, knees, feet and hands stand: the hips' height over the lowest foot (a floor sit or a chair sit), each
   hand's height over the lowest foot and its distance from the near thigh (the line from the hip joint to the knee) and
   from the knee. A lead for which takes hold the hands on the legs; a pose is passed only by its pictures and numbers on
   the drawn skin.
     node tools/probes/takeread.mjs <file.glb> [take,take,...] [N=12] */
import fs from 'node:fs';
import { MeshoptDecoder } from '../../node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
const [file, only, nArg] = process.argv.slice(2);
const N = +(nArg || 12);
const buf = fs.readFileSync(file);
const jl = buf.readUInt32LE(12), J = JSON.parse(buf.slice(20, 20 + jl).toString());
const binOff = 20 + jl + 8, BIN = buf.slice(binOff, binOff + buf.readUInt32LE(20 + jl));
await MeshoptDecoder.ready;
const views = new Map();
function view(i) {
  if (views.has(i)) return views.get(i);
  const bv = J.bufferViews[i], ext = bv.extensions && bv.extensions.EXT_meshopt_compression;
  let out;
  if (ext) { const src = new Uint8Array(BIN.buffer, BIN.byteOffset + (ext.byteOffset || 0), ext.byteLength);
    out = new Uint8Array(ext.count * ext.byteStride);
    MeshoptDecoder.decodeGltfBuffer(out, ext.count, ext.byteStride, src, ext.mode, ext.filter || 'NONE'); }
  else out = new Uint8Array(BIN.buffer, BIN.byteOffset + (bv.byteOffset || 0), bv.byteLength);
  views.set(i, out); return out;
}
const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
function acc(i) {
  const a = J.accessors[i], v = view(a.bufferView), n = NC[a.type], bv = J.bufferViews[a.bufferView];
  const ext = bv.extensions && bv.extensions.EXT_meshopt_compression;
  const stride = (ext ? ext.byteStride : bv.byteStride) || ({ 5126: 4, 5123: 2, 5122: 2, 5121: 1, 5120: 1 }[a.componentType] * n);
  const dv = new DataView(v.buffer, v.byteOffset + (a.byteOffset || 0)), out = new Float32Array(a.count * n);
  for (let k = 0; k < a.count; k++) for (let c = 0; c < n; c++) {
    const o = k * stride, ct = a.componentType; let x;
    if (ct === 5126) x = dv.getFloat32(o + c * 4, true);
    else if (ct === 5122) { x = dv.getInt16(o + c * 2, true); if (a.normalized) x = Math.max(x / 32767, -1); }
    else if (ct === 5123) { x = dv.getUint16(o + c * 2, true); if (a.normalized) x /= 65535; }
    else if (ct === 5120) { x = dv.getInt8(o + c, true); if (a.normalized) x = Math.max(x / 127, -1); }
    else if (ct === 5121) { x = dv.getUint8(o + c, true); if (a.normalized) x /= 255; }
    out[k * n + c] = x; }
  return { a, n, d: out };
}
/* the node tree */
const parent = new Array(J.nodes.length).fill(-1);
J.nodes.forEach((nd, i) => (nd.children || []).forEach(c => { parent[c] = i; }));
const rest = J.nodes.map(nd => ({ t: nd.translation || [0, 0, 0], r: nd.rotation || [0, 0, 0, 1], s: nd.scale || [1, 1, 1] }));
const name = (i) => J.nodes[i].name || '';
const find = (re) => J.nodes.findIndex(nd => re.test(nd.name || ''));
/* small math */
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qrot = (q, v) => { const [x, y, z, w] = q, ix = w * v[0] + y * v[2] - z * v[1], iy = w * v[1] + z * v[0] - x * v[2], iz = w * v[2] + x * v[1] - y * v[0], iw = -x * v[0] - y * v[1] - z * v[2];
  return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x]; };
const slerp = (a, b, t) => { let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; const bb = c < 0 ? b.map(x => -x) : b; c = Math.abs(c);
  if (c > 0.9995) { const r = a.map((x, k) => x + (bb[k] - x) * t), l = Math.hypot(...r); return r.map(x => x / l); }
  const th = Math.acos(c), s = Math.sin(th), wa = Math.sin((1 - t) * th) / s, wb = Math.sin(t * th) / s; return a.map((x, k) => wa * x + wb * bb[k]); };
function sample(ch, t) {
  const inp = ch.in.d, out = ch.out.d, n = ch.out.n, m = inp.length;
  if (t <= inp[0]) return Array.from(out.slice(0, n));
  if (t >= inp[m - 1]) return Array.from(out.slice((m - 1) * n, m * n));
  let k = 0; while (k < m - 2 && inp[k + 1] < t) k++;
  const u = (t - inp[k]) / (inp[k + 1] - inp[k]), A = Array.from(out.slice(k * n, k * n + n)), B = Array.from(out.slice((k + 1) * n, (k + 1) * n + n));
  return n === 4 ? slerp(A, B, u) : A.map((x, c) => x + (B[c] - x) * u);
}
function world(local) {
  const W = new Array(J.nodes.length);
  const get = (i) => { if (W[i]) return W[i]; const L = local[i]; if (parent[i] < 0) return (W[i] = { r: L.r, t: L.t, s: L.s });
    const P = get(parent[i]); const st = [L.t[0] * P.s[0], L.t[1] * P.s[1], L.t[2] * P.s[2]], rt = qrot(P.r, st);
    return (W[i] = { r: qmul(P.r, L.r), t: [P.t[0] + rt[0], P.t[1] + rt[1], P.t[2] + rt[2]], s: [P.s[0] * L.s[0], P.s[1] * L.s[1], P.s[2] * L.s[2]] }); };
  for (let i = 0; i < J.nodes.length; i++) get(i); return W;
}
const B = { hips: find(/Hips$/), lul: find(/LeftUpLeg$/), rul: find(/RightUpLeg$/), lleg: find(/LeftLeg$/), rleg: find(/RightLeg$/),
  lfoot: find(/LeftFoot$/), rfoot: find(/RightFoot$/), ltoe: find(/LeftToeBase$/), rtoe: find(/RightToeBase$/), lhand: find(/LeftHand$/), rhand: find(/RightHand$/),
  head: find(/Head$/), lfa: find(/LeftForeArm$/), rfa: find(/RightForeArm$/) };
const segDist = (p, a, b) => { const ab = b.map((x, k) => x - a[k]), ap = p.map((x, k) => x - a[k]), L2 = ab.reduce((s, x) => s + x * x, 0);
  const t = Math.max(0, Math.min(1, ap.reduce((s, x, k) => s + x * ab[k], 0) / (L2 || 1))); return Math.hypot(...p.map((x, k) => x - (a[k] + ab[k] * t))); };
const f2 = (x) => +x.toFixed(2);
for (const an of J.animations || []) {
  if (only && !only.split(',').includes(an.name)) continue;
  const chans = an.channels.map(c => ({ node: c.target.node, path: c.target.path, in: acc(an.samplers[c.sampler].input), out: acc(an.samplers[c.sampler].output) }));
  const dur = Math.max(...chans.map(c => c.in.d[c.in.d.length - 1]));
  console.log('==', an.name, 'dur', dur.toFixed(2));
  for (let k = 0; k <= N; k++) {
    const t = dur * k / N, local = rest.map(r => ({ t: r.t, r: r.r, s: r.s }));
    for (const c of chans) { const v = sample(c, t); local[c.node] = Object.assign({}, local[c.node], { [c.path === 'translation' ? 't' : c.path === 'rotation' ? 'r' : 's']: v }); }
    const W = world(local), P = (i) => (i >= 0 ? W[i].t : null);
    const floor = Math.min(...[B.lfoot, B.rfoot, B.ltoe, B.rtoe].filter(i => i >= 0).map(i => W[i].t[1]));
    const hy = P(B.hips)[1] - floor;
    const hand = (h, ul, leg) => { const p = P(h); return { up: f2(p[1] - floor), thigh: f2(segDist(p, P(ul), P(leg))), knee: f2(Math.hypot(...p.map((x, q) => x - P(leg)[q]))) }; };
    const L = hand(B.lhand, B.lul, B.lleg), R = hand(B.rhand, B.rul, B.rleg);
    const kneeUp = f2(((P(B.lleg)[1] + P(B.rleg)[1]) / 2) - floor);
    console.log(`  t ${t.toFixed(2).padStart(5)} hips ${f2(hy)} knees ${kneeUp} | L hand up ${L.up} thigh ${L.thigh} knee ${L.knee} | R hand up ${R.up} thigh ${R.thigh} knee ${R.knee}`);
  }
}
