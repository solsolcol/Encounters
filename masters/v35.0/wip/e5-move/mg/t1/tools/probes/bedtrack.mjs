/* bedtrack.mjs (v33.0, CP8.4 of docs/V33.0-E5C5-BUILD.md) · WHAT A CHAPTER'S OWN FRAME PUTS UNDER A FILM, read off the film's
   clock. tools/probes/mixrender.mjs renders the cues a film schedules (voicescan lists them); episode 5 chapter 5's films
   set their beds and their music from their own frame instead (c_play.js bedsFilm, every frame, from the film's clock and
   the exchange's live state), so nothing of them was in the render. This plays each film as filmpace.mjs plays it, seeks it
   every STEP seconds and reads the bed levels the frame asked for (stage.dbg.beds), each named by its sample
   (stage.dbg.bedSnd); written as { label: { sample: [[t, gain], ...] } } under voicescan's labels, for mixrender's BEDS.
   A film that asks nothing of the beds keeps what was playing: such a stretch is written as nothing (the render then
   plays none of the beds there: read its numbers with that in mind).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... CH=e5c5 ASK=ask JOBS='OPEN,FILM=knock,END=A' [STEP=0.1] OUT=<file.json>
       sh tools/bslot.sh node tools/probes/bedtrack.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const CH = process.env.CH || 'e5c5', ASK = process.env.ASK || 'ask', STEP = +(process.env.STEP || 0.1), OUT = process.env.OUT || '/tmp/bedtrack.json';
const JOBS = (process.env.JOBS || 'OPEN').split(',').filter(Boolean);
const out = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
for (const job of JOBS) {
  const [kind, arg] = job.split('=');
  const label = kind === 'OPEN' ? 'opening film' : kind === 'FILM' ? 'film ' + arg : 'ending ' + arg;
  if (out[label]) { console.log(label, 'already read'); continue; }
  const b = await chromium.launch(LAUNCH);
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  if (kind !== 'OPEN') {
    await toPlay(p, 900000);
    await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
    if (kind === 'FILM') { await sleep(800); await p.evaluate((k) => window.__enc.kit.film(k, {}), arg); }
    else {
      await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ASK);
      await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
      await sleep(1200);
      const i = 'ABCD'.indexOf(arg);
      const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, i);
      await p.touchscreen.tap(bt.x, bt.y);
    }
  }
  await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 600000, polling: 300 });
  await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 300000, polling: 300 });
  const rows = await p.evaluate(({ STEP }) => {
    const E = window.__enc, D = E.stage.dbg, snd = D.bedSnd || {}, dur = E.cine.dur(), tr = {};
    for (let t = 0; t <= dur + 1e-6; t += STEP) {
      E.cine.seek(t); const w = D.beds ? D.beds() : null; if (!w) continue;
      for (const [k, v] of Object.entries(w)) { const s = snd[k]; if (!s) continue; (tr[s] = tr[s] || []).push([+t.toFixed(2), +(+v).toFixed(3)]); }
    }
    return { dur, tr };
  }, { STEP });
  out[label] = rows.tr;
  fs.writeFileSync(OUT, JSON.stringify(out));
  console.log(label, rows.dur.toFixed(1), 's:', Object.entries(rows.tr).map(([s, pts]) => s + ' up to ' + Math.max(...pts.map(q => q[1])).toFixed(2)).join(', ') || 'nothing asked', errs.length ? ' ERRORS ' + errs.length : '');
  await b.close();
}
process.exit(0);
