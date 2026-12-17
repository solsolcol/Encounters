/* e5c5skel.mjs (v33.0, M1) episode 5 chapter 5, the season's finale, pressed through from the title to one ending's card
   (END=A..D): the opening skipped by the key; his room's three orders by their hotspots; the banging found (he is put by
   the mirror's left side: a shortcut, PLAY's probes drive the real walk); his door after the knock; THE KNOCK's film; her
   room's three marks; THE MIRROR's film (not skippable the first time: waited); the decision's answer clicked; the ending
   to its card; pictures of each place into OUT (a desktop's 1280 x 800, or PHONE=1 a phone's 390 x 844 at two pixels a
   point); every page error counted, and the run exits 1 on any.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium END=A OUT=<dir> sh tools/bslot.sh node tools/probes/e5c5skel.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c5skel'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A', PHONE = !!process.env.PHONE;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c5/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); log('shot', n); };
const info = () => p.evaluate(() => { const S = window.__enc.stage; return { st: window.__enc.getState(), ...S.info().story }; });
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
/* the opening: pictures of it as it plays, then skipped */
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 }).catch(() => {});
await sleep(6000); await shot('open-a');
await sleep(8000); await shot('open-b');
await sleep(8000); await shot('open-c');
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
log('play', JSON.stringify(await info()));
await sleep(1500); await shot('room');
const press = async (id, t = 300000) => { await p.waitForFunction((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return h && h.enabled(); }, id, { timeout: t, polling: 300 });
  const ok = await p.evaluate((id) => window.__enc.stage.hotspots.find(h => h.id === id).onInteract(), id); log('pressed', id, ok, JSON.stringify(await info())); };
await press('rack');
await press('curtains'); await sleep(2500); await shot('curtains');
await press('switch'); await sleep(2500); await shot('lamps');
/* the banging: he is put by the mirror's left side once it has begun (the first blow, then within a metre) */
await p.waitForFunction(() => { const s = window.__enc.stage.info().story; return s.room && s.room.banging; }, null, { timeout: 300000, polling: 300 });
await sleep(4000);
await p.evaluate(() => { const E = window.__enc, P = E.stage.plan.SPOT.bang; E.yaw.position.set(P.x - 0.4, 1.62, P.z + 0.7); E.yaw.rotation.y = 0.5; });
await sleep(1500); await shot('mirror914');
await press('door914', 300000);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 200 }).catch(() => {});
await sleep(3500); await shot('knock-a');
await sleep(5000); await shot('knock-b');
await p.waitForFunction(() => window.__enc.getState() === 'play' && window.__enc.stage.info().phase === 'hers', null, { timeout: 300000, polling: 300 });
await sleep(1500); await shot('hers');
for (const id of ['hCase', 'hTable', 'hWindow']) await press(id, 300000);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 300000, polling: 200 }).catch(() => {});
await sleep(4000); await shot('mirror-a');
await sleep(6000); await shot('mirror-b');
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
await sleep(1500); await shot('decide');
log('decide:', await p.evaluate(() => document.getElementById('decide').innerText.replace(/\s+/g, ' ').slice(0, 500)));
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 300 }).catch(() => log('no ending film'));
await sleep(6000); await shot('end-a');
await sleep(12000); await shot('end-b');
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 300000, polling: 500 }).catch(() => {});
await sleep(2500); await shot('card');
log('end', await p.evaluate(() => window.__enc.getState()));
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 30)) console.log(' ', e);
await b.close();
process.exit(errs.length ? 1 : 0);
