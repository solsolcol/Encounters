/* how fast is a frame here, by each way of drawing in software: node farm-with/glbench.mjs <chapter> */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../testlib.mjs';
const K = process.argv[2] || 'ch1', W = +(process.env.VW || 1280), H = +(process.env.VH || 720), T0 = Date.now();
const b = await chromium.launch(LAUNCH), p = await b.newPage({ viewport: { width: W, height: H } }); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(300000);
await p.goto(PAGE + '?ch=' + K, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 300000 });
const gl = await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g && g.getExtension('WEBGL_debug_renderer_info'); return g ? g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER) : 'NO WEBGL2'; });
await p.evaluate(() => document.getElementById('startBtn').click()); await toPlay(p); const t1 = Date.now();
const r = await p.evaluate((ms) => new Promise(ok => { let n = 0; const t0 = performance.now(), f = () => { n++; const d = performance.now() - t0; d < ms ? requestAnimationFrame(f) : ok([n, d / n]); }; requestAnimationFrame(f); }), 25000);
await p.screenshot({ path: (process.env.FARM_OUT || '/tmp') + '/' + (process.env.TAG || 'x') + '-' + K + '.png', timeout: 120000 }).catch(e => errs.push('no picture: ' + e.message.split('\n')[0]));
console.log(`${process.env.TAG || 'x'} · ${K} · ${r[1].toFixed(0)} ms a frame (${r[0]} in 25 s) · to play ${((t1 - T0) / 1000).toFixed(0)} s · ${gl} · page errors ${errs.length}${errs[0] ? ': ' + errs[0].slice(0, 120) : ''}`);
await b.close();
