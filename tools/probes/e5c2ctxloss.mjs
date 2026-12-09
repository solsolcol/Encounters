/* v30.0 (R119, R120, 9 Dec 2026): EPISODE 5 CHAPTER 2 AFTER ITS GRAPHICS CONTEXT IS LOST AND GIVEN BACK. A phone's browser can
   take the page's WebGL context away when the device runs short of graphics memory (a chapter begun again warms its whole
   world in one go) and give it back a moment later: everything on the GPU is then gone, and only what the game can upload
   again comes back. The chapter begun from the title as the selector's tile begins it, to the closing-up's first moment of
   play; three views photographed; the context lost and given back (the browser's own WEBGL_lose_context, as a phone's would);
   the same views photographed again once the game says it is back, and every texture of the world read for whether it still
   has a picture to upload from (a canvas, an image, a bitmap not closed).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] node tools/probes/e5c2ctxloss.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c2ctx'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /context|lost|restor/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const box = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e || e.classList.contains('hide')) return null; const r = e.getBoundingClientRect(); return r.width > 0 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, sel);
await p.addInitScript((k) => { try { if (!sessionStorage.getItem('ctxInit')) { sessionStorage.setItem('ctxInit', '1'); localStorage.clear(); localStorage.setItem(k, JSON.stringify({ reached: 'e5c2', t: Date.now() })); } } catch {} }, 'mz.encounters.progress');
/* (SOFT=1: every 2D canvas the page makes is asked for with willReadFrequently, so the browser keeps its pixels in the
   page's own memory, never on the GPU: the fix tried before it is built, the GPU process crashed under it) */
