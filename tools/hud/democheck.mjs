/* democheck — EVERY MINIGAME'S INSTRUCTIONS WINDOW AND ITS LOOPING PICTURE, frozen at stated moments, measured and
   photographed, so one build can be laid against another (docs/HUD-LAYOUT-PLAN.md; v30.0, 8 Dec 2026, Chad's R93: "Are
   the mini instructions window and its animations broken? Check thoroughly ... The minigame illustration animations in
   its instructions windows").

     ENC_DIST=<build> CHROMIUM_PATH=... OUT=<dir> TAG=<name> [CTX=phone|desk] [SIZES=384x650,390x844] [DEMOS=bar,tug]
       [TIMES=0.15,0.6,1.2,1.9,2.7,3.6,4.8] [SHOTS=0] [DPR=3] sh tools/bslot.sh node tools/hud/democheck.mjs
     (DPR: the pictures drawn at that many device pixels a point, for an eye; the comparison by number does not need it)
     python3 -I tools/hud/democmp.py <OUT>/<TAG a> <OUT>/<TAG b>

   THE LIST IS TAKEN FROM THE SOURCE, never written here: every class `#evDemo.<name>` that shell.html styles is a picture
   the page can draw, and each is opened in a real briefing through the engine's own verb (kit.event with `demo:`).
   FROZEN, NOT TIMED: every animation under the window is paused and set to the same moment on every build (its own
   clock, in milliseconds from its start), so two builds are read at the same instant of the same loop, whatever the box
   is doing. MEASURED AND PHOTOGRAPHED: every element of the picture (its box against the window's, its opacity, its
   transform, its colours) goes to one line of JSON a case, written as it comes; the window itself is photographed over
   a plain backing (the 3D picture behind it moves, and is not the question).
   RESUMABLE: a case already on disk is not run again. A case has a hard limit and is written "dnf". */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { LAUNCH, DIR } from '../../testlib.mjs';
