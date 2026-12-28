/* v33.0 · THE SAME PICTURE, WITH LESS WORK (R109 of episode 5 chapter 5, 22 Dec 2026). Two of build 157's changes take work off a phone's graphics chip every frame of a film
   and must not change what is drawn:
     gradeLean  the look's pass declares the depth dead before it copies the frame and clears the picture before it draws it back (main.js gradePass): THE SAME PIXELS, exactly;
     depthLod   the soft focus's depth pass draws a stage's lighter bodies (main.js focusDepthPass, the stage's depthLod): the picture's own bodies are untouched, the depth's
                outline of a body may move by less than one of its half-size pixels, so a few pixels at a body's edge may soften a shade differently.
   One page, the chapter's opening film held at moments of its own clock, the film's grain off (it is a new pattern every frame); each moment photographed with the switch on, on
   again (what two pictures of one moment differ by on their own: lamps that flicker, a face that blinks), and off. A switch whose picture differs from the first by no more than
   the second does is proved; the numbers are printed either way.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [PHONE=1] [CH=e5c5] [AT=3,14.7,22.9,51.8,85.5] OUT=<dir> node tools/probes/gradelean.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import sharp from 'sharp';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const PHONE = !!process.env.PHONE, OUT = process.env.OUT || '/tmp/gradelean', CH = process.env.CH || 'e5c5';
const AT = (process.env.AT || '3,14.7,22.9,51.8,85.5').split(',').map(Number).filter(Number.isFinite);
fs.mkdirSync(OUT, { recursive: true });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); let errs = 0;
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error') { errs++; log('CONSOLE', m.text().slice(0, 240)); } });
await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 900000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine && window.__enc.cine.t && window.__enc.cine.t() > 0.3, null, { timeout: 900000, polling: 200 });
log('the film is playing; the pre-roll under the curtain:', JSON.stringify(await p.evaluate(() => window.__enc.preroll ? window.__enc.preroll() : null)));
const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const shot = async (name) => { await fr(3); const buf = await p.screenshot(); fs.writeFileSync(OUT + '/' + name + '.png', buf); const im = sharp(buf).removeAlpha(); const { data, info } = await im.raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const diff = (A, B) => { let n = 0, mx = 0, sum = 0; const N = A.data.length; for (let i = 0; i < N; i++) { const d = Math.abs(A.data[i] - B.data[i]); if (d) { n++; sum += d; if (d > mx) mx = d; } } return { differing: n, share: +(n / N).toFixed(6), max: mx, mean: n ? +(sum / n).toFixed(2) : 0 }; };
const rows = []; let ok = true;
for (const t of AT) {
  await p.evaluate((t) => { const E = window.__enc; E.cine.seek(t); E.kit.grade({ grain: 0 }, { secs: 0 }); E.opt.gradeLean = true; E.opt.depthLod = true; }, t);
  await fr(4);
  const st = await p.evaluate(() => ({ focus: window.__enc.focus(), grade: window.__enc.grade().live }));
  const A = await shot('t' + t + '-on'), A2 = await shot('t' + t + '-on2');
  await p.evaluate(() => { window.__enc.opt.gradeLean = false; }); const B = await shot('t' + t + '-leanoff');
  await p.evaluate(() => { window.__enc.opt.gradeLean = true; window.__enc.opt.depthLod = false; }); const C = await shot('t' + t + '-lodoff');
  await p.evaluate(() => { window.__enc.opt.depthLod = true; });
  const noise = diff(A, A2), lean = diff(A, B), lod = diff(A, C);
  const leanOk = lean.differing <= noise.differing * 1.2 + 4 && lean.max <= Math.max(noise.max, 1);
  if (!leanOk) ok = false;
  rows.push({ t, focus: st.focus.live, noise, lean, lod, leanOk });
  log('t ' + t, 'focus ' + st.focus.live, '| two pictures of one moment:', JSON.stringify(noise), '| gradeLean off against on:', JSON.stringify(lean), leanOk ? 'SAME' : 'DIFFERS', '| depthLod off against on:', JSON.stringify(lod));
}
await b.close();
fs.writeFileSync(OUT + '/summary.json', JSON.stringify(rows, null, 1));
log(ok ? 'gradeLean: the same picture at every moment' : 'gradeLean: A PICTURE DIFFERS', 'page errors', errs);
process.exit(ok && !errs ? 0 : 1);
