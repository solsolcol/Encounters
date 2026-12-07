/* hudsweep — the HUD laid out in every state on every page size, each case read by tools/hud/hudcheck.js (every thing
   against every other), one line a case written to disk AS IT COMES (docs/HUD-LAYOUT-PLAN.md §3 C and I; v30.0, 7 Dec
   2026, R85 to R87). It boots the FIXTURE chapter (no location, no models: seconds, not minutes), sets each state through
   the engine's own verbs, and only resizes the page between cases.

     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [STATES=a,b] [SIZES=360x672,...] [LIMIT=n]
       sh tools/bslot.sh node tools/hud/hudsweep.mjs

   RESUMABLE: a case already in <OUT>/<ctx>.jsonl is not run again; a run stopped at any point goes on from the next case.
   NEVER WAITED ON: every case has a hard limit (CASE_MS) and is written as "dnf" (did not finish), which counts as a fault.
   No list of HUD elements lives here: only the STATES (what the game is doing) and the SIZES. What meets what is found.
   The pairs meant to meet are in ALLOW below, each with its reason; anything not there is reported. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/hudsweep'; fs.mkdirSync(OUT, { recursive: true });
const CTX = process.env.CTX || 'phone', touch = CTX !== 'desk';
const CASE_MS = +(process.env.CASE_MS || 30000);
const CHECK = fileURLToPath(new URL('./hudcheck.js', import.meta.url));

/* pairs MEANT to meet, each with its reason (reviewed against the code; an unknown meeting is never silently allowed) */
const ALLOW = [
  ['#reticle', '*', 'the aim point is drawn at the middle of the picture, over whatever is there'],
  ['#aimDot', '*', 'the aim dot likewise'],
];

/* things that follow a point in the 3D world (main.js writes their place every frame from a projected point): a meeting
   with one of them is reported apart, as `world` */
const WORLD = ['#tagMarks', '#tagArrow', '#tagMate', '#hotmarks', '#chgMarks', '#waypoint', '#popLayer'];

/* the STATES: each is set by the engine's own verbs on the fixture, and undone. A later state does not lean on an earlier */
const OBJ2 = 'FIRE at the Prai with Grandmaster Pho.';
const OBJ4 = 'BIND a Prai with Zavier, then FIRE and BAG it with Pho. 8 left.';
const CAP = { text: 'The fire only chases them. They hide, and they come back.', sub: 'Grandmaster Pho' };
const CAPL = { text: 'I told him to keep it because the shop was doing well, and I never once asked what it was still owed for all of that.', sub: '' };
const STATES = {
  play: { on: `K.objective(null); K.captions(null);`, off: `` },
  obj: { on: `K.objective(${JSON.stringify(OBJ2)}, { complete: false });`, off: `K.objective(null);` },
  objLong: { on: `K.objective(${JSON.stringify(OBJ4)}, { complete: false }); K.timer(600, () => {});`, off: `K.objective(null); K.timer(null);` },
  caps: { on: `K.objective(${JSON.stringify(OBJ2)}, { complete: false }); K.captions([{ at: 0, end: 6000, text: ${JSON.stringify(CAP.text)}, sub: ${JSON.stringify(CAP.sub)} }]);`, off: `K.objective(null); K.captions(null);` },
  capsLong: { on: `K.objective(${JSON.stringify(OBJ4)}, { complete: false }); K.captions([{ at: 0, end: 6000, text: ${JSON.stringify(CAPL.text)}, sub: '' }]);`, off: `K.objective(null); K.captions(null);` },
  buttons: { on: `K.objective(${JSON.stringify(OBJ4)}, { complete: false }); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} });`,
             off: `K.objective(null); K.button('hudA', null); K.button('hudB', null);` },
  weapon: { on: `K.objective(${JSON.stringify(OBJ2)}, { complete: false }); K.weaponOut(true);`, off: `K.objective(null); K.weaponOut(null);` },
  fight: { on: `S.fightOpen({}); K.objective(${JSON.stringify(OBJ2)}, { complete: false });`, off: `K.objective(null); S.fightEnd();`, wait: `K.tagState().on` },
  fightParty: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${JSON.stringify(OBJ2)}, { complete: false });`, off: `K.objective(null); S.fightEnd();`, wait: `K.tagState().on` },
  fightPartyLong: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${JSON.stringify(OBJ4)}, { complete: false }); K.captions([{ at: 0, end: 6000, text: ${JSON.stringify(CAP.text)}, sub: ${JSON.stringify(CAP.sub)} }]);`,
                    off: `K.objective(null); K.captions(null); S.fightEnd();`, wait: `K.tagState().on` },
};
const SIZES_PHONE = [];
for (const w of [320, 360, 375, 384, 393, 412, 430, 480, 600]) for (const h of [480, 553, 600, 650, 672, 704, 740, 785, 832, 880, 932]) SIZES_PHONE.push([w, h]);
for (const [w, h] of [[568, 320], [640, 360], [667, 375], [740, 340], [832, 340], [852, 393], [932, 430]]) SIZES_PHONE.push([w, h]);
const SIZES_DESK = [[800, 600], [1024, 640], [1024, 768], [1280, 720], [1280, 800], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440], [640, 480], [500, 800], [1600, 500]];
const pick = (env, all) => !env ? all : env.split(',').map(s => s.split('x').map(Number));
const SIZES = pick(process.env.SIZES, touch ? SIZES_PHONE : SIZES_DESK);
const WANT = (process.env.STATES || Object.keys(STATES).join(',')).split(',').filter(k => STATES[k]);

