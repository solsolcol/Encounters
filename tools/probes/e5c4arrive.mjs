/* e5c4arrive.mjs (v32.0, M9 CP9.7) · THE ADVANCE INTO EPISODE 5 CHAPTER 4 FROM CHAPTER 3'S LAST FRAME, the natural way in (R50 of
   episode 5 chapter 2: a probe that loads ?ch= fresh cannot see what the chapter before leaves behind). Chapter 3 booted and
   put at its question (its phase 'lift'), the decision opened as play opens it (the engine's interact), an answer CLICKED,
   its ending's film let run a moment and skipped, the file's card and the chapter's card each closed by a real click on
   their buttons, so the engine's own advance builds chapter 4 over chapter 3's world. Then chapter 4's opening is
   photographed at the hawker centre and SKIPPED THERE, play read where it lands (the walk in begun, the village drawn, the
   sky with the lens, no page error), photographed. Desktop.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [END=A] sh tools/bslot.sh node tools/probes/e5c4arrive.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4arrive'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c4|e5c3|worldTick/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const shot = async (n) => { await frames(3); await sleep(900); await p.screenshot({ path: `${OUT}/${n}.png` }); console.log('shot', n); };
const clickId = async (id) => { const r = await p.evaluate((id) => { const el = document.getElementById(id); if (!el) return null; const q = el.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width }; }, id);
  if (!r || !r.w) throw new Error('no button ' + id); await p.mouse.click(r.x, r.y); };
const shown = (id) => p.evaluate((id) => { const el = document.getElementById(id); return !!el && !el.classList.contains('hide') && getComputedStyle(el).display !== 'none'; }, id);
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready(); } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* chapter 3 at its question: the lobby lift's doors open on its question (its phase 'lift') */
await p.evaluate(() => window.__enc.stage.applyPhase('lift'));
const t0 = Date.now();
while (Date.now() - t0 < 240000) {
  if (await p.evaluate(() => window.__enc.getState() === 'decide')) break;
  await p.evaluate(() => { try { window.__enc.interactNow(); } catch {} }); await sleep(1500);
}
if (!(await p.evaluate(() => window.__enc.getState() === 'decide'))) throw new Error('chapter 3 never opened its question');
await sleep(1200);
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active() && window.__enc.cine.t() > 3.2, null, { timeout: 300000, polling: 300 });
console.log('chapter 3 ending', K, 'playing; skipped at', await p.evaluate(() => window.__enc.cine.t().toFixed(1)));
await p.evaluate(() => window.__enc.cine.skip());
/* the file's card, then the chapter's: each closed by a real click on its own button */
await p.waitForFunction(() => { const el = document.getElementById('result'); return el && !el.classList.contains('hide'); }, null, { timeout: 300000, polling: 300 });
/* (its button waits, unseen and unpressable, until the teaching has typed out and his lines under it are said: `waiting`) */
await p.waitForFunction(() => { const el = document.getElementById('nextBtn'); return el && !el.classList.contains('waiting') && parseFloat(getComputedStyle(el).opacity) > 0.95; }, null, { timeout: 300000, polling: 300 });
await sleep(800); await shot('arrive-0-result'); await clickId('nextBtn');
await p.waitForFunction(() => { const el = document.getElementById('complete'); return el && !el.classList.contains('hide'); }, null, { timeout: 300000, polling: 300 });
await p.waitForFunction(() => { const el = document.getElementById('againBtn'); return el && !el.classList.contains('waiting') && parseFloat(getComputedStyle(el).opacity) > 0.95 && el.getBoundingClientRect().width > 0; }, null, { timeout: 300000, polling: 300 });
await sleep(2500); await shot('arrive-1-complete'); await clickId('againBtn');
/* chapter 4's opening, at the hawker centre; skipped there */
await p.waitForFunction(() => { try { return window.__enc.stage && window.__enc.stage.plan && window.__enc.stage.plan.HILLTOP && window.__enc.cine.active() && window.__enc.cine.t() > 1.2; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
console.log('arrived: e5c4, opening at', await p.evaluate(() => window.__enc.cine.t().toFixed(1)));
await p.evaluate(() => window.__enc.cine.seek(3.0)); await shot('arrive-2-opening');
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await frames(6); await sleep(1500);
const r1 = await p.evaluate(() => { const E = window.__enc, sc = E.scene, V = E.yaw.position.constructor, cam = new V(); E.camera.getWorldPosition(cam);
  let sky = null, vil = null; sc.traverse(o => { if (/night sky/.test(o.name) && o.isMesh && !sky) sky = o; if (o.name === "the village's edge") vil = o; });
  const sp = new V(); if (sky) sky.getWorldPosition(sp);
  const I = E.stage.info();
  return { state: E.getState(), phase: I.phase, applied: I.applied, look: I.world && I.world.look, village: !!vil && vil.visible, cam: [cam.x, cam.y, cam.z].map(v => +v.toFixed(2)),
           skyNear: sky ? +sp.distanceTo(cam).toFixed(2) : null, nine: Object.keys(E.stage.dbg.cast).filter(n => E.stage.dbg.cast[n].ready).length }; });
console.log('in play:', JSON.stringify(r1));
await shot('arrive-3-play');
const ok = r1.state === 'play' && r1.phase === 'in' && r1.applied && r1.village && r1.nine === 9;
console.log(ok ? 'ARRIVE OK' : 'ARRIVE FAILED');
console.log(errs.length ? errs.join('\n') : 'ERRORS 0');
await b.close();
process.exit(ok && !errs.some(e => e.startsWith('PAGEERROR')) ? 0 : 1);
