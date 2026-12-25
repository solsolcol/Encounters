/* v29.1 (R112): THE PHRA NGAN WHERE THE PLAYER SEES IT. Chad, 3 Dec 2026: "change the nang kwak to phra ngan instead ...
   the model need to be changed, the text and description ... especially for the lersi chin episode where it is placed on
   the shelf, the size need to be adjusted so that it is big enough to be visible". Every picture at a phone's real size
   (390 x 844) drawn at two pixels a point, PNG:
     episode 4 chapter 1 — the tray's choice window (its card, name and words); the takrut chosen through the window's own
       taps, so the Phra Ngan stays on the tray: the player's own look down at it as the choice lands, and the same look
       through a narrower lens (the play lens, kit.lens); the bag with it, and its turning view (the zoom window);
     episode 4 chapter 2 — the shelf by his door seen from his place behind the counter and from two steps away, by day
       and at night (the red glow and the smoke); the examination film at the piece's beats (on its shelf, on Lersi
       Chin's palms, raised as he speaks of it, laid on the cloth); the clearing from where he kneels.
   ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] [ONLY=e4c1|e4c2] sh tools/bslot.sh node tools/probes/phrangan.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/phrangan'; fs.mkdirSync(OUT, { recursive: true });
const ONLY = process.env.ONLY || '';
const b = await chromium.launch(LAUNCH);
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
const errs = [];
async function open(key) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(key + ' PAGEERROR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' || /failed to load|threw/i.test(m.text())) errs.push(key + ' CONSOLE ' + m.text().slice(0, 200)); });
  await p.goto(PAGE + '?ch=' + key, { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 1500000);
  return { ctx, p };
}
const frames = (p, n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const wall = (p, ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
const shot = async (p, name) => { await frames(p, 2); await p.screenshot({ path: `${OUT}/${name}.png`, timeout: 240000 }); console.log(el(), 'PIC', name); };

if (ONLY !== 'e4c2') {
  const { ctx, p } = await open('e4c1');
  await wall(p, 4000);
  await p.evaluate(() => window.__enc.stage.applyPhase('items'));
  await p.waitForFunction(() => window.__enc.getState() === 'choose', null, { timeout: 900000, polling: 300 });
  await wall(p, 1500);
  await shot(p, '1-e4c1-choose');
  /* the takrut, by the window's own taps (its card, then Confirm), so the Phra Ngan stays on the tray */
  const card = await p.evaluate(() => { const r = document.querySelector('#choList .choCard[data-i="1"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await p.touchscreen.tap(Math.round(card[0]), Math.round(card[1])); await wall(p, 500);
  const ok = await p.evaluate(() => { const r = document.getElementById('choOk').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await p.touchscreen.tap(Math.round(ok[0]), Math.round(ok[1]));
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 200 });
  await wall(p, 1800);
  await shot(p, '2-e4c1-tray');
  await p.evaluate(() => window.__enc.kit.lens(26, { secs: 0 })); await wall(p, 600);
  await shot(p, '3-e4c1-tray-narrow');
  await p.evaluate(() => window.__enc.kit.lens(null, { secs: 0 })); await wall(p, 400);
  await p.evaluate(() => { const E = window.__enc; if (!E.invHas('nangkwak')) E.invAdd('nangkwak'); E.invOpen(); });
  await wall(p, 2500);
  await shot(p, '4-e4c1-bag');
  await p.evaluate(() => window.__enc.ivZoomOpen('nangkwak'));
  await p.waitForFunction(() => { const c = document.getElementById('ivZoomCv'); return c && c.width > 0; }, null, { timeout: 120000 });
  await wall(p, 9000);                                   // its full scan fetched and turning
  await shot(p, '5-e4c1-zoom');
  await wall(p, 2600);
  await shot(p, '6-e4c1-zoom-turned');
  await ctx.close();
}
if (ONLY !== 'e4c1') {
  const { ctx, p } = await open('e4c2');
  await wall(p, 5000);
  const look = async (x, y, z, yawD, pitD) => { for (let k = 0; k < 2; k++) { await p.evaluate(([x, y, z, yawD, pitD]) => { const E = window.__enc, d = Math.PI / 180;
    E.yaw.position.set(x, y, z); E.yaw.rotation.y = yawD * d; E.pitch.rotation.x = pitD * d; }, [x, y, z, yawD, pitD]); await wall(p, 700); } };
  const phase = async (ph) => { await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
    await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 }); await wall(p, 2500); };
  for (const [ph, tag] of [['shop', 'day'], ['night', 'night']]) {
    await phase(ph);
    await look(-0.25, 1.62, -2.3, 156.6, -1); await shot(p, `7-e4c2-${tag}-from-counter`);
    await look(-1.4, 1.62, 1.5, 134.7, -2); await shot(p, `8-e4c2-${tag}-shelf-near`);
  }
  await phase('clearing:k,b,tA');
  await p.evaluate(() => window.__enc.kit.film('exam'));
  await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
  for (const t of [32.5, 34.6, 37.6, 40.5, 46.0]) {
    await p.evaluate((t) => window.__enc.cine.seek(t), t);
    await frames(p, 3); await wall(p, 1200);
    await shot(p, `9-e4c2-exam-${String(t).replace('.', '_')}`);
  }
  await p.evaluate(() => { const C = window.__enc.cine; C.seek(C.dur() - 0.05); C.resume(); });
  await p.waitForFunction(() => !window.__enc.cine.active(), null, { timeout: 900000, polling: 300 });
  await phase('clearing:k,b,tA,x');
  await shot(p, '10-e4c2-clearing-kneel');
  await ctx.close();
}
console.log('errors', errs.length ? errs.slice(0, 8).join('\n') : 'none');
await b.close();
