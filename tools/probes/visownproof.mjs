/* v33.0 (build 128, R31): fixturetest's visionOwnAfterChange, run alone on a build (ENC_DIST) so the case can be proved by a
   throwaway copy of the engine with the fix taken out (it must fail there and pass on the build itself).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... node tools/probes/visownproof.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH); const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 240000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 600000);
const r = await p.evaluate(() => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.vision, R = {};
  R.before = E.vision().own === true;
  C.vision = Object.assign({}, had, { sound: Object.assign({}, had.sound || {}, { on: 'fixtureVisOn' }) }); E.kitReset();
  let v = E.vision(); R.taken = v.own === true && v.sound === 'fixtureVisOn' && v.on === false && v.r === 0;
  E.kitReset(); v = E.vision(); R.kept = v.own === true && v.sound === 'fixtureVisOn';
  C.vision = had; E.kitReset(); v = E.vision(); R.back = v.own === true && v.sound === ((had.sound || {}).on || null);
  return R;
});
console.log(JSON.stringify(r), 'PASS:', !!(r.before && r.taken && r.kept && r.back), 'errors:', errs.length);
await b.close();
