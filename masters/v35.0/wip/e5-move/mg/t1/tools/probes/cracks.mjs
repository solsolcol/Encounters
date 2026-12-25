/* v29.1 (R124, from R117's desktop pass: "dotted light seams in a few walls"): CRACKS BETWEEN A SET'S PIECES, FOUND BY
   COLOUR. A hairline between two surfaces that should meet shows whatever lies behind them: often the sky or the dark, and
   on a still a few bright dots along an edge. Here the scene's background, the canvas's clear colour and the fog are made
   pure magenta, a colour nothing in the game is painted, the frame drawn again, and every magenta pixel counted and
   gathered into clusters (their place on the screen and size), the plain picture of the same frame kept beside it, so the
   seam is placed by measure, not guessed. A film reached as e5c1films reaches it and sought to
   each of TIMES (JOB=open is the opening, from Start), at W x H.
     ENC_DIST=<snap> CHROMIUM_PATH=... JOB=open TIMES=35.5,40 [W=1280 H=800] [CHFILE=<e5c1.js>] [OUT=dir]
       sh tools/bslot.sh node tools/probes/cracks.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const W = +(process.env.W || 1280), H = +(process.env.H || 800), JOB = process.env.JOB || 'open';
const TIMES = (process.env.TIMES || '35.5').split(',').map(Number);
const OUT = process.env.OUT || '/tmp/cracks'; fs.mkdirSync(OUT, { recursive: true });
const WAY = { keepsake: 'room:w,l,p,g,h,k,v', cord: 'breaking', home: 'breaking' };
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
if (process.env.CHFILE) { const src = fs.readFileSync(process.env.CHFILE); await p.route(/\/assets\/e5c1\.[0-9a-f]+\.js$/, (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: src })); }
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
if (JOB !== 'open') {
  await toPlay(p, 1500000); await p.waitForTimeout(8000);
  await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), WAY[JOB]);
  if (JOB !== 'keepsake') { await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 500 }); await p.waitForTimeout(4000); await p.evaluate((k) => window.__enc.kit.film(k), JOB); }
}
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 1500000, polling: 250 });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
for (const T of TIMES) {
  await p.evaluate((t) => window.__enc.cine.seek(t), T); await frames(3); await p.waitForTimeout(600);
  await p.screenshot({ path: `${OUT}/${JOB}-${T}-plain.png`, timeout: 240000 });
  /* magenta behind everything: the background, the clear colour and the fog (the fog is magenta too, so a far wall fogged
     toward it reads near magenta: only pure magenta pixels are counted) */
  const keep = await p.evaluate(() => { const E = window.__enc, S = E.scene, R = E.renderer;
    /* the Color class, from any painted material in the scene (the build is minified: never by name) */
    let Col = null; S.traverse(o => { if (!Col && o.material && !Array.isArray(o.material) && o.material.color && o.material.color.isColor) Col = o.material.color.constructor; });
    if (!Col) return false;
    window.__crk = { bg: S.background, fog: S.fog ? S.fog.color.clone() : null, cc: R.getClearColor(new Col()), ca: R.getClearAlpha() };
    const mag = new Col(1, 0, 1); S.background = mag; if (S.fog) S.fog.color.copy(mag); R.setClearColor(mag, 1);
    return true; });
  if (!keep) { console.log('no Color class found'); continue; }
  await frames(3); await p.waitForTimeout(400);
  const file = `${OUT}/${JOB}-${T}-magenta.png`;
  await p.screenshot({ path: file, timeout: 240000 });
  /* the clusters, read in the page from the drawn canvas's own pixels (the HUD and the bars are DOM, not the canvas) */
  const res = await p.evaluate(() => {
    const E = window.__enc, R = E.renderer, gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
    R.render(E.scene, E.camera);
    const px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const hit = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (px[i] > 235 && px[i + 1] < 25 && px[i + 2] > 235) hit.push([x, h - 1 - y]); }
    /* gather into clusters within 6 px */
    const cl = []; for (const [x, y] of hit) { let c = cl.find(q => Math.abs(q.cx - x) < 6 && Math.abs(q.cy - y) < 6) || cl.find(q => q.pts.some(([a, b2]) => Math.abs(a - x) < 4 && Math.abs(b2 - y) < 4));
      if (!c) { c = { pts: [], cx: x, cy: y }; cl.push(c); } c.pts.push([x, y]); c.cx = x; c.cy = y; }
    return { w, h, n: hit.length, clusters: cl.filter(c => c.pts.length >= 2).map(c => { const xs = c.pts.map(q => q[0]), ys = c.pts.map(q => q[1]);
      return { n: c.pts.length, x: [Math.min(...xs), Math.max(...xs)], y: [Math.min(...ys), Math.max(...ys)] }; }).sort((a, b) => b.n - a.n).slice(0, 25) }; });
  console.log(JSON.stringify({ t: T, ...res }));
  await p.evaluate(() => { const E = window.__enc, S = E.scene, k = window.__crk; S.background = k.bg; if (S.fog && k.fog) S.fog.color.copy(k.fog); E.renderer.setClearColor(k.cc, k.ca); });
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