if (process.env.SOFT) await p.addInitScript(() => { const g0 = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, o) { if (type === '2d' && !(o && 'willReadFrequently' in o)) o = Object.assign({}, o || {}, { willReadFrequently: true }); return g0.call(this, type, o); }; });
await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3);
await p.evaluate(() => window.__enc.startChapter('e5c2'));
for (let t0 = Date.now(); Date.now() - t0 < 1500000;) { const st = await p.evaluate(() => window.__enc.getState()); if (st === 'play') break; if (st === 'cine') { const sk = await box('#cineSkip'); if (sk) { await p.touchscreen.tap(sk.x, sk.y); await sleep(1500); continue; } } await sleep(500); }
await p.waitForFunction(() => { try { const E = window.__enc; return E.getState() === 'play' && E.stage.ready() && E.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await sleep(4000); await frames(8);
const VIEWS = [['counter', 0.9, 2.3, 0, -0.08], ['tables', -0.6, -2.6, Math.PI * 0.92, -0.12], ['window', 0.4, 2.2, Math.PI, 0.02]];
async function shots(tag) {
  for (const [n, x, z, ry, px] of VIEWS) {
    for (let i = 0; i < 2; i++) { await p.evaluate(([x, z, ry, px]) => { const E = window.__enc; E.yaw.position.x = x; E.yaw.position.z = z; E.yaw.rotation.y = ry; E.pitch.rotation.x = px; }, [x, z, ry, px]); await frames(8); await sleep(400); }
    await p.screenshot({ path: `${OUT}/${tag}_${n}.png` });
  }
}
/* every texture the world's materials use: where it would be uploaded from again */
const sources = () => p.evaluate(() => {
  const E = window.__enc, seen = new Set(), kinds = {}, none = [];
  E.scene.traverse((o) => { if (!o.material) return; for (const m of [].concat(o.material)) { if (!m) continue;
    for (const k of ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'aoMap', 'lightMap']) { const t = m[k]; if (!t || seen.has(t)) continue; seen.add(t);
      const im = t.image, kind = !im ? 'none' : (typeof HTMLCanvasElement !== 'undefined' && im instanceof HTMLCanvasElement) ? 'canvas' : (typeof ImageBitmap !== 'undefined' && im instanceof ImageBitmap) ? (im.width ? 'bitmap' : 'bitmap-closed') : (typeof HTMLImageElement !== 'undefined' && im instanceof HTMLImageElement) ? 'img' : (im.data ? 'data' : (im.width ? 'other' : 'empty'));
      kinds[kind] = (kinds[kind] || 0) + 1; if (/none|closed|empty/.test(kind) && none.length < 40) none.push(kind + ' ' + (o.name || o.parent && o.parent.name || '?') + ' .' + k); } } });
  return { kinds, none };
});
await shots('before');
say('before:', JSON.stringify(await sources()));
/* (DIAG=1: every canvas a world material draws from, read now, so 'blank after' is told from 'blank before') */
const blanks = () => p.evaluate(() => { const E = window.__enc, seen = new Set(); let n = 0, blank = 0, lost = 0, big = null;
  E.scene.traverse((o) => { for (const m of (o.material ? [].concat(o.material) : [])) if (m && m.map && m.map.image instanceof HTMLCanvasElement && !seen.has(m.map.image)) { const c = m.map.image; seen.add(c); n++;
    try { const g = c.getContext('2d'); if (g.isContextLost && g.isContextLost()) lost++; const d = g.getImageData(0, 0, c.width, c.height).data; let any = 0; for (let i = 3; i < d.length; i += 4 * 97) if (d[i]) { any = 1; break; } if (!any) blank++;
      if (!big || c.width * c.height > big.px) big = { px: c.width * c.height, w: c.width, h: c.height, any }; } catch (e) { blank++; } } });
  return { n, blank, lost, big }; });
if (process.env.DIAG) say('canvases before:', JSON.stringify(await blanks()));
/* (CANVAS=1: and every 2D canvas the world's textures are drawn from comes back BLANK, as a phone's browser leaves an
   accelerated canvas whose memory it took while the page was in the background (Chromium's 2D canvas context loss): the
   picture a phone would give back if its canvases were not kept) */
if (process.env.CANVAS) say('canvases blanked:', await p.evaluate(() => { const E = window.__enc, seen = new Set(); let n = 0;
  E.scene.traverse((o) => { if (!o.material) return; for (const m of [].concat(o.material)) { if (!m) continue;
    for (const k in m) { const t = m[k]; if (!t || !t.isTexture || seen.has(t)) continue; seen.add(t); const im = t.image;
      if (typeof HTMLCanvasElement !== 'undefined' && im instanceof HTMLCanvasElement) { const g = im.getContext('2d'); if (g) { g.clearRect(0, 0, im.width, im.height); n++; } } }
    if (m.uniforms) for (const u in m.uniforms) { const t = m.uniforms[u] && m.uniforms[u].value; if (!t || !t.isTexture || seen.has(t)) continue; seen.add(t); const im = t.image;
      if (typeof HTMLCanvasElement !== 'undefined' && im instanceof HTMLCanvasElement) { const g = im.getContext('2d'); if (g) { g.clearRect(0, 0, im.width, im.height); n++; } } } } });
  return n; }));
/* (CRASH=1: the faithful way, as a phone does it: the browser's GPU process itself crashed (the DevTools protocol's own
   Browser.crashGpuProcess), so the page's WebGL context AND every accelerated 2D canvas lose what they held, and the
   browser gives them back empty; the game has only what it can upload again) */
/* (HIDE=1: the page hidden first, as a phone's browser is when he switches app, and shown again after: the game's copies of
   its painted canvases are taken as it hides (main.js canvKeep) and laid back when the graphics return (canvBack)) */
const vis = (st) => p.evaluate((st) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => st });
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => st === 'hidden' }); const t0 = performance.now(); document.dispatchEvent(new Event('visibilitychange')); return +(performance.now() - t0).toFixed(1); }, st);
if (process.env.HIDE) { say('hiding took (ms, every handler):', await vis('hidden')); say('hidden:', JSON.stringify(await p.evaluate(() => window.__enc.canvState ? window.__enc.canvState() : null))); }
let lost;
if (process.env.CRASH) { const bc = await b.newBrowserCDPSession(); await bc.send('Browser.crashGpuProcess').catch((e) => say('crash refused', e.message)); lost = 'gpu process crashed'; }
else lost = await p.evaluate(() => window.__enc.picsReset());
say('context lost and given back:', lost);
await sleep(3000);
await p.waitForFunction(() => { try { return !window.__enc.renderer.getContext().isContextLost(); } catch { return false; } }, null, { timeout: 120000, polling: 300 });
if (process.env.HIDE) { await vis('visible'); }
await sleep(8000); await frames(10);
if (process.env.HIDE) say('shown again:', JSON.stringify(await p.evaluate(() => window.__enc.canvState ? window.__enc.canvState() : null)));
await shots('after');
say('after:', JSON.stringify(await sources()));
/* (DIAG=1: what the restored world is missing, read and then mended one kind at a time, a picture after each, so the
   mend that brings the picture back names the cause) */
