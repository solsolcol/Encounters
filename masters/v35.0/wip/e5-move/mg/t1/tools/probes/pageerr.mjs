/* pageerr.mjs (v32.0, 16 Dec 2026): a page that never boots, read. A chapter opened with ?ch=<CH> and, for SECS seconds,
   every page error and console message printed as it comes, with whether the engine's handle (window.__enc) has appeared:
   for a build whose boot hangs before any harness can ask it anything.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium CH=e5c4 [SECS=90] sh tools/bslot.sh node tools/probes/pageerr.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const CH = process.env.CH || 'e5c4', SECS = +(process.env.SECS || 90);
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const t0 = Date.now(), at = () => ((Date.now() - t0) / 1000).toFixed(1) + 's';
p.on('pageerror', e => console.log(at(), 'PAGEERROR', (e.stack || e.message).slice(0, 900)));
p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log(at(), 'CONSOLE', m.type(), m.text().slice(0, 400)); });
await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 300000 }).catch(e => console.log(at(), 'GOTO', e.message));
for (let i = 0; i < SECS / 5; i++) { await p.waitForTimeout(5000); const r = await p.evaluate(() => ({ enc: !!window.__enc, st: window.__enc && window.__enc.getState ? window.__enc.getState() : null })).catch(e => ({ err: e.message }));
  console.log(at(), JSON.stringify(r)); if (r.enc) break; }
await b.close();
