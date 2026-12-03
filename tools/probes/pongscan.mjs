/* v29.1 (R113): EVERY FRAME PONG IS IN, THROUGH THE FILMS THAT SEAT HIM ON THE FLOOR. Chad, 3 Dec 2026, of the man behind
   Lersi Chin (he wrote "Ton"; the man is Pong): "he should be seated on the floor next to or behind lersi chin. Make sure
   this does not break the framing of all relevant cutscenes or gameplay sections"; then "Make sure all the changes i asked
   for are thoroughly and comprehensively checked". pongfilms.mjs photographed fixed moments, and every one of them was a
   close shot of Lersi Chin alone: a moment chosen beforehand cannot say where Pong is seen. So this one READS each film:
   episode 4 chapter 2 booted, the clearing's bookmark applied, each film that has him in it (the visit, the examination,
   the clearing) played from play and sought every STEP seconds (a seek pauses it; every picture is a function of the
   film's clock); at each, every 40th point of his drawn skin, posed (SkinnedMesh.getVertexPosition) and carried to the
   screen; what share of those points falls inside the picture between the letterbox bars, and the box they make there.
   Then, for each stretch he is in view, the frame where he is biggest and its first and last, photographed at the
   screen's real size, and a line naming each. A run's table is written to OUT/scan.json.
     ENC_DIST=<snap> CHROMIUM_PATH=... VIEW=phone|desktop [OUT=dir] [STEP=0.25] [FILMS=visit,exam,clear] [SWAPJS=e4c2=<file>]
       sh tools/bslot.sh node tools/probes/pongscan.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const OUT = (process.env.OUT || '/tmp/pongscan') + '-' + VIEW; fs.mkdirSync(OUT, { recursive: true });
const STEP = +(process.env.STEP || 0.25);
const FILMS = (process.env.FILMS || 'visit,exam,clear').split(',').filter(Boolean);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
/* (R115) SWAPJS=e4c2=<file>: the chapter served from a file (a candidate's assembly), nothing else changed */
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const bookmark = async (ph) => {
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 300 });
  await p.waitForFunction(() => { const S = window.__enc.stage; return S.cast.pong && S.cast.pong.ready && S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 500 });
};
/* where Pong is on screen now: the share of his sampled skin inside the picture (between the bars), its box in CSS px */
const read = () => p.evaluate(() => {
  const E = window.__enc, P = E.stage.cast.pong, cam = E.camera;
  const out = { t: +E.cine.t().toFixed(2), fov: +cam.fov.toFixed(1) };
  if (!P || !P.group.visible) { out.vis = false; return out; }
  let q = P.group, shown = true; while (q) { if (!q.visible) shown = false; q = q.parent; }
  out.vis = shown; if (!shown) return out;
  cam.updateMatrixWorld(true); P.group.updateWorldMatrix(true, true);
  const bars = ['barTop', 'barBot'].map(id => document.getElementById(id)).filter(Boolean);
  let y0 = 0, y1 = innerHeight;
  for (const bEl of bars) { const r = bEl.getBoundingClientRect(); if (r.height > 0 && getComputedStyle(bEl).display !== 'none') { if (r.top <= 1) y0 = Math.max(y0, r.bottom); else y1 = Math.min(y1, r.top); } }
  const V = cam.position.constructor; const v = new V();
  let n = 0, inn = 0, bx = [1e9, -1e9], by = [1e9, -1e9];
  P.group.traverse(o => { if (!o.isMesh || !o.visible) return; const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 40) {
      if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i);
      v.applyMatrix4(o.matrixWorld); n++;
      const s = v.clone().project(cam); if (s.z < -1 || s.z > 1) continue;
      const px = (s.x * 0.5 + 0.5) * innerWidth, py = (-s.y * 0.5 + 0.5) * innerHeight;
      if (px < 0 || px > innerWidth || py < y0 || py > y1) continue;
      inn++; bx = [Math.min(bx[0], px), Math.max(bx[1], px)]; by = [Math.min(by[0], py), Math.max(by[1], py)];
    } });
  out.n = n; out.share = n ? +(inn / n).toFixed(3) : 0;
  if (inn) out.box = [Math.round(bx[0]), Math.round(by[0]), Math.round(bx[1]), Math.round(by[1])];
  out.area = inn ? Math.round((bx[1] - bx[0]) * (by[1] - by[0])) : 0;
  out.pos = [P.group.position.x, P.group.position.z, P.sitW].map(x => +(+x).toFixed(2));
  return out;
});
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(6000);
const table = {};
for (const film of FILMS) {
  /* (R113) the examined bookmark: 'clearing:k,b,tA' starts the examination film by itself 0.6 s after it is applied (applyPhase:
     told, not examined), so a film asked for after that was refused and the EXAMINATION was photographed under its name */
  await bookmark('clearing:k,b,tA,x');
  const okFilm = await p.evaluate((k) => window.__enc.kit.film(k), film); console.log(el(), 'film', film, okFilm);
  if (okFilm !== true) { console.log('FAIL: the film', film, 'was refused'); process.exitCode = 1; await b.close(); process.exit(1); }
  await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
  const dur = await p.evaluate(() => window.__enc.cine.dur());
  const rows = [];
  for (let t = 0; t < dur - 0.05; t += STEP) {
    await p.evaluate((t) => window.__enc.cine.seek(t), t);
    await frames(2);
    rows.push(await read());
  }
  table[film] = rows;
  /* the stretches he is in view (a share of 2 % or more of his points inside the picture) */
  const spans = []; let cur = null;
  for (const r of rows) { const on = r.vis && r.share >= 0.02;
    if (on && !cur) cur = { a: r, z: r, big: r }; else if (on) { cur.z = r; if (r.area > cur.big.area) cur.big = r; }
    else if (cur) { spans.push(cur); cur = null; } }
  if (cur) spans.push(cur);
  console.log(el(), film, 'dur', dur.toFixed(1), 'spans', spans.map(s => `${s.a.t}-${s.z.t} (biggest ${s.big.t}: share ${s.big.share}, box ${JSON.stringify(s.big.box)})`).join(' | ') || 'none');
  const pics = [...new Set(spans.flatMap(s => [s.a.t, s.big.t, s.z.t]))];
  for (const t of pics) {
    await p.evaluate((t) => window.__enc.cine.seek(t), t);
    await frames(3); await p.waitForTimeout(1200);
    const r = await read();
    await p.screenshot({ path: `${OUT}/${film}-${String(t.toFixed(2)).replace('.', '_')}.png`, timeout: 240000 });
    console.log(el(), 'PIC', film, t, JSON.stringify(r));
  }
  await p.evaluate(() => { const C = window.__enc.cine; C.seek(C.dur() - 0.05); C.resume(); });
  await p.waitForFunction(() => !window.__enc.cine.active(), null, { timeout: 900000, polling: 300 });
}
fs.writeFileSync(`${OUT}/scan.json`, JSON.stringify(table));
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
