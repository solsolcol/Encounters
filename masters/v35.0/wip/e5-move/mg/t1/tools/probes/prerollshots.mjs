/* v33.0 · THE OPENING AS IT PLAYS AFTER THE WHOLE PRE-ROLL (R109 of episode 5 chapter 5, 22 Dec 2026). The engine's hundred-and-seventh seam draws the opening's shots under the
   curtain before the film; on a box with no graphics chip its 12 s limit is met after one or two draws, so nothing here shows what a player's phone does: the WHOLE pre-roll, then
   the film from its first frame. This probe gives the pre-roll its time (PRECAP, the engine's `?prerollCap`), lets the film play as a player's does, and photographs it as its
   clock passes each moment asked for, to be laid beside the lab's pictures of the same moments: nothing of the pre-roll's staging may be left in the film.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [PHONE=1] [PRECAP=3000000] [AT=8.2,9,14.7,22.9,30,36,45,51.8] [CH=e5c5] OUT=<dir> node tools/probes/prerollshots.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const PHONE = !!process.env.PHONE, OUT = process.env.OUT || '/tmp/prerollshots', CH = process.env.CH || 'e5c5', PRECAP = +(process.env.PRECAP || 3000000);
const AT = (process.env.AT || '8.2,9,14.7,22.9,30,36,45,51.8').split(',').map(Number).sort((a, b) => a - b);
fs.mkdirSync(OUT, { recursive: true });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); let errs = 0;
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error') { errs++; log('CONSOLE', m.text().slice(0, 240)); } });
await p.goto(PAGE + '?ch=' + CH + '&prerollCap=' + PRECAP, { waitUntil: 'load', timeout: 900000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
log('start pressed');
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 3600000, polling: 1000 });
log('the film is playing; the pre-roll under the curtain:', JSON.stringify(await p.evaluate(() => window.__enc.preroll())));
const clock = () => p.evaluate(() => { const E = window.__enc; return E.getState() === 'cine' && E.cine && E.cine.t ? E.cine.t() : null; });
let k = 0;
while (k < AT.length) {
  const t = await clock(); if (t === null) { log('the film ended before', AT[k]); break; }
  if (t >= AT[k]) { const f = OUT + '/p' + AT[k].toFixed(1).padStart(5, '0') + '.jpg'; await p.screenshot({ path: f, type: 'jpeg', quality: 90 }); log('photographed', AT[k], 'at the film\'s', t.toFixed(2)); k++; continue; }
  await new Promise(r => setTimeout(r, 300));
}
await b.close();
log(k === AT.length ? 'done' : 'NOT DONE', 'page errors', errs);
process.exit(k === AT.length && !errs ? 0 : 1);
