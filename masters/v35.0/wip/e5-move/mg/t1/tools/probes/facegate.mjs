/* v32.0: THE FACE GATE (docs/V32.0-E5C4-PLAN.md §7, from e5c3's R63 to R76: ten messages on one face, "your standards
   are too low"). A NEW PERSON'S MODEL, AS THE GENERATOR GAVE IT, photographed BEFORE it is rigged or a credit more is
   spent on it: its head from the front, both three-quarters and both sides, and the whole body from its four sides,
   each at full size, three ways:
     paint   the model's own colour sheet, unlit: exactly what is painted (a pair of glasses printed onto skin, a
             smeared eye, a seam, a collar's pale edge live here);
     lit     the same sheet as matte paint under a plain light from the upper front (a generated body's sheet comes
             fully metal and mirror-smooth, and would draw near black: it is read as paint here, as the prep reads it);
     clay    no sheet at all, grey, lit: the SHAPE alone (a frame fused into a nose, a lumped ear, fingers run together).
   The pictures are then set beside the reference picture's own head and every difference written into the person's
   RECORD.md. Nothing is passed by this tool: it only makes the pictures a face is read from.
   Usage: node tools/probes/facegate.mjs <outdir> <name>=<path to .glb under the repo> [...]  [YAW=<deg>] [MIP=0|game] [HEADY=<0..1>]
   HEADY: where the head's middle is, as a share of the height below the model's top (0.075 when absent, a person's;
   a pocong's face sits under its tuft: 0.17).
   YAW turns the model first where a generator's front is not +z (the body pictures show it: check `front` IS a front).
   MIP=0 draws each sheet with no mipmaps; MIP=game as the game draws a repainted sheet (mipmaps, anisotropy 4): the same
   prepared file photographed both ways shows whether a hairline along a seam is in the paint or made by the shrunken
   copies of the sheet averaging one island into the next (v32.0, Ryan's shirt and jaw). */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { LAUNCH } from '../../testlib.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [out, ...specs] = process.argv.slice(2);
if (!out || !specs.length) { console.log('usage: node tools/probes/facegate.mjs <outdir> <name>=<glb> ...'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const YAW = +(process.env.YAW || 0) * Math.PI / 180, MIP = process.env.MIP || '';
const PAGE = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#5a5d62}canvas{display:block}</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NoToneMapping;
document.body.appendChild(r.domElement);
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x5a5d62);
sc.add(new THREE.HemisphereLight(0xffffff, 0x6a6660, 1.5));
const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(0.9, 1.6, 2.6); sc.add(key);
const cam = new THREE.PerspectiveCamera(24, 1, 0.01, 100);
const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
window.load = async (file, yaw, mip) => {
  const g = await new Promise((ok, no) => L.load(file, ok, undefined, no));
  const root = g.scene; root.rotation.y = yaw; sc.add(root); root.updateMatrixWorld(true);
  const bb = new THREE.Box3(), v = new THREE.Vector3(); let tris = 0; const mats = new Map(); const sheets = [];
  root.traverse(m => { if (!m.isMesh) return; m.frustumCulled = false;
    const pa = m.geometry.attributes.position, ix = m.geometry.index; tris += (ix ? ix.count : pa.count) / 3;
    const st = Math.max(1, Math.floor(pa.count / 20000));
    /* (a rigged file's box is its POSED skin's: a prepared body's own points are in another scale, v3.8) */
    for (let i = 0; i < pa.count; i += st) { if (m.isSkinnedMesh) m.getVertexPosition(i, v); else v.fromBufferAttribute(pa, i); v.applyMatrix4(m.matrixWorld); bb.expandByPoint(v); }
    const o = m.material, map = o.map || null;
    if (map && mip === '0') { map.generateMipmaps = false; map.minFilter = THREE.LinearFilter; map.needsUpdate = true; }
    if (map && mip === 'game') { map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.anisotropy = 4; map.needsUpdate = true; }
    if (map && map.image) sheets.push([map.image.width, map.image.height]);
    mats.set(m, { paint: new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide }),
                  lit: new THREE.MeshStandardMaterial({ map, roughness: 0.86, metalness: 0, side: THREE.DoubleSide }),
                  clay: new THREE.MeshStandardMaterial({ color: 0xb9b4ad, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, flatShading: false }) }); });
  window.G = { root, bb, mats };
  return { tris: Math.round(tris), sheets, min: bb.min.toArray().map(x => +x.toFixed(3)), max: bb.max.toArray().map(x => +x.toFixed(3)), meshes: mats.size };
};
const HEADY = +(new URLSearchParams(location.search).get('heady') || 0.075);   // HEADY=<share of the height below the top> where a head sits lower (a pocong's face under its tuft: 0.17)
window.shot = (pass, what, ang, w, h) => {
  const { root, bb, mats } = window.G; mats.forEach((ms, m) => { m.material = ms[pass]; });
  r.setSize(w, h); cam.aspect = w / h;
  const hgt = bb.max.y - bb.min.y, cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
  let ty, dist, fov;
  if (what === 'head') { ty = bb.max.y - hgt * HEADY; dist = hgt * 0.62; fov = 16; }        // the head and neck, a long lens
  else if (what === 'hand') { ty = bb.min.y + hgt * 0.47; dist = hgt * 1.5; fov = 26; }
  else { ty = (bb.min.y + bb.max.y) / 2; dist = hgt * 2.6; fov = 24; }
  cam.fov = fov; cam.updateProjectionMatrix();
  cam.position.set(cx + Math.sin(ang) * dist, ty + (what === 'head' ? 0.0 : 0.0), cz + Math.cos(ang) * dist); cam.lookAt(cx, ty, cz);
  key.position.set(cam.position.x * 0.6 + 0.9, ty + 1.3, cam.position.z * 0.6 + 2.0);        // the light a little off the lens
  r.render(sc, cam); return r.domElement.toDataURL('image/png');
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
const HEADS = [['front', 0], ['qleft', -38 * D], ['qright', 38 * D], ['left', -88 * D], ['right', 88 * D]];   // qleft: the lens toward HIS right side? named by where the LENS stands (the picture's left is -x)
const BODY = [['front', 0], ['back', Math.PI], ['left', -90 * D], ['right', 90 * D]];
for (const sp of specs) {
  const [name, file] = sp.split('=');
  const info = await page.evaluate(([f, y, mp]) => window.load(f, y, mp), ['/' + file, YAW, MIP]);
  console.log(name, JSON.stringify(info));
  const save = (tag, data) => fs.writeFileSync(path.join(out, `${name}-${tag}.png`), Buffer.from(data.split(',')[1], 'base64'));
  for (const pass of ['paint', 'lit', 'clay']) {
    for (const [vn, a] of HEADS) save(`head-${vn}-${pass}`, await page.evaluate(([p, a]) => window.shot(p, 'head', a, 1200, 1500), [pass, a]));
    for (const [vn, a] of BODY) { if (pass === 'lit') continue; save(`body-${vn}-${pass}`, await page.evaluate(([p, a]) => window.shot(p, 'body', a, 1000, 1700), [pass, a])); }
  }
  await page.evaluate(() => window.unload());
}
await browser.close(); srv.close();
if (errs.length) process.exit(1);
