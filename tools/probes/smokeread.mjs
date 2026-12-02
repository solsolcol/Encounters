/* v29.0 (R94, 2 Dec 2026): THE CORD FILM'S SMOKE, READ IN THE PAGE. Its sprites at a few moments of the film (how many are
   shown, their opacity, where they stand and where on the screen), photographed once through the film's own Spirit
   Vision (it opens at the snap: the world a black-and-white negative) and once with the vision kept shut (the kit's
   vision answering its state and opening nothing). The film is reached from the breaking with the vision let go first
   (lensclip VISOFF), as play does.
     ENC_DIST=<snap> CHROMIUM_PATH=... [TS=3.4,4.7] [COLOR=2a2420] [OUT=dir] sh tools/bslot.sh node tools/probes/smokeread.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH } from '../../testlib.mjs';
import { VIEWS, boot, reachFilm } from './lensclip.mjs';
const OUT = process.env.OUT || '/tmp/smokeread'; fs.mkdirSync(OUT, { recursive: true });
const TS = (process.env.TS || '3.4,4.7').split(',').map(Number), COLOR = parseInt(process.env.COLOR || '2a2420', 16);
const log = (...a) => console.log(...a), errs = [];
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ ...VIEWS.phone, deviceScaleFactor: 2 });
const p = await ctx.newPage();
await boot(p, 'e5c1', log, errs);
process.env.VISOFF = '1';
await reachFilm(p, 'cord@breaking', { PHONE: true });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const read = (COLOR) => p.evaluate((COLOR) => {
  const E = window.__enc, cam = E.camera, V = cam.position.constructor, out = { shown: 0, ops: [], ndc: [], world: [] };
  E.scene.traverse(q => { if (!q.isSprite || !q.material || !q.material.color) return;
    if (q.material.color.getHex() !== COLOR) return;
    if (!q.visible) return;
    out.shown++; out.ops.push(+q.material.opacity.toFixed(2));
    const w = q.getWorldPosition(new V()); out.world.push([+w.x.toFixed(2), +w.y.toFixed(2), +w.z.toFixed(2), +q.scale.x.toFixed(2)]);
    const n = w.clone().project(cam); out.ndc.push([+n.x.toFixed(2), +n.y.toFixed(2)]); });
  const v = E.kit.vision ? E.kit.vision() : null; out.vision = v ? { on: v.on, k: v.k, r: v.r } : null;
  return out; }, COLOR);
for (const t of TS) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(4);
  const r = await read(COLOR), ys = r.ndc.map(n => n[1]), inBand = r.ndc.filter(n => Math.abs(n[0]) <= 1 && Math.abs(n[1]) <= 0.78).length;
  log('VIS', t, JSON.stringify({ shown: r.shown, inBand, ndcY: ys.length ? [Math.min(...ys), Math.max(...ys)] : null, vision: r.vision, ops: r.ops.slice(0, 12), world: r.world.slice(0, 3) }));
  await p.screenshot({ path: `${OUT}/vis-${t}.png`, timeout: 240000 });
}
/* the vision kept shut: the kit's vision answers its state but opens nothing */
await p.evaluate(() => { const k = window.__enc.kit; if (!k.__vis) { k.__vis = k.vision; k.vision = (a) => (a === undefined ? k.__vis() : null); } k.__vis(null); k.__vis(false); });
await p.waitForFunction(() => { const v = window.__enc.kit.__vis(); return !v || (!v.on && !(v.k > 0.001)); }, null, { timeout: 180000, polling: 500 }).catch(() => log('vision did not shut'));
for (const t of TS) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(4);
  const r = await read(COLOR); log('PLAIN', t, JSON.stringify({ shown: r.shown, vision: r.vision, ops: r.ops.slice(0, 12) }));
  await p.screenshot({ path: `${OUT}/plain-${t}.png`, timeout: 240000 });
}
log('errors', errs.length ? errs.join('\n') : 'none');
await b.close();
