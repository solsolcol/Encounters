/* ctxsight.mjs · A GRAPHICS PROCESS LOST WITH THE PAGE IN SIGHT, AND HIDDEN, AND TWICE (24 Dec 2026, build 188 and 190; src/main.js, the 'webglcontextrestored' listener).
   R119 to R122 mended the page that is HIDDEN as its graphics go (the painted pictures are copied as it hides and laid back). A loss IN SIGHT had no copies: the context came back and every painted wall,
   ceiling, carpet and curtain stayed black for good, in any chapter. Since 188 the run is saved and the page loads again, whose Continue lands where he stood; since 190 never twice within two minutes.
     ENC_DIST=<a build> CHROMIUM_PATH=... node tools/probes/ctxsight.mjs <chapter> <how> [out folder]
   how:
     sight    in play: he walks and turns a little, the browser's graphics process is really killed (the DevTools protocol's Browser.crashGpuProcess); the page must load itself again, and Continue put him at the same spot, facing the
              same way, in the same phase, every painted picture whole
     hidden   the page hidden first, as a phone hides it, killed, shown again: it must NOT load again, and every picture must be back
     film     killed five seconds into the chapter's opening film: it loads again and Continue plays from the last save
     again    a true loss, then the fresh page told that its graphics came back EMPTY once more, within two minutes: it must not load again (no loop)
     refused  two true losses within seconds: what the player has before him, and what a reload by hand and two minutes bring back (nothing is judged; read the pictures)
   Prints one line a step, ends with PASS or FAIL (exit 1). On a machine where a browser draws by Vulkan, keep its painted pictures in the page's own memory (tools/gpu/env.sh: --disable-accelerated-2d-canvas): without
   it a fresh page may come up with them empty before anything is lost, and the first line here says so. */
import { chromium } from 'playwright'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const [, , CH = 'ch2', HOW = 'sight', OUT = path.join(os.tmpdir(), 'ctxsight-' + CH + '-' + HOW)] = process.argv, T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(1).padStart(6) + 's', ...a);
fs.mkdirSync(OUT, { recursive: true }); const bad = [], want = (ok, what) => { if (!ok) { bad.push(what); log('  NOT SO:', what); } };
const b = await chromium.launch(LAUNCH), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), p = await ctx.newPage(); let loads = 0;
p.on('load', () => { loads++; }); p.on('pageerror', e => log('PAGEERROR', e.message.slice(0, 160)));
/* a save as the game writes one, at the chapter's start */
const save = { v: 2, ch: CH, stats: { sanity: 100, awareness: 50, wisdom: 50 }, inv: { gear: { head: null, neck: null, body: null, hand: null }, bag: Array(10).fill(null) }, phase: null, conduct: { s: 0, a: 0, notes: [] }, choices: {}, ward: { charge: 15, ep: 1, enter: 15 }, ledger: { ep: 0, entries: [] }, done: false, t: Date.now() };
await p.addInitScript((s) => { try { if (!sessionStorage.getItem('ctxsight')) { sessionStorage.setItem('ctxsight', '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch (e) { /* no storage */ } }, JSON.stringify(save));
/* every painted canvas remembered from the first moment (for `again`: they are emptied, as a browser that gives them back empty would) */
await p.addInitScript(() => { const g0 = HTMLCanvasElement.prototype.getContext; window.__all = new Set(); HTMLCanvasElement.prototype.getContext = function (t) { const x = g0.apply(this, arguments); if (t === '2d' && x) window.__all.add(this); return x; }; });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 100 }); const r = await p.evaluate((id) => { const e = document.getElementById(id).getBoundingClientRect(); return [e.x + e.width / 2, e.y + e.height / 2]; }, id); await p.touchscreen.tap(...r); };
const up = async () => { await p.waitForFunction(() => !!window.__enc, null, { timeout: 300000 }); await p.evaluate(() => { try { window.__enc.setMuted(true); } catch (e) { /* none */ } }); await frames(3); };
const read = async (nm) => { await p.screenshot({ path: path.join(OUT, nm + '.jpg'), type: 'jpeg', quality: 88 }).catch(() => {});
  const s = await p.evaluate(() => { const E = window.__enc, seen = new Set(); let n = 0, blank = 0;
    E.scene.traverse(o => { for (const m of [].concat(o.material || [])) for (const k of ['map', 'emissiveMap']) { const c = m && m[k] && m[k].image; if (!(c instanceof HTMLCanvasElement) || seen.has(c) || c.width < 8) continue; seen.add(c); n++;
      try { const d = c.getContext('2d').getImageData(0, 0, Math.min(64, c.width), Math.min(64, c.height)).data; let z = 0; for (let i = 0; i < d.length; i++) z += d[i]; if (!z) blank++; } catch (e) { /* not to be read */ } } });
    let ph = null; try { ph = E.kit.getPhase(); } catch (e) { /* none */ } const y = E.yaw; return { state: E.getState(), phase: ph, at: [y.position.x, y.position.z, y.rotation.y].map(v => +v.toFixed(2)), painted: n, empty: blank, mark: window.__mark || 0 }; }); log(nm, JSON.stringify(s)); return s; };
const crash = async () => { const cd = await b.newBrowserCDPSession(); await cd.send('Browser.crashGpuProcess').catch(e => log('crash:', e.message.slice(0, 80))); };
const vis = (v) => p.evaluate((v) => { if (v === 'hidden') Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); else delete document.visibilityState; document.dispatchEvent(new Event('visibilitychange')); }, v);
const same = (a, z) => { want(z.state === a.state, `the same state (${a.state}, now ${z.state})`); want(z.phase === a.phase, `the same phase (${a.phase}, now ${z.phase})`); want(a.at.every((v, i) => Math.abs(v - z.at[i]) < 0.03), `the same spot and facing (${a.at}, now ${z.at})`); want(z.empty <= a.empty, `every painted picture back (${z.empty} of ${z.painted} empty)`); };

await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await up(); if (!await p.evaluate(() => !!window.__enc.loadCheckpoint())) { log('THE SAVE\'S SHAPE HAS CHANGED: this probe\'s `save` is no longer one'); process.exit(1); }
await tapEl('startBtn');
if (HOW === 'film') { await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 400000, polling: 100 }); await p.waitForTimeout(5000); }
else { await toPlay(p, 600000); await p.waitForTimeout(1500);
  /* (with a chapter's first card or a minigame open the save holds the run as it stood when that opened (v24.0, CP13), his place too: he is not moved then, or the test would ask for what no Continue keeps) */
  const card = await p.evaluate(() => { try { return !!window.__enc.kit.eventActive(); } catch { return false; } }); if (card) log('a card or a minigame is open: he stays where it found him'); else await p.evaluate(() => { const y = window.__enc.yaw; y.position.x += 0.22; y.position.z += 0.18; y.rotation.y += 0.3; }); await p.waitForTimeout(1200); }
