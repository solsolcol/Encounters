/* v30.0 (R122, 9 Dec 2026: "Is the graphic fix universal for every single chapter? Are there similar problems like this
   that have not yet been found or discovered? Its extremely likely for mobile players to keep switching apps in different
   types of scenarios"). EVERY CHAPTER PUT THROUGH WHAT A PHONE DOES WHEN HE SWITCHES APP: each chapter begun as the
   selector begins it (its films skipped as a player skips them), stood at its first place of play, two pictures taken (as
   it faces, and turned round), then the page HIDDEN as a phone hides it, the browser's GRAPHICS PROCESS CRASHED (the
   DevTools protocol's own Browser.crashGpuProcess: the WebGL context and every accelerated canvas lost, as a phone in the
   background loses them), the page shown again, and the same two pictures taken once the game says its graphics are
   back. Read for each chapter: every painted canvas a world material draws from, blank before and after (the R119 fault);
   the copies the engine took (__enc.canvState); the page's errors; the pictures, compared by tools/probes/crashread.py.
   One browser a chapter (the crash is the browser's), a hard limit a chapter ("did not finish", never waited on), one
   line a chapter written as it comes and a stopped run going on from the next (R87).
   MODE=curtain: the crash comes WHILE THE CHAPTER LOADS (3 s after it is begun, the page hidden first), and the chapter
   must still reach play (a loading word that never lifts is the fault); MODE=film: it comes 4 s INTO ITS OPENING FILM
   (a picture of the film taken after it), and the chapter must reach play. Both then read play as MODE=play does, with
   no picture before (their own pictures against MODE=play's are read by eye).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [CHS=ch1,e5c2,...] [MODE=play|curtain|film] [OUT=dir] [LIMIT=600] node tools/probes/crashsweep.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const ALL = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'e2c1', 'e2c2', 'e2c3', 'e2c4', 'e2c5', 'e3c1', 'e3c2', 'e3c3', 'e3c4', 'e3c5',
  'e4c1', 'e4c2', 'e4c3', 'e4c4', 'e4c5', 'e5c1', 'e5c2'];
const CHS = (process.env.CHS || ALL.join(',')).split(',').filter(Boolean);
const OUT = process.env.OUT || '/tmp/crashsweep'; fs.mkdirSync(OUT, { recursive: true });
const LIMIT = +(process.env.LIMIT || 600) * 1000, MODE = process.env.MODE || 'play';
const LOG = OUT + '/rows.jsonl';
const done = new Set(fs.existsSync(LOG) ? fs.readFileSync(LOG, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l).key) : []);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);

async function one(key) {
  const b = await chromium.launch(LAUNCH);
  const row = { key, ok: false };
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push('PAGEERROR ' + e.message.slice(0, 200)));
    p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
    const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
    const box = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e || e.classList.contains('hide')) return null; const r = e.getBoundingClientRect(); return r.width > 0 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, sel);
    await p.addInitScript((k) => { try { if (!sessionStorage.getItem('csInit')) { sessionStorage.setItem('csInit', '1'); localStorage.clear(); localStorage.setItem(k, JSON.stringify({ reached: 'e5c2', t: Date.now() })); } } catch (e) {} }, 'mz.encounters.progress');
    await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 });
    await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3);
    await p.evaluate((k) => window.__enc.startChapter(k), key);
    const hideCrashShow = async () => {
      await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
      const bc = await b.newBrowserCDPSession(); await bc.send('Browser.crashGpuProcess');
      await sleep(3000);
      await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    };
    if (MODE === 'curtain') { await sleep(3000); row.crashedIn = await p.evaluate(() => window.__enc.getState()); await hideCrashShow(); }
    if (MODE === 'film') {
      for (let t0 = Date.now(); Date.now() - t0 < LIMIT; await sleep(300)) if (await p.evaluate(() => window.__enc.getState()) === 'cine') break;
      await sleep(4000); row.crashedIn = await p.evaluate(() => window.__enc.getState()); await hideCrashShow();
      await p.waitForFunction(() => { try { return !window.__enc.renderer.getContext().isContextLost(); } catch { return false; } }, null, { timeout: 120000, polling: 300 });
      await sleep(6000); await frames(6); await p.screenshot({ path: `${OUT}/${key}_film_after.png` });
    }
    /* to play: a film skipped as a finger skips it (from its third second), anything else waited on */
    for (let t0 = Date.now(); ; ) {
      if (Date.now() - t0 > LIMIT) throw new Error('did not reach play');
      const st = await p.evaluate(() => window.__enc.getState());
      if (st === 'play') break;
      if (st === 'cine') { const sk = await box('#cineSkip'); if (sk) { await p.touchscreen.tap(sk.x, sk.y); await sleep(1500); continue; } }
      await sleep(500);
    }
    await p.waitForFunction(() => { try { const E = window.__enc, s = E.stage; return E.getState() === 'play' && (!s || !s.ready || s.ready()); } catch { return false; } }, null, { timeout: LIMIT, polling: 500 });
    await sleep(4000); await frames(8);
    const at = await p.evaluate(() => { const E = window.__enc; return { x: E.yaw.position.x, y: E.yaw.position.y, z: E.yaw.position.z, ry: E.yaw.rotation.y }; });
    const VIEWS = [['ahead', at.ry, -0.05], ['behind', at.ry + Math.PI, -0.05]];
    const shots = async (tag) => {
      for (const [n, ry, px] of VIEWS) {
        for (let i = 0; i < 2; i++) { await p.evaluate(([a, ry, px]) => { const E = window.__enc; E.yaw.position.set(a.x, a.y, a.z); E.yaw.rotation.y = ry; E.pitch.rotation.x = px; }, [at, ry, px]); await frames(6); await sleep(300); }
        await p.screenshot({ path: `${OUT}/${key}_${tag}_${n}.png` });
      }
    };
    /* every canvas a material of the world or the hands draws from: how many, how many blank (its pixels read whole) */
    const blanks = () => p.evaluate(() => { const E = window.__enc, seen = new Set(); let n = 0, blank = 0;
      const look = (root) => root && root.traverse((o) => { for (const m of (o.material ? [].concat(o.material) : [])) if (m) {
        const ts = []; for (const k in m) { const t = m[k]; if (t && t.isTexture) ts.push(t); }
        if (m.uniforms) for (const u in m.uniforms) { const t = m.uniforms[u] && m.uniforms[u].value; if (t && t.isTexture) ts.push(t); }
        for (const t of ts) { const c = t.image; if (!(c instanceof HTMLCanvasElement) || seen.has(c) || !(c.width > 1 && c.height > 1)) continue; seen.add(c); n++;
          try { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let any = 0; for (let i = 3; i < d.length; i += 4 * 97) if (d[i]) { any = 1; break; } if (!any) blank++; } catch (e) { blank++; } } } });
      look(E.scene); return { n, blank }; });
    row.before = await blanks();
    if (MODE !== 'play') { row.reachedPlay = true; row.canv = await p.evaluate(() => window.__enc.canvState ? window.__enc.canvState() : null); await shots(MODE); row.errors = errs.slice(0, 8); row.ok = true; return row; }
    await shots('before');
    /* hidden as a phone hides it; the graphics process crashed; shown again */
    row.hideMs = await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); const t0 = performance.now(); document.dispatchEvent(new Event('visibilitychange')); return +(performance.now() - t0).toFixed(1); });
    row.kept = await p.evaluate(() => window.__enc.canvState ? window.__enc.canvState() : null);
    const bc = await b.newBrowserCDPSession(); await bc.send('Browser.crashGpuProcess');
    await sleep(3000);
    await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    await p.waitForFunction(() => { try { return !window.__enc.renderer.getContext().isContextLost(); } catch { return false; } }, null, { timeout: 120000, polling: 300 });
    await sleep(8000); await frames(10);
    row.after = await blanks();
    row.canv = await p.evaluate(() => window.__enc.canvState ? window.__enc.canvState() : null);
    row.state = await p.evaluate(() => window.__enc.getState());
    await shots('after');
    row.errors = errs.filter(e => !/context lost|CONTEXT_LOST|Context Lost|Context Restored/i.test(e)).slice(0, 8);
    row.ok = true;
  } catch (e) { row.error = String(e && e.message || e).slice(0, 300); }
  finally { await b.close().catch(() => {}); }
  return row;
}
for (const key of CHS) {
  if (done.has(key)) continue;
  const t0 = Date.now();
  const row = await Promise.race([one(key), new Promise(r => setTimeout(() => r({ key, ok: false, error: 'did not finish' }), LIMIT * 2 + 240000))]);
  row.secs = Math.round((Date.now() - t0) / 1000);
  fs.appendFileSync(LOG, JSON.stringify(row) + '\n');
  say(key, JSON.stringify(row).slice(0, 300));
}
say('done');
