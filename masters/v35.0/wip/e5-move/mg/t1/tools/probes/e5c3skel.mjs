/* e5c3skel.mjs (v31.0, M1) episode 5 chapter 3 pressed through from the title to one ending's card (END=A..D): the opening
   skipped by the key; his room's door by its hotspot after the knock; the lift; the fifth floor's door; THE DOOR's film (not
   skippable the first time: waited); BACK AWAY by a real START, S held to back away and Space pressed now and then; the lift;
   the decision's answer clicked; pictures of each place into OUT (a desktop's 1280 x 800, or PHONE=1 a phone's 390 x 844 at
   two pixels a point); every page error counted.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium END=A OUT=<dir> sh tools/bslot.sh node tools/probes/e5c3skel.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3skel'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A', PHONE = !!process.env.PHONE;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c3/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); log('shot', n); };
const info = () => p.evaluate(() => { const S = window.__enc.stage; return { st: window.__enc.getState(), ...S.info().story }; });
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
/* the opening: a picture of it as it plays, then skipped */
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 }).catch(() => {});
await sleep(9000); await shot('open-a');
await sleep(6000); await shot('open-b');
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
log('play', JSON.stringify(await info()));
await sleep(1500); await shot('room');
const press = async (id, t = 300000) => { await p.waitForFunction((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return h && h.enabled(); }, id, { timeout: t, polling: 300 });
  const ok = await p.evaluate((id) => window.__enc.stage.hotspots.find(h => h.id === id).onInteract(), id); log('pressed', id, ok, JSON.stringify(await info())); };
await press('door304');
await sleep(2500); await shot('knock');
/* walk him to the lift by setting where he stands (a shortcut: PLAY's probes drive the real input) */
await p.waitForFunction(() => window.__enc.stage.hotspots.find(h => h.id === 'lift3').enabled(), null, { timeout: 300000, polling: 300 });
await p.evaluate(() => { const E = window.__enc; E.yaw.position.set(0, 1.62, 2.4); E.yaw.rotation.y = 0; });
await sleep(800); await shot('corridor3');
await press('lift3');
await sleep(3000); await shot('ride');
await p.waitForFunction(() => window.__enc.stage.info().phase === 'fifth', null, { timeout: 300000, polling: 300 });
await sleep(2000); await shot('fifth');
await press('door508', 600000);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 200 }).catch(() => {});
await sleep(4500); await shot('door-a');
await sleep(4000); await shot('door-b');
await p.waitForFunction(() => { const e = document.getElementById('event'); return e && !e.classList.contains('hide'); }, null, { timeout: 300000, polling: 300 });
await sleep(1500); await shot('back-brief');
{ const r = await p.evaluate(() => { const q = document.getElementById('evBtn').getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; });
  if (PHONE) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y); }
await sleep(1200); await shot('back-a');
/* back away: S held, Space every 0.9 s */
await p.keyboard.down('KeyS');
let n = 0;
const t1 = Date.now();
while (Date.now() - t1 < 120000) {
  const s = await info(); if (s.back && s.back.liftOpen) break;
  await p.keyboard.press('Space'); n++;
  if (n === 6) await shot('back-b');
  await sleep(900);
}
await p.keyboard.up('KeyS');
log('back', JSON.stringify(await info()));
await shot('back-lift');
await press('lift5', 120000);
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
await sleep(1500); await shot('decide');
log('decide:', await p.evaluate(() => document.getElementById('decide').innerText.replace(/\s+/g, ' ').slice(0, 400)));
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 300 }).catch(() => log('no ending film'));
await sleep(6000); await shot('end-a');
await sleep(10000); await shot('end-b');
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 300000, polling: 500 }).catch(() => {});
await sleep(2500); await shot('card');
log('end', await p.evaluate(() => window.__enc.getState()));
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 30)) console.log(' ', e);
await b.close();
