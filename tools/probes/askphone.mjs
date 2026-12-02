/* v29.0 · THREE O'CLOCK'S DECISION, PHOTOGRAPHED ON A PHONE (R110, Chad's idea 1: "the city's cold glow and his phone's light on
   him at 3 AM"). Episode 5 chapter 1 booted, the decision's bookmark set (stage.setPhase('ask'): at his table, his phone in his
   hand, 3:03), photographed before the question opens over it (at about 1 s of the 2.2 s it waits), and once it is open; then
   the night itself (stage.setPhase('night'), him in bed) and once got up. A phone at its real CSS size drawn at two pixels a
   point, the HUD shown.
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] sh tools/bslot.sh node tools/probes/askphone.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/askphone'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.setPhase('ask'));
await wall(900);
await p.screenshot({ path: `${OUT}/1-ask-phone.png`, timeout: 240000 }); console.log('PIC ask (before the question)', await p.evaluate(() => window.__enc.getState()));
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 600000, polling: 300 }).catch(() => {});
await wall(1500);
await p.screenshot({ path: `${OUT}/2-ask-question.png`, timeout: 240000 }); console.log('PIC the question', await p.evaluate(() => window.__enc.getState()));
await p.evaluate(() => { const S = window.__enc.stage; if (window.__enc.getState() === 'decide' && window.__enc.decideClose) window.__enc.decideClose(); S.setPhase('night'); });
await wall(2500);
await p.screenshot({ path: `${OUT}/3-night-bed.png`, timeout: 240000 }); console.log('PIC night, in bed', await p.evaluate(() => window.__enc.getState()));
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
