/* v29.0 (R110): THE SEESAW'S GOOD TAP, on its own: fixturetest's seesawGood and seesawGoodAbsent run alone on the fixture
   chapter (?ch=chtest), for a box where the whole fixturetest times out earlier in its run (its press block, docs/OPEN-ITEMS.md
   E). A seesaw that does not move by itself; two taps on its right side when level (wrong steps: no burst), then one on its
   left, now its high side (a good tap: the burst, `good` and `goodL`); then the same with no `good` asked for (no class ever).
     ENC_DIST=<snap> CHROMIUM_PATH=... sh tools/bslot.sh node tools/probes/seesawgood.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
const run = async (good) => {
  await p.evaluate((good) => { window.__evR = null;
    const o = { kind: 'seesaw', secs: 600, push0: 0, push1: 0, inst: 0, damp: 0.5, tap: 0.3, wrong: 0.3, flipGap0: 999, flipGap1: 999, grace: 999, lead: 0.1 };
    if (good) o.good = { sound: 'uiclick', vol: 0.05 };
    window.__enc.kit.event(o).then(r => { window.__evR = r; }); }, good);
  await p.waitForFunction(() => { const d = window.__enc.kitDebug(); return !!(d.event && d.event.started && d.event.t >= 0.3); }, null, { timeout: 120000 });
  for (let i = 0; i < 2; i++) await p.keyboard.press('KeyD');
  await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.sa > 0.3; }, null, { timeout: 60000 }).catch(() => {});
  const g0 = await p.evaluate(() => document.getElementById('evSeesaw').classList.contains('good'));
  await p.keyboard.press('KeyA');
  const g1 = await p.waitForFunction(() => { const el = document.getElementById('evSeesaw'); return el.classList.contains('good') && el.classList.contains('goodL') && !el.classList.contains('goodR'); },
    null, { timeout: 20000, polling: 'raf' }).then(() => true).catch(() => false);
  const any = await p.evaluate(() => ['good', 'goodL', 'goodR', 'gp0', 'gp1'].some(c => document.getElementById('evSeesaw').classList.contains(c)));
  await p.evaluate(() => { if (window.__enc.kitDebug().event) window.__enc.kit.abortEvent(); });
  await p.waitForFunction(() => window.__evR !== null, null, { timeout: 60000 }).catch(() => {});
  return { g0, g1, any };
};
const withGood = await run(true), without = await run(false);
const seesawGood = !withGood.g0 && withGood.g1, seesawGoodAbsent = !without.g1 && !without.any;
console.log('seesawGood', seesawGood, JSON.stringify(withGood));
console.log('seesawGoodAbsent', seesawGoodAbsent, JSON.stringify(without));
console.log('errors', errs.length ? errs.join('\n') : 'none');
await b.close();
process.exit(seesawGood && seesawGoodAbsent && !errs.length ? 0 : 1);