const file = `${OUT}/${CTX}.jsonl`;
const done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { if (!l.trim()) continue; try { const r = JSON.parse(l); done.add(r.state + '|' + r.w + 'x' + r.h); } catch { } }
const todo = []; for (const st of WANT) for (const [w, h] of SIZES) if (!done.has(st + '|' + w + 'x' + h)) todo.push([st, w, h]);
console.log(`${CTX}: ${todo.length} case(s) to run, ${done.size} already on disk`);
if (!todo.length) process.exit(0);
const LIMIT = +(process.env.LIMIT || 0);

const b = await chromium.launch(LAUNCH);
const UA = 'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Mobile Safari/537.36';
const [w0, h0] = touch ? [390, 844] : [1280, 800];
const ctx = await b.newContext(touch ? { viewport: { width: w0, height: h0 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, userAgent: UA } : { viewport: { width: w0, height: h0 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.setDefaultTimeout(120000);
const T0 = Date.now();
await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
await p.addScriptTag({ path: CHECK });
console.log(`booted in ${((Date.now() - T0) / 1000).toFixed(0)} s`);
const run = (js) => p.evaluate((js) => { const E = window.__enc, K = E.kit, S = E.stage; return (new Function('E', 'K', 'S', js))(E, K, S); }, js);
/* settled: two looks in a row, a drawn frame apart, find every thing in the same place (polled, never timed) */
const look = () => p.evaluate(() => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => {
  const r = window.__hudCheck({ step: 64, world: ['#tagMarks', '#tagArrow', '#tagMate', '#hotmarks', '#chgMarks', '#waypoint', '#popLayer'] });
  res(JSON.stringify(r.units.filter(u => !u.world).map(u => u.name + u.box.join(',')))); }))));
const settle = async () => { let a = await look(); for (let i = 0; i < 12; i++) { await p.waitForTimeout(140); const c = await look(); if (c === a) return true; a = c; } return false; };
let n = 0, bad = 0, cur = null;
for (const [st, w, h] of todo) {
  if (LIMIT && n >= LIMIT) break;
  const t1 = Date.now();
  const one = (async () => {
    if (cur !== st) {
      if (cur && STATES[cur].off) await run(STATES[cur].off);
      await p.setViewportSize({ width: w0, height: h0 });
      await run(STATES[st].on);
      if (STATES[st].wait) await p.waitForFunction((js) => { const E = window.__enc, K = E.kit, S = E.stage; return (new Function('E', 'K', 'S', 'return (' + js + ')'))(E, K, S); }, STATES[st].wait, { timeout: 20000, polling: 100 });
      cur = st;
    }
    await p.setViewportSize({ width: w, height: h });
    const still = await settle();
    const r = await p.evaluate(([allow, touch, world]) => window.__hudCheck({ allow, touch, world }), [ALLOW, touch, WORLD]);
    return { still, r };
  })();
  let rec;
  try {
    const got = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in ' + CASE_MS + ' ms')), CASE_MS))]);
    const faults = got.r.faults.filter(f => f.kind !== 'meant');
    rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, still: got.still, units: got.r.units, faults };
    if (faults.some(f => f.kind !== 'under' && f.kind !== 'world')) bad++;
  } catch (e) { rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, dnf: String(e.message).slice(0, 200), faults: [{ kind: 'dnf' }] }; bad++; cur = null; }
  fs.appendFileSync(file, JSON.stringify(rec) + '\n');
  n++;
  if (n % 20 === 0) console.log(`${n}/${todo.length} cases, ${bad} with a fault, ${((Date.now() - T0) / 1000).toFixed(0)} s`);
}
if (cur && STATES[cur].off) await run(STATES[cur].off).catch(() => {});
console.log(`${CTX}: ran ${n} case(s), ${bad} with a fault; page errors: ${errs.length ? errs.join(' | ') : 'none'}`);
await b.close();
