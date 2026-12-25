/* v29.0 · R79/R81: A CONTINUE STRAIGHT INTO THE BREAKING, HEARD (read off the engine: a session has no ears). On a phone
   (touch: the sound is on), e5c1 booted cold, its phase set to the breaking the moment play begins (what a Continue there
   does: applyPhase), the seesaw's START pressed by a real tap; then the chant read every 0.25 s (stage.chant.state():
   sounding, cold, verse) and the pack's decoded count. Exits non-zero when the chant never sounds within 8 s of START.
     ENC_DIST=<snap> CHROMIUM_PATH=... node tools/probes/e5c1chant.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
/* (Start by a real tap: the touch is the gesture that lets the audio run) */
const sb = await p.evaluate(() => { const r = document.getElementById('startBtn').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
await p.touchscreen.tap(sb.x, sb.y);
await toPlay(p, 900000);
await p.waitForFunction(() => window.__enc && window.__enc.getState() === 'play' && window.__enc.stage, null, { timeout: 600000 });
await p.evaluate(() => window.__enc.stage.setPhase('breaking'));
const t0 = Date.now();
await p.waitForFunction(() => { const b = document.getElementById('evBtn'); return b && b.offsetParent !== null; }, null, { timeout: 300000 });
const box = await p.evaluate(() => { const r = document.getElementById('evBtn').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
await p.touchscreen.tap(box.x, box.y);
const tStart = Date.now(), rows = [];
let heard = -1;
for (let i = 0; i < 40; i++) {
  const r = await p.evaluate(() => { const c = window.__enc.stage.chant.state(), pk = window.__enc.pack ? window.__enc.pack() : null;
    return { on: c.on, cold: c.cold, sounding: c.sounding, verse: c.verse, pos: c.pos, decoded: pk ? pk.decoded : null, has: pk ? pk.decodedNames.includes('ph51ratana') : null }; });
  rows.push([((Date.now() - tStart) / 1000).toFixed(2), JSON.stringify(r)]);
  if (r.sounding && heard < 0) heard = (Date.now() - tStart) / 1000;
  if (heard >= 0 && rows.length > 6) break;
  await p.waitForTimeout(250);
}
for (const r of rows) console.log(r[0] + 's', r[1]);
console.log('brief after', ((tStart - t0) / 1000).toFixed(1), 's; chant sounding after START:', heard < 0 ? 'NEVER' : heard.toFixed(2) + ' s');
console.log('errors', errs.length ? errs.slice(0, 5) : 'none');
await b.close();
process.exit(heard < 0 || heard > 8 ? 1 : 0);
