/* v29.0 · THE NIGHT'S RED EDGE AND ITS SLOW BLEED, READ AS IT PLAYS (Chad, 2 Dec 2026, R105 of docs/V29.0-E5C1-PLAN.md:
   "During the playable scene where objective says something is pressing on the head, make that vignette effect red, and
   pulsing more strongly while sanity is slowly dropping"; and R103's groan as the night begins). Episode 5 chapter 1
   booted, three o'clock applied (setPhase('night'): him lying in bed), then every STEP seconds of wall time, SHOTS times:
   the pressure's own state (kit.press: k, tint, beat share, flare), his sanity, the bleed (kit.hurt: its rate, its frame),
   the objective's words, whether his groan was cued, and a phone picture at its real CSS size drawn at two pixels a point
   (the HUD shown: the sanity bar and the objective are part of what is read). GET_UP=1 gets him up after the first shot
   (the press his tap would make), so the pressure builds as he stands.
     ENC_DIST=<snap> CHROMIUM_PATH=... [SHOTS=5] [STEP=6] [GET_UP=1] [OUT=dir] sh tools/bslot.sh node tools/probes/nightred.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/nightred'; fs.mkdirSync(OUT, { recursive: true });
const SHOTS = +(process.env.SHOTS || 5), STEP = +(process.env.STEP || 6);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.setPhase('night'));
const read = () => p.evaluate(() => {
  const E = window.__enc, k = E.kit, pr = E.press ? E.press() : null, d = E.kitDebug ? E.kitDebug() : {};
  const obj = document.getElementById('objective'), info = E.stage.info(), heard = info.heard || [];   // (lines go through worldSfx: the chapter's own record)
  return { press: pr ? { k: pr.k, tint: pr.tint, beatK: pr.beatK, flare: pr.flare, beat: pr.beat, drawn: pr.drawn } : null,
           sanity: +(+k.stat('sanity')).toFixed(2), hurt: d.hurt || null, objective: obj ? obj.textContent.trim().slice(0, 80) : null,
           groan: heard.includes('zv51n0'), heard: heard.slice(-4), phase: info.phase, state: E.getState() };
});
for (let i = 0; i < SHOTS; i++) {
  const t0 = Date.now(); while (Date.now() - t0 < STEP * 1000) await frames(2);
  const r = await read();
  console.log('SHOT', i, JSON.stringify(r));
  await p.screenshot({ path: `${OUT}/night-${i}.png`, timeout: 240000 });
  if (i === 0 && process.env.GET_UP === '1') { const ok = await p.evaluate(() => { const S = window.__enc.stage; return S.dbg && S.dbg.getUp ? S.dbg.getUp() : (window.__enc.interactNow ? window.__enc.interactNow() : null); }); console.log('GET_UP', ok); }
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
