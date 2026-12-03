/* v29.1 (R115): WHERE ON THE TRAY THE PLAYER'S OWN HAND DOES NOT COVER, in episode 4 chapter 1. Chad, 3 Dec 2026, of the
   report's "after you choose on the tray, your own hand covers most of the Phra Ngan. Should I move it a few cm on the
   tray?": "Do all of it". The chapter booted on a phone, the items' bookmark applied, a piece chosen through the choice
   window's own taps (CHOOSE: 1 the takrut, 2 the pha yant; the Phra Ngan stays on the tray), play back with his look on the
   tray; then every point of a grid over the tray's top (tray-local x, z, every 2 cm inside its 0.2 m rim) carried to the
   screen 5 cm up (the middle of a piece standing there), in CSS pixels, with the three pieces' own places; and a picture
   at the phone's real size drawn at two pixels a point. OUT/grid.json holds the table.
     ENC_DIST=<snap> CHROMIUM_PATH=... [CHOOSE=1|2] [OUT=dir] [SWAPJS=e4c1=<file>] sh tools/bslot.sh node tools/probes/traygrid.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/traygrid'; fs.mkdirSync(OUT, { recursive: true });
const CHOOSE = +(process.env.CHOOSE || 1);
const b = await chromium.launch(LAUNCH);
/* (v29.1, R116) W, H: a low phone (360 x 780, the house's VIEW=low) or any other size; two pixels a point */
const ctx = await b.newContext({ viewport: { width: +(process.env.W || 390), height: +(process.env.H || 844) }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
await p.goto(PAGE + '?ch=e4c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wall(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('items'));
await p.waitForFunction(() => window.__enc.getState() === 'choose', null, { timeout: 900000, polling: 300 });
await wall(1500);
const card = await p.evaluate((i) => { const r = document.querySelector(`#choList .choCard[data-i="${i}"]`).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, CHOOSE);
await p.touchscreen.tap(Math.round(card[0]), Math.round(card[1])); await wall(500);
const ok = await p.evaluate(() => { const r = document.getElementById('choOk').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
await p.touchscreen.tap(Math.round(ok[0]), Math.round(ok[1]));
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 200 });
await wall(2500);
const grid = await p.evaluate(() => {
  const E = window.__enc, cam = E.camera; let tray = null;
  E.scene.traverse(o => { if (!tray && o.userData && o.userData.pieces && o.userData.env) tray = o; });
  if (!tray) return { tray: 'NOT FOUND' };
  cam.updateMatrixWorld(true); tray.updateWorldMatrix(true, true);
  const V = cam.position.constructor;
  const at = (x, y, z) => { const v = tray.localToWorld(new V(x, y, z)).project(cam); return [Math.round((v.x * 0.5 + 0.5) * innerWidth), Math.round((-v.y * 0.5 + 0.5) * innerHeight)]; };
  const pts = [];
  for (let x = -0.16; x <= 0.161; x += 0.02) for (let z = -0.16; z <= 0.161; z += 0.02) if (Math.hypot(x, z) <= 0.155) pts.push({ x: +x.toFixed(2), z: +z.toFixed(2), s: at(x, 0.143, z) });
  const pieces = {}; for (const [k, g] of Object.entries(tray.userData.pieces)) pieces[k] = { local: [g.position.x, g.position.z].map(v => +v.toFixed(3)), shown: g.visible, s: at(g.position.x, 0.143, g.position.z) };
  return { pitch: +E.pitch.rotation.x.toFixed(3), pieces, rim: [[0, 0.2], [0.2, 0], [0, -0.2], [-0.2, 0]].map(([x, z]) => ({ x, z, s: at(x, 0.093, z) })), pts };
});
fs.writeFileSync(`${OUT}/grid.json`, JSON.stringify(grid));
console.log('pitch', grid.pitch, 'pieces', JSON.stringify(grid.pieces), 'rim', JSON.stringify(grid.rim));
await p.screenshot({ path: `${OUT}/tray-after-choice.png`, timeout: 240000 });
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
