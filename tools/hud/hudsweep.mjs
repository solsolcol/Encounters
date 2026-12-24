/* hudsweep — the HUD laid out in every state on every page size, each case read by tools/hud/hudcheck.js (every thing
   against every other), one line a case written to disk AS IT COMES (docs/HUD-LAYOUT-PLAN.md §3 C and I; v30.0, 7 Dec
   2026, R85 to R87). It boots the FIXTURE chapter (no location, no models: seconds, not minutes), sets each state through
   the engine's own verbs, and only resizes the page between cases.

     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [STATES=a,b] [SIZES=360x672,...] [LIMIT=n]
       sh tools/bslot.sh node tools/hud/hudsweep.mjs     (BARS=104: the page a phone's browser really leaves, tools/hud/pagebars.mjs)

   RESUMABLE: a case already in <OUT>/<ctx>.jsonl is not run again; a run stopped at any point goes on from the next case.
   NEVER WAITED ON: every case has a hard limit (CASE_MS) and is written as "dnf" (did not finish), which counts as a fault.
   ONE THAT RAN OUT OF TIME IS LOOKED AT ONCE MORE at the run's end, with three times the time (24 Dec 2026: on a box with two
   other browsers on it, eleven of 35 desktop cases "did not finish" and the harness was red with nothing wrong in any). Out of
   time twice, it is a fault as it always was.
   No list of HUD elements lives here: only the STATES (what the game is doing) and the SIZES. What meets what is found.
   The pairs meant to meet are in ALLOW below, each with its reason; anything not there is reported. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LAUNCH } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/hudsweep'; fs.mkdirSync(OUT, { recursive: true });
const CTX = process.env.CTX || 'phone', touch = CTX !== 'desk';
const CASE_MS = +(process.env.CASE_MS || 30000);
const CHECK = fileURLToPath(new URL('./hudcheck.js', import.meta.url));

import { ALLOW, WORLD, PARKED, STATES, SIZES_PHONE, SIZES_DESK, FEW_PHONE, FEW_DESK, HOME, openPlay, run as runIn, steady as steadyIn, enter, leave } from './states.mjs';
/* SHOTS=1: a picture of every case with a fault that is not a window over the HUD, to be looked at full size */
const SHOTS = process.env.SHOTS === '1' || process.env.SHOTS === 'all', SHOTS_ALL = process.env.SHOTS === 'all'; if (SHOTS) fs.mkdirSync(`${OUT}/shots-${CTX}`, { recursive: true });
const pick = (env, all) => !env ? all : env.split(',').map(s => s.split('x').map(Number));
const SIZES = pick(process.env.SIZES, touch ? SIZES_PHONE : SIZES_DESK);
const FEW = pick(process.env.SIZES, touch ? FEW_PHONE : FEW_DESK);
const sizesOf = (st) => STATES[st].grid === 'few' ? FEW : SIZES;
/* STATES=a,b picks states by name; STATES=hud is every state on the full grid, STATES=ev every minigame state */
const GROUP = { hud: Object.keys(STATES).filter(k => STATES[k].grid !== 'few'), ev: Object.keys(STATES).filter(k => STATES[k].grid === 'few') };
const WANT = (process.env.STATES || Object.keys(STATES).join(',')).split(',').flatMap(k => GROUP[k] || [k]).filter(k => STATES[k]);

const file = `${OUT}/${CTX}.jsonl`;
const done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { if (!l.trim()) continue; try { const r = JSON.parse(l); done.add(r.state + '|' + r.w + 'x' + r.h); } catch { } }
const todo = []; for (const st of WANT) for (const [w, h] of sizesOf(st)) if (!done.has(st + '|' + w + 'x' + h)) todo.push([st, w, h]);
console.log(`${CTX}: ${todo.length} case(s) to run, ${done.size} already on disk`);
if (!todo.length) process.exit(0);
const LIMIT = +(process.env.LIMIT || 0);
const FRESH = process.env.FRESH === '1';

const b = await chromium.launch(LAUNCH);
const [w0, h0] = touch ? HOME.phone : HOME.desk;
const errs = [];
const T0 = Date.now();
/* (DPR=2: the pictures drawn at two device pixels a point, for a pass whose pictures are to be looked at full size) */
const p = await openPlay(b, touch, errs, +(process.env.DPR || 1));
await p.addScriptTag({ path: CHECK });
const steady = () => steadyIn(p);
await steady();
console.log(`booted in ${((Date.now() - T0) / 1000).toFixed(0)} s`);
const run = (js) => runIn(p, js);
/* settled: two looks in a row, a drawn frame apart, find every thing in the same place (polled, never timed) */
const look = () => p.evaluate((world) => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => {
  const r = window.__hudCheck({ step: 64, world });
  res(JSON.stringify(r.units.filter(u => !u.world).map(u => u.name + u.box.join(',')))); }))), WORLD);