await p.evaluate(() => { window.__mark = 1; }); const A = await read('before'), l0 = loads; if (A.painted > 8 && A.empty > A.painted / 2) { log('THIS PAGE CAME UP WITH ITS PAINTED PICTURES EMPTY, before anything was lost: the browser\'s fault (see the head of this file)'); process.exit(2); }
const gone = () => p.waitForFunction(() => !window.__mark, null, { timeout: 60000, polling: 250 }).then(() => true, () => false);
if (HOW === 'hidden') { await vis('hidden'); await p.waitForTimeout(400); await crash(); await p.waitForTimeout(2500); await vis('visible'); await p.waitForTimeout(7000); const Z = await read('after'); want(loads === l0 && Z.mark, 'no reload'); same(A, Z); }
else if (HOW === 'again') { await crash(); want(await gone(), 'the first loss loads the page again'); await up(); await p.waitForTimeout(1500); const l1 = loads; await tapEl('startBtn'); await toPlay(p, 600000); await p.waitForTimeout(800);
  await p.evaluate(() => { for (const c of window.__all) if (!c.isConnected) { try { c.getContext('2d').clearRect(0, 0, c.width, c.height); } catch (e) { /* none */ } } setTimeout(() => window.__enc.renderer.domElement.dispatchEvent(new Event('webglcontextrestored')), 50); });
  await p.waitForTimeout(6000); log('given back empty again: loads since', loads - l1); want(loads === l1, 'no second reload within two minutes'); }
else if (HOW === 'refused') { await crash(); await gone(); await up(); const t1 = Date.now(), l = loads; await crash(); for (let i = 0; i < 30 && loads === l; i++) await p.waitForTimeout(1000); await p.waitForTimeout(5000);
  const see = async (nm) => { await p.screenshot({ path: path.join(OUT, nm + '.jpg'), type: 'jpeg', quality: 88 }).catch(() => {}); log(nm, JSON.stringify(await p.evaluate(() => ({ game: !!window.__enc, graphics: !!document.createElement('canvas').getContext('webgl2'), start: (document.getElementById('startBtn') || {}).textContent })).catch(e => String(e).slice(0, 100)))); };
  await see('after-two'); await p.reload({ waitUntil: 'load' }).catch(() => {}); await p.waitForTimeout(6000); await see('reloaded'); await p.waitForTimeout(Math.max(0, 128000 - (Date.now() - t1))); await p.reload({ waitUntil: 'load' }).catch(() => {}); await p.waitForTimeout(9000); await see('two-minutes-on'); }
else { await crash(); want(await gone(), 'the page loads itself again'); await up(); await tapEl('startBtn'); await toPlay(p, 600000); await p.waitForTimeout(2500); const Z = await read('after'); if (HOW === 'film') { want(Z.state === 'play', 'in play'); want(!(Z.empty > Z.painted / 2), 'the painted pictures whole'); } else same(A, Z); }
log(bad.length ? 'FAIL ' + bad.join(' | ') : 'PASS', CH, HOW, OUT); await b.close(); process.exit(bad.length ? 1 : 0);
