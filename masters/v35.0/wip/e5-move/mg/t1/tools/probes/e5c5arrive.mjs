/* e5c5arrive.mjs (v33.0, M9: plan §17.9) · THE ADVANCE INTO EPISODE 5 CHAPTER 5 FROM CHAPTER 4'S LAST FRAME, the natural way in
   (R50 of episode 5 chapter 2: a probe that loads ?ch= fresh cannot see what the chapter before leaves behind). Chapter 4
   booted and put at its question (its phase 'turn'), an answer CLICKED, its ending's film let run a moment and skipped,
   the file's card and the chapter's card each closed by a real click on their buttons, so the engine's own advance builds
   the finale over the tree chapter's world. The finale's opening is photographed and SKIPPED, play read where it lands
   (the night's card up, the night's rooms built, the tree chapter's road, ghosts and people gone, no page error), the
   card photographed, START pressed by a real click and the room photographed. From e5c4arrive.mjs. Desktop.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [END=A] sh tools/bslot.sh node tools/probes/e5c5arrive.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c5arrive'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c5|e5c4|worldTick/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const shot = async (n) => { await frames(3); await sleep(900); await p.screenshot({ path: `${OUT}/${n}.png` }); log('shot', n); };
const clickSel = async (sel) => { const r = await p.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; const q = el.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width }; }, sel);
  if (!r || !r.w) throw new Error('no button ' + sel); await p.mouse.click(r.x, r.y); };
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* chapter 4 at its question, as its own applyPhase puts it there */
await p.evaluate(() => window.__enc.stage.applyPhase('turn'));
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
await sleep(1200);
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active() && window.__enc.cine.t() > 3.2, null, { timeout: 300000, polling: 300 });
log('chapter 4 ending', K, 'playing; skipped at', await p.evaluate(() => window.__enc.cine.t().toFixed(1)));
await p.evaluate(() => window.__enc.cine.skip());
/* the file's card, then the chapter's: each closed by a real click on its own button, once it can be pressed */
await p.waitForFunction(() => { const el = document.getElementById('result'); return el && !el.classList.contains('hide'); }, null, { timeout: 300000, polling: 300 });
await p.waitForFunction(() => { const el = document.getElementById('nextBtn'); return el && !el.classList.contains('waiting') && parseFloat(getComputedStyle(el).opacity) > 0.95; }, null, { timeout: 300000, polling: 300 });
await sleep(800); await shot('arrive-0-result'); await clickSel('#nextBtn');
await p.waitForFunction(() => { const el = document.getElementById('complete'); return el && !el.classList.contains('hide'); }, null, { timeout: 300000, polling: 300 });
await p.waitForFunction(() => { const el = document.getElementById('againBtn'); return el && !el.classList.contains('waiting') && parseFloat(getComputedStyle(el).opacity) > 0.95 && el.getBoundingClientRect().width > 0; }, null, { timeout: 300000, polling: 300 });
await sleep(2500); await shot('arrive-1-complete'); await clickSel('#againBtn');
/* the finale's opening (its stage the one with the ninth floor's rooms), photographed a few seconds in and skipped */
await p.waitForFunction(() => { try { const S = window.__enc.stage; return !!(S && S.dbg && S.dbg.rooms && S.dbg.rooms.r916) && window.__enc.cine.active() && window.__enc.cine.t() > 1.2; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
log('arrived: e5c5, its opening at', await p.evaluate(() => window.__enc.cine.t().toFixed(1)));
await p.evaluate(() => window.__enc.cine.seek(6.0)); await shot('arrive-2-opening');
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* THE NIGHT's card, as play first begins */
let card = false;
try { await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!(d && d.briefing); }, null, { timeout: 120000, polling: 300 }); card = true; } catch {}
/* (what the tree chapter leaves behind, by its own names: its world's root, its road, its village and his flat the next
   morning; any of them still in the scene, seen or not, is a leak. The finale's root is there once) */
const r1 = await p.evaluate(() => { const E = window.__enc, sc = E.scene, OLD = ['e5c4', 'the road', "the village's edge", 'his flat, the next morning', 'the night sky (CP5.4)'];
  const left = [], seen = {}; let mine = 0, meshes = 0;
  sc.traverse(o => { const n = o.name || ''; if (OLD.includes(n)) left.push(n); if (n === 'e5c5') mine++; if (o.isMesh && o.visible) meshes++; });
  const I = E.stage.info();
  return { state: E.getState(), phase: I.phase, applied: I.applied, meshes, left, mine, hotspots: (E.stage.hotspots || []).length }; });
log('in play:', JSON.stringify(r1), 'card', card);
await shot('arrive-3-card');
if (card) { await clickSel('#evBtn'); await p.waitForFunction(() => !window.__enc.kitDebug().event, null, { timeout: 60000, polling: 200 }); await sleep(2500); await shot('arrive-4-room'); }
const ok = card && r1.applied && r1.left.length === 0 && r1.mine === 1 && r1.hotspots > 0;
console.log(ok ? 'ARRIVE OK' : 'ARRIVE FAILED');
console.log(errs.length ? errs.join('\n') : 'ERRORS 0');
await b.close();
process.exit(ok && !errs.some(e => e.startsWith('PAGEERROR')) ? 0 : 1);
