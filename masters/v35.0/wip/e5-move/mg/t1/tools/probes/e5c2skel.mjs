/* e5c2skel.mjs (v30.0, WORDS, M1) the skeleton of episode 5 chapter 2 pressed through from the title to one ending's card
   (END=A..D): its orders by the stage's own hotspots (a shortcut: PLAY's probes drive the real input), the tug of war by a real
   START and a held mouse, the films skipped by the key, the decision's answer clicked; pictures of the event, the films, the
   decision, the ending and its card into OUT; every page error counted.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium END=A OUT=<dir> sh tools/bslot.sh node tools/probes/e5c2skel.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c2skel'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c2/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 200)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
log('play', JSON.stringify(await p.evaluate(() => window.__enc.stage.info().story)));
const press = async (id) => { await p.waitForFunction((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return h && h.enabled(); }, id, { timeout: 300000, polling: 300 });
  const ok = await p.evaluate((id) => window.__enc.stage.hotspots.find(h => h.id === id).onInteract(), id); log('pressed', id, ok, await p.evaluate(() => window.__enc.stage.info().mark)); };
for (const id of ['table', 'lay', 'check', 'draw']) await press(id);
await p.waitForFunction(() => { const e = document.getElementById('event'); return e && !e.classList.contains('hide'); }, null, { timeout: 120000, polling: 300 });
await sleep(1500); await p.screenshot({ path: OUT + '/tug-brief.png' });
setTimeout(() => p.screenshot({ path: OUT + '/tug-run.png' }).catch(() => {}), 12000);
log('event', await p.evaluate(() => document.getElementById('evLabel').textContent), '|', await p.evaluate(() => document.getElementById('evPrompt').textContent));
{ const r = await p.evaluate(() => { const q = document.getElementById('evBtn').getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }); await p.mouse.click(r.x, r.y); } await sleep(800);
await p.mouse.move(640, 400); await p.mouse.down();
await p.waitForFunction(() => { const e = document.getElementById('event'); return !e || e.classList.contains('hide'); }, null, { timeout: 200000, polling: 500 }).catch(() => log('the event did not end in 200 s'));
await p.mouse.up();
log('after the tug', await p.evaluate(() => window.__enc.getState()), await p.evaluate(() => window.__enc.stage.info().phase));
for (let i = 0; i < 2; i++) {
  await p.waitForFunction(() => window.__enc.getState() === 'cine' || window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
  if (await p.evaluate(() => window.__enc.getState() === 'cine')) { await sleep(5000); await p.screenshot({ path: OUT + `/film${i}.png` }); await p.waitForFunction(() => !window.__enc.cine.active() || window.__enc.cine.t() > 3.1, null, { timeout: 60000 }); await p.keyboard.press('KeyE'); await sleep(1500); }
}
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
log('sit', JSON.stringify(await p.evaluate(() => window.__enc.stage.info())));
for (const id of ['tap', 'besidehim']) await press(id);
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
await sleep(2500); await p.screenshot({ path: OUT + '/decide.png' });
log('decide:', await p.evaluate(() => document.getElementById('decide').innerText.replace(/\s+/g, ' ').slice(0, 400)));
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 300000, polling: 200 });
await sleep(6000); await p.screenshot({ path: OUT + `/end${K}.png` });
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 300000, polling: 300 });
await sleep(3000); await p.screenshot({ path: OUT + `/card${K}.png` });
log('after the ending:', await p.evaluate(() => window.__enc.getState()), (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').slice(0, 300));
log('errors', errs.length); for (const e of errs.slice(0, 20)) console.log('  ' + e);
await b.close();