const settle = async () => { let a = await look(); for (let i = 0; i < 12; i++) { await p.waitForTimeout(140); const c = await look(); if (c === a) return true; a = c; } return false; };
let n = 0, bad = 0, cur = null;
for (const [st, w, h, again] of todo) {           // (a case out of time is put at the end of this very list, once)
  if (LIMIT && n >= LIMIT) break;
  const t1 = Date.now();
  const one = (async () => {
    /* (FRESH=1: THE STATE IS ENTERED ON THE PAGE IT IS READ ON, as a player reaches it. By default a state is entered
       once, on the home page, and the page is then resized through every size: quick, and right for everything laid
       out by the stylesheet, but a thing that takes its size from the page AS IT OPENS (the steady ring: 15 % of the
       page's shorter side) is then read at the home page's size on every other page: on a 568 x 320 page a ring 117
       px across where a player's is 96, and its words with no room left under it. Found reading build 39's sweep
       against a probe that set the size first) */
    if (FRESH || (STATES[st] && STATES[st].fresh)) {
      /* (a state may say `fresh` itself: a thing placed once, as it is made, for the page it is made on (the number a
         point of sanity leaves as) is read on no other page) */
      if (cur) await leave(p, cur);
      await p.setViewportSize({ width: w, height: h });
      await enter(p, st);
      cur = st;
    }
    else if (cur !== st) {
      if (cur) await leave(p, cur);
      await p.setViewportSize({ width: w0, height: h0 });
      await enter(p, st);
      cur = st;
    }
    else if (STATES[st].redo) await run(STATES[st].on);
    const gs = await steady();
    await p.setViewportSize({ width: w, height: h });
    const still = await settle();
    /* read with every moving part held at the start of its loop, and again at its middle (where a pulse is widest):
       what either finds is reported; the things' places are the first reading's */
    const r = await p.evaluate(([allow, touch, world, parked]) => new Promise(res => {
      const once = (ph) => { const held = window.__hudFreeze(ph); void document.body.offsetWidth; const q = window.__hudCheck({ allow, touch, world, parked }); window.__hudThaw(held); return q; };
      const a = once(0), b = once(0.5), seen = new Set(a.faults.map(f => f.kind + '|' + f.a + '|' + (f.b || '')));
      for (const f of b.faults) if (!seen.has(f.kind + '|' + f.a + '|' + (f.b || ''))) { f.phase = 0.5; a.faults.push(f); }
      res(a); }), [ALLOW, touch, WORLD, PARKED]);
    return { still, r, gs };
  })();
  let rec;
  try {
    const got = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in ' + (again ? 3 : 1) * CASE_MS + ' ms')), (again ? 3 : 1) * CASE_MS))]);
    const faults = got.r.faults.filter(f => f.kind !== 'meant');
    rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, still: got.still, game: got.gs, units: got.r.units, faults };
    const isBad = faults.some(f => f.kind !== 'under' && f.kind !== 'world');
    if (isBad) bad++;
    if (SHOTS && (isBad || SHOTS_ALL)) await p.screenshot({ path: `${OUT}/shots-${CTX}/${st}_${w}x${h}.png` }).catch(() => {});
    /* the game's own account of its placing (main.js hudFit), kept beside the check's */
    rec.fit = await p.evaluate(() => (window.__enc.hudFit ? window.__enc.hudFit() : null)).catch(() => null);
    rec.k = await p.evaluate(() => (window.__enc.hudScale ? window.__enc.hudScale().k : null)).catch(() => null);
    /* (and a window fitted to its page: the number the game gave it, 1 where it stands at full size) */
    rec.win = await p.evaluate(() => { const el = document.querySelector('#event.brief .evpanel'); const v = el ? parseFloat(el.style.getPropertyValue('--winK')) : NaN; return v > 0 ? v : 1; }).catch(() => 1);
  } catch (e) {
    /* (THE BROWSER IS GONE, by a crash or a stop: that is not this case's fault and not the next two thousand's. The run
       stops here with nothing written for this case, and goes on from it when it is started again. The first cut wrote
       "did not finish" for every case left, 1,468 of them in a second, when its browser was stopped under it) */
    if (!b.isConnected() || p.isClosed()) { console.log(`${CTX}: the browser is gone after ${n} case(s): stopped. Start it again to go on from here.`); process.exit(3); }
    /* (and nothing of it is left on the page for the next state to be read with) */
    cur = null;
    try { await Promise.race([leave(p, st), new Promise(r => setTimeout(r, 20000))]); } catch (e2) { /* (it had not come up) */ }
    if (!again) { todo.push([st, w, h, true]); console.log(`${st} ${w}x${h}: out of time (${String(e.message).slice(0, 80)}): looked at again at the end`); continue; }
    rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, dnf: String(e.message).slice(0, 200), faults: [{ kind: 'dnf' }] }; bad++;
  }
  fs.appendFileSync(file, JSON.stringify(rec) + '\n');
  n++;
  if (n % 20 === 0) console.log(`${n}/${todo.length} cases, ${bad} with a fault, ${((Date.now() - T0) / 1000).toFixed(0)} s`);
}
if (cur) await leave(p, cur).catch(() => {});
console.log(`${CTX}: ran ${n} case(s), ${bad} with a fault; page errors: ${errs.length ? errs.join(' | ') : 'none'}`);
await b.close();
