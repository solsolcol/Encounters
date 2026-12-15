/* masters/v32.0/hud/shoot.mjs · the game's HUD drawn alone and photographed (proto.html): seconds, no game booted.
     CHROMIUM_PATH=... node masters/v32.0/hud/shoot.mjs <out dir> [bg picture]      sets a, b, c at a phone's size, two pixels a point */
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const out = process.argv[2] || '/tmp/hudproto', bg = process.argv[3] || ''; fs.mkdirSync(out, { recursive: true });
const root = path.resolve(new URL('..', import.meta.url).pathname);
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u === '/bg.png' && bg ? bg : path.join(root, u);
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'image/png' }); r.end(b); }); }).listen(0);
const port = srv.address().port, b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
for (const [set, w, h, dpr] of [['a', 390, 844, 2], ['b', 390, 844, 2], ['c', 390, 844, 2], ['a', 1280, 720, 1.5]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  p.on('pageerror', e => console.log('PAGEERROR', e.message));
  await p.goto(`http://127.0.0.1:${port}/hud/proto.html?set=${set}&w=${w}&h=${h}&dpr=${dpr}${bg ? '&bg=/bg.png' : ''}`); await p.waitForFunction(() => document.title === 'drawn', null, { timeout: 20000 });
  await p.screenshot({ path: `${out}/hud-${set}-${w}.png` }); await p.close(); console.log('shot', set, w); }
await b.close(); srv.close();
