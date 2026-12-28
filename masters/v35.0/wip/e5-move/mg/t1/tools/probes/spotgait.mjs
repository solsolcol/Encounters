/* v32.0 (R77, 16 Dec 2026): THE GAIT OF AN ON-THE-SPOT WALK, measured from its own keys with no browser (gait.mjs reads a
   walk whose hips travel; Meshy's library walks stay where they are). For each foot, its place ahead of the hips along the
   body's front (+z) at 240 moments a second: a heel strikes where that peaks; the foot is down while within 3.5 cm of the
   lowest either reaches, and goes back under the body at the pace the body would go forward (the people's machinery reads
   `pace` the same way). Prints the length, how many whole cycles the file holds (left strikes), the first left strike, the
   pace, and the stride (metres a cycle).
     node tools/probes/spotgait.mjs <takes.glb> [<take name>] [--json] */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const args = process.argv.slice(2), JSONOUT = args.includes('--json');
const [file, clipName] = args.filter(a => !a.startsWith('--'));
const doc = await io.read(file), root = doc.getRoot();
const A = root.listAnimations().find(a => clipName ? new RegExp(clipName).test(a.getName()) : true);
if (!A) { console.error('no take ' + clipName + ' in ' + file + ': ' + root.listAnimations().map(a => a.getName()).join(', ')); process.exit(1); }
const ch = new Map();
for (const c of A.listChannels()) { const n = c.getTargetNode(); if (!ch.has(n)) ch.set(n, {});
  ch.get(n)[c.getTargetPath()] = { t: c.getSampler().getInput().getArray(), v: c.getSampler().getOutput().getArray(), n: c.getTargetPath() === 'rotation' ? 4 : 3 }; }
const samp = (s, t) => { const T = s.t; let i = 0; while (i < T.length - 2 && T[i + 1] <= t) i++; const k = Math.max(0, Math.min(1, (t - T[i]) / Math.max(1e-9, T[i + 1] - T[i]))), a = [], n = s.n;
  for (let j = 0; j < n; j++) a.push(s.v[i * n + j] * (1 - k) + s.v[(i + 1) * n + j] * k);
  if (n === 4) { const l = Math.hypot(...a); return a.map(x => x / l); } return a; };
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qrot = (q, v) => { const [x, y, z, w] = q, ix = w * v[0] + y * v[2] - z * v[1], iy = w * v[1] + z * v[0] - x * v[2], iz = w * v[2] + x * v[1] - y * v[0], iw = -x * v[0] - y * v[1] - z * v[2];
  return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x]; };
const parentOf = new Map(); for (const n of root.listNodes()) for (const c of n.listChildren()) parentOf.set(c, n);
const world = (node, t) => { const chain = []; for (let n = node; n; n = parentOf.get(n)) chain.unshift(n);
  let p = [0, 0, 0], q = [0, 0, 0, 1], s = 1;
  for (const n of chain) { const c = ch.get(n) || {}, T = c.translation ? samp(c.translation, t) : n.getTranslation(), R = c.rotation ? samp(c.rotation, t) : n.getRotation(), S = n.getScale()[0];
    const tp = qrot(q, T.map(x => x * s)); p = [p[0] + tp[0], p[1] + tp[1], p[2] + tp[2]]; q = qmul(q, R); s *= S; }
  return p; };
const find = (re) => root.listNodes().find(n => re.test(n.getName()));
const hips = find(/^(mixamorig:?)?Hips$/), LF = find(/^(mixamorig:?)?LeftFoot$/), RF = find(/^(mixamorig:?)?RightFoot$/);
const dur = Math.max(...[...ch.values()].flatMap(c => Object.values(c).map(s => s.t[s.t.length - 1])));
const N = Math.round(dur * 240), dt = dur / N, L = [], R = [], H = [];
for (let i = 0; i <= N; i++) { const t = i * dt; const h = world(hips, t), l = world(LF, t), r = world(RF, t); H.push(h); L.push(l); R.push(r); }
let lo = Infinity; for (const f of [L, R]) for (const q of f) lo = Math.min(lo, q[1]);
let back = 0, n = 0;
for (const f of [L, R]) for (let i = 0; i < N; i++) if (f[i][1] < lo + 0.035 && f[i + 1][1] < lo + 0.035) { back += f[i][2] - f[i + 1][2]; n++; }
const pace = n > 2 && back > 0 ? back / (n * dt) : 0;
/* a strike where the foot's place ahead of the hips peaks (a loop: the file's end is its start) */
const ahead = (f) => f.map((q, i) => q[2] - H[i][2]);
const peaks = (a) => { const out = []; const M = a.length - 1;
  for (let i = 0; i < M; i++) { const p = a[(i - 1 + M) % M], c = a[i], nx = a[(i + 1) % M]; if (c > p && c >= nx) { let win = true; const W = Math.round(0.18 / dt);
    for (let k = -W; k <= W; k++) if (a[(i + k + M) % M] > c) { win = false; break; } if (win) out.push(+(i * dt).toFixed(4)); } }
  return out; };
const sL = peaks(ahead(L)), sR = peaks(ahead(R)), cyc = sL.length || 1;
const out = { file: file.split('/').pop(), take: A.getName(), secs: +dur.toFixed(4), cycles: sL.length, leftStrikes: sL, rightStrikes: sR,
  pace: +pace.toFixed(4), stride: +(pace * dur / cyc).toFixed(4), cycleSecs: +(dur / cyc).toFixed(4),
  footLo: +lo.toFixed(4), hipsY: [+Math.min(...H.map(h => h[1])).toFixed(3), +Math.max(...H.map(h => h[1])).toFixed(3)] };
const aL = ahead(L), aR = ahead(R); out.aheadL = [+Math.min(...aL).toFixed(3), +Math.max(...aL).toFixed(3)]; out.aheadR = [+Math.min(...aR).toFixed(3), +Math.max(...aR).toFixed(3)]; out.liftL = +(Math.max(...L.map(q => q[1])) - lo).toFixed(3);
console.log(JSONOUT ? JSON.stringify(out) : Object.entries(out).map(([k, v]) => k + ': ' + (Array.isArray(v) ? v.join(' ') : v)).join('\n'));