import { openPlay, steady, HOME, UA } from './states.mjs';
import { PAGE } from '../../testlib.mjs';
const OUT = path.join(process.env.OUT || '/tmp/democheck', process.env.TAG || 'run'); fs.mkdirSync(OUT, { recursive: true });
const touch = (process.env.CTX || 'phone') !== 'desk';
const SIZES = (process.env.SIZES || (touch ? '384x650,390x844' : '1280x720')).split(',').map(s => s.split('x').map(Number));
const TIMES = (process.env.TIMES || '0.15,0.6,1.2,1.9,2.7,3.6,4.8').split(',').map(Number);
const SHOTS = process.env.SHOTS !== '0', CASE_MS = +(process.env.CASE_MS || 60000);
/* every picture the page can draw: the classes shell.html styles on #evDemo */
const shell = fs.readFileSync(path.join(DIR, 'shell.html'), 'utf8');
const ALL = [...new Set([...shell.matchAll(/#evDemo\.([a-zA-Z][\w-]*)/g)].map(m => m[1]))].sort();
const DEMOS = process.env.DEMOS ? process.env.DEMOS.split(',') : ALL;
const file = path.join(OUT, (touch ? 'phone' : 'desk') + '.jsonl');
const done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { if (!l.trim()) continue; try { const r = JSON.parse(l); done.add(r.demo + '|' + r.w + 'x' + r.h); } catch { } }
const todo = []; for (const d of DEMOS) for (const [w, h] of SIZES) if (!done.has(d + '|' + w + 'x' + h)) todo.push([d, w, h]);
console.log(`${ALL.length} pictures in shell.html (${ALL.join(', ')}); ${todo.length} case(s) to run, ${done.size} on disk`);
if (!todo.length) process.exit(0);
const b = await chromium.launch(LAUNCH), errs = [];
let p;
if (process.env.DPR) {
  const [hw, hh] = touch ? HOME.phone : HOME.desk;
  const ctx = await b.newContext(touch ? { viewport: { width: hw, height: hh }, deviceScaleFactor: +process.env.DPR, hasTouch: true, isMobile: true, userAgent: UA } : { viewport: { width: hw, height: hh }, deviceScaleFactor: +process.env.DPR });
  p = await ctx.newPage(); p.on('pageerror', e => errs.push('PAGEERROR ' + e.message)); p.setDefaultTimeout(120000);
  await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
} else p = await openPlay(b, touch, errs);
await steady(p);
/* a plain backing under the window, and nothing of the page's own motion left running outside it */
await p.addStyleTag({ content: '#event .evpanel{background:#07080b !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;animation:none !important}' });
const run = (js, arg) => p.evaluate(([js, arg]) => { const E = window.__enc, K = E.kit; return (new Function('E', 'K', 'arg', js))(E, K, arg); }, [js, arg]);
const [w0, h0] = touch ? HOME.phone : HOME.desk;
let n = 0, cur = null;
for (const [demo, w, h] of todo) {
  const one = (async () => {
    if (cur !== demo) {
      await run(`K.abortEvent();`);
      await p.waitForFunction(() => !window.__enc.kit.eventActive(), null, { timeout: 15000, polling: 100 }).catch(() => { });
      await run(`window.__demoEv = K.event({ kind: 'timed', open: 600, close: 900, label: 'HOW IT IS PLAYED', brief: 'These words stand under the picture. Read by democheck, the same on every build.', demo: arg });`, demo);
      await p.waitForFunction(() => { const e = window.__enc.kitDebug().event || {}; return e.started && e.briefing; }, null, { timeout: 20000, polling: 100 });
      cur = demo;
    }
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const rec = { demo, w, h, k: await p.evaluate(() => window.__enc.hudScale ? window.__enc.hudScale().k : 1), frames: [] };
    for (const T of TIMES) {
      const fr = await p.evaluate((T) => new Promise((res) => {
        const panel = document.querySelector('#event .evpanel'), dm = document.getElementById('evDemo');
        const anims = panel.getAnimations({ subtree: true });
        for (const a of anims) { try { a.pause(); a.currentTime = T * 1000; } catch (e) { /* (an animation that cannot be set stays as it is) */ } }
        requestAnimationFrame(() => requestAnimationFrame(() => {
          const P = panel.getBoundingClientRect(), r2 = (v) => Math.round(v * 100) / 100;
          const els = [dm, ...dm.querySelectorAll('*')].map((el, i) => {
            const q = el.getBoundingClientRect(), cs = getComputedStyle(el);
            return { i, tag: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''),
              box: [r2(q.left - P.left), r2(q.top - P.top), r2(q.width), r2(q.height)], op: r2(parseFloat(cs.opacity)), tf: cs.transform === 'none' ? '' : cs.transform.replace(/(-?\d+\.\d{3})\d+/g, '$1'),
              bg: cs.backgroundColor, show: cs.display !== 'none' && cs.visibility !== 'hidden' };
          });
          const kids = [...panel.children].map(el => { const q = el.getBoundingClientRect(), cs = getComputedStyle(el); return { id: el.id || el.className, box: [r2(q.left - P.left), r2(q.top - P.top), r2(q.width), r2(q.height)], fs: r2(parseFloat(cs.fontSize)), show: cs.display !== 'none' }; });
          res({ T, anims: anims.length, cls: dm.className, hidden: dm.classList.contains('hide'), panel: [r2(P.left), r2(P.top), r2(P.width), r2(P.height)], kids, els });
        }));
      }), T);
      if (SHOTS) {
        const c = fr.panel; fr.shot = `${touch ? 'p' : 'd'}_${demo}_${w}x${h}_t${T}.png`;
        await p.screenshot({ path: path.join(OUT, fr.shot), clip: { x: Math.max(0, c[0]), y: Math.max(0, c[1]), width: Math.min(w - Math.max(0, c[0]), c[2]), height: Math.min(h - Math.max(0, c[1]), c[3]) } });
      }
      rec.frames.push(fr);
    }
    return rec;
  })();
  let rec;
  try { rec = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('dnf')), CASE_MS))]); }
  catch (e) {
    if (!b.isConnected()) { console.log('the browser is gone after ' + n + ' case(s): stopped. Start it again to go on from here.'); process.exit(3); }
    rec = { demo, w, h, dnf: String(e.message).slice(0, 120), frames: [] }; cur = null;
  }
  fs.appendFileSync(file, JSON.stringify(rec) + '\n'); n++;
  if (n % 10 === 0) console.log(`${n}/${todo.length} cases`);
}
await run(`K.abortEvent();`).catch(() => { });
await p.setViewportSize({ width: w0, height: h0 });
console.log(`ran ${n} case(s); page errors: ${errs.length ? errs.join(' | ') : 'none'}`);
await b.close(); process.exit(0);