if (process.env.DIAG) {
  const diag = () => p.evaluate(() => { const E = window.__enc, r = E.renderer, gl = r.getContext(), out = {};
    out.ext = (gl.getSupportedExtensions() || []).length; out.float = !!gl.getExtension('EXT_color_buffer_float'); out.half = !!gl.getExtension('EXT_color_buffer_half_float');
    const env = E.scene.environment; out.env = env ? { type: env.constructor.name, w: env.image && env.image.width, rt: !!env.isRenderTargetTexture } : null;
    let lit = 0, basic = 0, std = 0, other = 0, envUse = 0, noGl = 0, stale = 0, canv = 0, canvBlank = 0; const seen = new Set();
    E.scene.traverse((o) => { if (!o.isMesh || !o.visible) return; for (const m of [].concat(o.material)) { if (!m || seen.has(m)) continue; seen.add(m);
      if (m.isMeshBasicMaterial) basic++; else if (m.isMeshStandardMaterial) std++; else if (m.isMeshLambertMaterial || m.isMeshPhongMaterial) lit++; else other++;
      if (m.envMap) envUse++;
      const t = m.map; if (t) { const pr = r.properties.get(t); if (!pr.__webglTexture) noGl++; else if (pr.__version !== t.version) stale++;
        const im = t.image; if (im instanceof HTMLCanvasElement) { canv++; try { const g = im.getContext('2d'); const d = g.getImageData(im.width >> 1, im.height >> 1, 1, 1).data; if (d[3] === 0) canvBlank++; } catch {} } } } });
    Object.assign(out, { basic, std, lit, other, envUse, noGl, stale, canv, canvBlank, lights: (() => { let n = 0; E.scene.traverse(o => { if (o.isLight && o.visible) n++; }); return n; })() });
    return out; });
  say('diag after restore:', JSON.stringify(await diag()));
  say('canvases after:', JSON.stringify(await blanks()));
  say('2d contexts kept in page memory:', await p.evaluate(() => { const E = window.__enc, seen = new Set(); let soft = 0, gpu = 0, unk = 0;
    E.scene.traverse((o) => { for (const m of (o.material ? [].concat(o.material) : [])) if (m && m.map && m.map.image instanceof HTMLCanvasElement && !seen.has(m.map.image)) { const c = m.map.image; seen.add(c);
      try { const a = c.getContext('2d').getContextAttributes(); if (a.willReadFrequently) soft++; else gpu++; } catch { unk++; } } });
    return { soft, gpu, unk }; }));
  const mend = async (name, fn) => { say('mend', name, await p.evaluate(fn)); await sleep(3000); await frames(10); await shots('mend_' + name); say('diag', name, JSON.stringify(await diag())); };
  await mend('textures', () => { const E = window.__enc; let n = 0; const seen = new Set(); E.scene.traverse(o => { for (const m of (o.material ? [].concat(o.material) : [])) if (m) for (const k in m) { const t = m[k]; if (t && t.isTexture && !seen.has(t) && !t.isRenderTargetTexture) { seen.add(t); t.needsUpdate = true; n++; } } }); return n; });
  await mend('materials', () => { const E = window.__enc; let n = 0; const seen = new Set(); E.scene.traverse(o => { for (const m of (o.material ? [].concat(o.material) : [])) if (m && !seen.has(m)) { seen.add(m); m.needsUpdate = true; n++; } }); return n; });
}
console.log('ERRORS', errs.length ? errs.slice(0, 20).join('\n  ') : 'none');
await b.close();
