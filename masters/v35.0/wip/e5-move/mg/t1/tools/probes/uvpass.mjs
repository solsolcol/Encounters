/* v33.0: THE UV PASS (episode 5 chapter 5's Cheryl, her face gate's four paint mends: masters/v33.0/people/RECORD.md).
   A person's head photographed exactly as tools/probes/facegate.mjs frames it (the same camera, the same views), three
   ways: `paint` (its own sheet, unlit: where a mark is seen), `u` and `v` (each pixel's texture coordinate on the sheet,
   16 bits a channel pair: R the high byte, G the low, B 255 where the model is, 0 for the background). A mark seen in a
   paint picture is then found ON THE SHEET by the same pixels of the u and v pictures (tools/paintmend.py), so a mend
   touches only the texels that picture shows, wherever the sheet's islands lie.
   Usage: node tools/probes/uvpass.mjs <outdir> <name>=<path to .glb under the repo> [...]  [YAW=<deg>] [HEADY=<0..1>]
   Writes <outdir>/<name>-head-<view>-{paint,u,v}.png for the views front, qleft, qright, left, right, back, up.
   WHAT=body frames the WHOLE model instead (a thing, a car: by its largest side), the files <name>-body-<view>-*.png. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { LAUNCH } from '../../testlib.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [out, ...specs] = process.argv.slice(2);
if (!out || !specs.length) { console.log('usage: node tools/probes/uvpass.mjs <outdir> <name>=<glb> ...'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const YAW = +(process.env.YAW || 0) * Math.PI / 180, WHAT = process.env.WHAT === 'body' ? 'body' : 'head';
const PAGE = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NoToneMapping;
document.body.appendChild(r.domElement);
const sc = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(24, 1, 0.01, 100);
const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
const uvMat = (map, pass) => { const m = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', \`#include <dithering_fragment>
    #ifdef USE_MAP
    { float W = floor(clamp(\${pass === 'u' ? 'vMapUv.x' : 'vMapUv.y'}, 0.0, 1.0) * 65535.0 + 0.5);
      gl_FragColor = vec4(floor(W / 256.0) / 255.0, mod(W, 256.0) / 255.0, 1.0, 1.0); }
    #endif\`); };
  m.customProgramCacheKey = () => 'uvpass-' + pass; return m; };
window.load = async (file, yaw) => {
  const g = await new Promise((ok, no) => L.load(file, ok, undefined, no));
  const root = g.scene; root.rotation.y = yaw; sc.add(root); root.updateMatrixWorld(true);
  const bb = new THREE.Box3(), v = new THREE.Vector3(); const mats = new Map(); const sheets = [];
  root.traverse(m => { if (!m.isMesh) return; m.frustumCulled = false;
    const pa = m.geometry.attributes.position, st = Math.max(1, Math.floor(pa.count / 20000));
    for (let i = 0; i < pa.count; i += st) { if (m.isSkinnedMesh) m.getVertexPosition(i, v); else v.fromBufferAttribute(pa, i); v.applyMatrix4(m.matrixWorld); bb.expandByPoint(v); }
    const map = m.material.map || null;
    if (map) { map.generateMipmaps = false; map.minFilter = THREE.LinearFilter; map.magFilter = THREE.NearestFilter; map.needsUpdate = true; if (map.image) sheets.push([map.image.width, map.image.height]); }
    mats.set(m, { paint: new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide }), u: uvMat(map, 'u'), v: uvMat(map, 'v') }); });
  window.G = { root, bb, mats };
  return { sheets, min: bb.min.toArray().map(x => +x.toFixed(3)), max: bb.max.toArray().map(x => +x.toFixed(3)), meshes: mats.size };
};
const HEADY = +(new URLSearchParams(location.search).get('heady') || 0.075);
window.shot = (pass, ang, w, h, up, what) => {
  const { bb, mats } = window.G; mats.forEach((ms, m) => { m.material = ms[pass]; });
  sc.background = pass === 'paint' ? new THREE.Color(0x5a5d62) : new THREE.Color(0x000000);
  r.setSize(w, h); cam.aspect = w / h;
  const hgt = bb.max.y - bb.min.y, cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
  const big = Math.max(hgt, bb.max.x - bb.min.x, bb.max.z - bb.min.z);
  const ty = what === 'body' ? (bb.min.y + bb.max.y) / 2 : bb.max.y - hgt * HEADY, dist = what === 'body' ? big * 1.75 : hgt * 0.62;
  cam.fov = what === 'body' ? 30 : 16; cam.updateProjectionMatrix();
  if (up) { cam.position.set(cx, ty + dist * 0.8, cz + dist * 0.55); }                       // from above and in front: the crown, the ears' tops
  else cam.position.set(cx + Math.sin(ang) * dist, ty, cz + Math.cos(ang) * dist);
  cam.lookAt(cx, ty, cz); r.render(sc, cam); return r.domElement.toDataURL('image/png');
};
window.unload = () => { sc.remove(window.G.root); window.G = null; };
window.ready = true;
</script>`;
const srv = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/' || u === '/index.html') { s.writeHead(200, { 'content-type': 'text/html' }); return s.end(PAGE); }
  const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' });
  fs.createReadStream(f).pipe(s);
}).listen(0);
const base = `http://127.0.0.1:${srv.address().port}/`;
const browser = await chromium.launch(LAUNCH);
const page = await browser.newPage({ viewport: { width: 1200, height: 1500 } });
const errs = []; page.on('pageerror', e => { errs.push(e.message); console.log('PAGEERROR', e.message); });
await page.goto(base + (process.env.HEADY ? '?heady=' + (+process.env.HEADY) : ''));
await page.waitForFunction(() => window.ready, null, { timeout: 60000 });
const D = Math.PI / 180;
const VIEWS = [['front', 0, 0], ['qleft', -38 * D, 0], ['qright', 38 * D, 0], ['left', -88 * D, 0], ['right', 88 * D, 0], ['back', Math.PI, 0], ['up', 0, 1]];
for (const sp of specs) {
  const [name, file] = sp.split('=');
  const info = await page.evaluate(([f, y]) => window.load(f, y), ['/' + file, YAW]);
  console.log(name, JSON.stringify(info));
  const save = (tag, data) => fs.writeFileSync(path.join(out, `${name}-${WHAT}-${tag}.png`), Buffer.from(data.split(',')[1], 'base64'));
  const [vw, vh] = WHAT === 'body' ? [1600, 1000] : [1200, 1500];
  for (const [vn, a, up] of VIEWS) for (const pass of ['paint', 'u', 'v'])
    save(`${vn}-${pass}`, await page.evaluate(([p, a, up, wt, w, h]) => window.shot(p, a, w, h, up, wt), [pass, a, up, WHAT, vw, vh]));
  await page.evaluate(() => window.unload());
}
await browser.close(); srv.close();
if (errs.length) process.exit(1);
