// v30.0 (E5C2 THINGS) · a thing photographed CLOSE, as the player sees it held or set before him: a phone's frame (390 x 844
// CSS at two device pixels a point: 780 x 1688), the game's lens (72 degrees vertical), the thing DIST metres from the lens
// and a little below the eye's line, a warm low key light as a café at night after closing, a dim fill. Writes
// <out>-close-<deg>.png for each turn given (0 its front, 180 its back).
//   node masters/v30.0/props/code/closeshot.mjs <file.glb> <outPrefix> [--dist=0.32] [--turns=0,180,90]
import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, resolve } from 'path';
import { LAUNCH } from '../../../../testlib.mjs';
const FILE = process.argv[2], OUT = process.argv[3];
const DIST = +(process.argv.find(a => a.startsWith('--dist=')) || '--dist=0.32').slice(7);
const TURNS = (process.argv.find(a => a.startsWith('--turns=')) || '--turns=0,180,90').slice(8).split(',').map(Number);
const ROOT = resolve('.');
const MIME = { '.js': 'text/javascript', '.glb': 'model/gltf-binary', '.html': 'text/html' };
const srv = createServer(async (req, res) => { try { const p = decodeURIComponent(req.url.split('?')[0]); const path = p === '/model.glb' ? resolve(FILE) : resolve(ROOT + p);
  res.writeHead(200, { 'content-type': MIME[extname(path)] || 'application/octet-stream' }); res.end(await readFile(path)); } catch { res.writeHead(404); res.end('no'); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const HTML = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#1b1714}</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script></head>
<body><script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(2); renderer.setSize(390, 844); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1b1714);
scene.add(new THREE.HemisphereLight(0xffe2bf, 0x2a2018, 1.1));
const key = new THREE.DirectionalLight(0xffd29a, 2.4); key.position.set(-1.2, 2.0, 1.4); scene.add(key);
const fill = new THREE.DirectionalLight(0x9fb4d8, 0.5); fill.position.set(2, 0.5, -1); scene.add(fill);
const cam = new THREE.PerspectiveCamera(72, 390 / 844, 0.08, 50); cam.position.set(0, 1.2, 0); cam.lookAt(0, 1.2 - ${DIST} * 0.18, -${DIST});
window.__ready = false;
new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('/model.glb', g => {
  const holder = new THREE.Group(); scene.add(holder); holder.add(g.scene);
  g.scene.traverse(o => { if (o.isMesh && o.material && o.material.transparent) o.material.depthWrite = false; });
  const b = new THREE.Box3().setFromObject(g.scene), c = b.getCenter(new THREE.Vector3());
  g.scene.position.sub(c);
  holder.position.set(0, 1.2 - ${DIST} * 0.18, -${DIST});
  window.__shoot = deg => { holder.rotation.y = THREE.MathUtils.degToRad(deg); renderer.render(scene, cam); };
  window.__ready = true; }, undefined, e => { window.__err = String(e); window.__ready = true; });
</script></body></html>`;
const br = await chromium.launch(LAUNCH);
const p = await br.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await p.route('**/close.html', r => r.fulfill({ status: 200, contentType: 'text/html', body: HTML }));
await p.goto(`http://127.0.0.1:${srv.address().port}/close.html`);
await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
console.log(await p.evaluate(() => window.__err || 'loaded'));
for (const t of TURNS) { await p.evaluate(d => window.__shoot(d), t); await p.screenshot({ path: `${OUT}-close-${t}.png` }); }
await br.close(); srv.close();
