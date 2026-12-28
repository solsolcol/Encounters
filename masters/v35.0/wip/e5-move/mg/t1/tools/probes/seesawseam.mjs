/* v29.0 · R78: THE SEESAW SEAM PROVED ON ITS OWN (fixturetest.mjs's three seesaw checks, word for word, without the rest of
   its two hundred: on this box the whole fixture times out at a different early step on each run, the page's frames
   stalling under load). The fixture chapter (?ch=chtest), Start, then: left alone it SLIPS to the ground and is lost (the
   floor paid, the chapter told); tapped on its HIGH side by real PointerEvents every frame it is HELD to the end and pays;
   and the keys: D steps the right side down, A the left.
     CHROMIUM_PATH=... node tools/probes/seesawseam.mjs           (exit 1 on any false check) */
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const errs = [], sep = PAGE.includes('?') ? '&' : '?';
const b = await chromium.launch(LAUNCH);
const p = await b.newPage({ viewport: { width: 900, height: 600 } });
p.on('pageerror', e => errs.push('pageerror: ' + e.message));
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(300000);
await p.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 300000 });
await p.click('#startBtn');
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000 });
await p.evaluate(() => { window.__enc.stats.sanity = 100; });
async function runEvent(opts, drive) {
  await p.evaluate(o => {
    window.__evR = null;
    if (o.slipTag) { const t = o.slipTag; o.onSlip = () => { window[t] = (window[t] || 0) + 1; }; }
    window.__enc.kit.event(o).then(r => { window.__evR = r; });
  }, opts);
  await p.waitForFunction(() => { const d = window.__enc.kitDebug(); return window.__evR !== null || !!(d.event && d.event.started); }, null, { timeout: 300000 });
  if (drive && await p.evaluate(() => window.__evR === null)) await drive();
  await p.waitForFunction(() => window.__evR !== null, null, { timeout: 600000 });
  return p.evaluate(() => window.__evR);
}
const untilT = t => p.waitForFunction(x => { const d = window.__enc.kitDebug(); return !!d.event && d.event.t >= x; }, t, { timeout: 300000 });
const K = {};
let r = await runEvent({ kind: 'seesaw', secs: 4, push0: 2.5, push1: 2.5, inst: 1.4, flipGap0: 9, flipGap1: 9, grace: 0.5, lead: 0.2,
                         award: { stat: 'awareness', lo: -3, hi: 2 }, slipTag: '__wslip' }, null);
K.evSeesawSlips = r.kind === 'seesaw' && !r.ok && r.delta === -3 && await p.evaluate(() => window.__wslip >= 1);
console.log('slips', JSON.stringify(r));
r = await runEvent({ kind: 'seesaw', secs: 3, push0: 0.3, push1: 0.3, inst: 0.3, damp: 3, tap: 0.6, flipGap0: 1.0, flipGap1: 1.0, band: 0.35,
                     grace: 30, lead: 0.2, award: { stat: 'awareness', lo: -3, hi: 2 } }, async () => {
  await p.evaluate(() => new Promise(done => {
    const host = document.getElementById('event');
    const fire = (type, cx) => host.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 9, isPrimary: true, clientX: cx, clientY: innerHeight * 0.5, bubbles: true, cancelable: true }));
    const f = () => {
      if (window.__evR !== null) return done();
      const d = window.__enc.kitDebug().event;
      if (d && d.started && !d.briefing && d.t > 0.25 && Math.abs(d.sa) > 0.04) { const x = d.sa > 0 ? innerWidth * 0.15 : innerWidth * 0.85; fire('pointerdown', x); fire('pointerup', x); }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }));
});
K.evSeesawHeld = r.kind === 'seesaw' && r.ok && r.score >= 0.5 && r.delta > 0 && r.hits > 0;
console.log('held', JSON.stringify(r));
r = await runEvent({ kind: 'seesaw', secs: 600, push0: 0, push1: 0, inst: 0, damp: 0.5, tap: 0.3, flipGap0: 999, flipGap1: 999, grace: 999, lead: 0.1 }, async () => {
  await untilT(0.3);
  const a0 = await p.evaluate(() => window.__enc.kitDebug().event.sa);
  for (let i = 0; i < 3; i++) { await p.keyboard.press('KeyD'); }
  await p.waitForFunction((a) => { const d = window.__enc.kitDebug().event; return !d || d.sa > a + 0.05; }, a0, { timeout: 120000 }).catch(() => {});
  const a1 = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d ? d.sa : null; });
  for (let i = 0; i < 6; i++) { await p.keyboard.press('KeyA'); }
  await p.waitForFunction((a) => { const d = window.__enc.kitDebug().event; return !d || d.sa < a - 0.05; }, a1, { timeout: 120000 }).catch(() => {});
  const a2 = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d ? d.sa : null; });
  K.evSeesawKeys = a1 != null && a2 != null && a1 > a0 + 0.05 && a2 < a1 - 0.05;
  console.log('keys', a0, a1, a2);
  await p.evaluate(() => { if (window.__enc.kitDebug().event) window.__enc.kit.abortEvent(); });
});
console.log(JSON.stringify(K), 'errors', errs.length ? errs : 'none');
await b.close();
process.exit(Object.values(K).every(Boolean) && Object.keys(K).length === 3 && !errs.length ? 0 : 1);
