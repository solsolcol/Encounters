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
  /* one instrument drawn in several pieces (the page finds each piece as a thing, because the instrument's own box is
     the whole page): its pieces are drawn together on purpose */
  ['#evSeesaw *', '#evSeesaw *', 'the seesaw: its plank lies on its pivot and across its level line'],
  ['#evTug *', '#evTug *', 'the tug of war: its line ends at its grip'],
  ['#evRhythm *', '#evRhythm *', 'the rhythm game: its lanes, circles and words are one picture'],
];

/* things that follow a point in the 3D world (main.js writes their place every frame from a projected point): a meeting
   with one of them is reported apart, as `world` */
const WORLD = ['#tagMarks', '#tagArrow', '#tagMate', '#hotmarks', '#chgMarks', '#waypoint', '#popLayer', '#evTug .tline', '#lifeBar', '#life'];
/* SHOTS=1: a picture of every case with a fault that is not a window over the HUD, to be looked at full size */
const SHOTS = process.env.SHOTS === '1'; if (SHOTS) fs.mkdirSync(`${OUT}/shots-${CTX}`, { recursive: true });

/* the STATES: each is set by the engine's own verbs on the fixture, and undone. A later state does not lean on an earlier.
   `grid` says which page sizes a state is run on: 'all' (every size) or 'few' (FEW below: the minigames, whose own
   panels are not what the first groups of the layout change; they are read for what stands beside them) */
const OBJ2 = 'FIRE at the Prai with Grandmaster Pho.';
const OBJ4 = 'BIND a Prai with Zavier, then FIRE and BAG it with Pho. 8 left.';
const CAP = { text: 'The fire only chases them. They hide, and they come back.', sub: 'Grandmaster Pho' };
const CAPL = { text: 'I told him to keep it because the shop was doing well, and I never once asked what it was still owed for all of that.', sub: '' };
const J = JSON.stringify;
const capJs = (c) => `K.captions([{ at: 0, end: 6000, text: ${J(c.text)}, sub: ${J(c.sub)} }]);`;
const STATES = {
  play: { on: `K.objective(null, { complete: false }); K.captions(null);`, off: `` },
  obj: { on: `K.objective(${J(OBJ2)}, { complete: false });`, off: `K.objective(null, { complete: false });` },
  objLong: { on: `K.objective(${J(OBJ4)}, { complete: false }); K.timer(600, () => {});`, off: `K.objective(null, { complete: false }); K.timer(null);` },
  caps: { on: `K.objective(${J(OBJ2)}, { complete: false }); ${capJs(CAP)}`, off: `K.objective(null, { complete: false }); K.captions(null);` },
  capsLong: { on: `K.objective(${J(OBJ4)}, { complete: false }); ${capJs(CAPL)}`, off: `K.objective(null, { complete: false }); K.captions(null);` },
  buttons: { on: `K.objective(${J(OBJ4)}, { complete: false }); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} });`,
             off: `K.objective(null, { complete: false }); K.button('hudA', null); K.button('hudB', null);` },
  /* her banner (a chapter's kit.presence), alone and with everything that can stand beside it */
  presence: { on: `K.presence(1);`, off: `K.presence(0);`, wait: `document.body.classList.contains('haunted') || !!document.querySelector('#haunt:not(.hide)')` },
  presenceFull: { on: `K.presence(1); K.objective(${J(OBJ4)}, { complete: false }); K.timer(600, () => {}); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} }); ${capJs(CAP)}`,
                  off: `K.presence(0); K.objective(null, { complete: false }); K.timer(null); K.captions(null); K.button('hudA', null); K.button('hudB', null);` },
  weapon: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.weaponOut(true);`, off: `K.objective(null, { complete: false }); K.weaponOut(false);` },
  weaponNo: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.weaponOut(true); K.weaponBlock('Not in here. Somebody is praying.'); K.fire(); ${capJs(CAP)}`,
              off: `K.objective(null, { complete: false }); K.captions(null); K.weaponBlock(null); K.weaponOut(false);` },
  sight: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.vision({ r: 3, moving: false }); K.visionStrain(0.9, { warn: 0.85 }); K.visionUrge('close');`,
           off: `K.objective(null, { complete: false }); K.visionStrain(null); K.visionUrge(false); K.vision(null);` },
  life: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.health({ label: 'Her', k: 0.6, at: () => ({ x: 0, y: 1.5, z: 4 }) }); K.bar(0.5);`, off: `K.objective(null, { complete: false }); K.health(null); K.bar(null);` },
  way: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.waypoint({ x: 0, y: 1, z: 0 });`, off: `K.objective(null, { complete: false }); K.waypoint(null);` },
  /* (each word has a key, so laying it again takes the old one's place; taken off by a word that lasts no time) */
  pops: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.pop('4 of 9', { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 9000, key: 'a' }); K.pop('CAUGHT', { screen: { sx: 0.5, sy: 0.12 }, tone: 'white', secs: 9000, key: 'b' });`,
          off: `K.objective(null, { complete: false }); K.pop('.', { screen: { sx: 0.5, sy: 0.3 }, secs: 0.01, key: 'a' }); K.pop('.', { screen: { sx: 0.5, sy: 0.12 }, secs: 0.01, key: 'b' });`, redo: true, gone: `!document.querySelector('#popLayer .popW')` },
  fight: { on: `S.fightOpen({}); K.objective(${J(OBJ2)}, { complete: false });`, off: `K.objective(null, { complete: false }); S.fightEnd();`, wait: `K.tagState().on` },
  fightParty: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${J(OBJ2)}, { complete: false });`, off: `K.objective(null, { complete: false }); S.fightEnd();`, wait: `K.tagState().on` },
  fightPartyLong: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${J(OBJ4)}, { complete: false }); ${capJs(CAP)}`,
                    off: `K.objective(null, { complete: false }); K.captions(null); S.fightEnd();`, wait: `K.tagState().on` },
  fightCall: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${J(OBJ4)}, { complete: false }); K.tagAct('zap', { call: true, wide: true, fill: 0.6 }); ${capJs(CAP)}`,
               off: `K.objective(null, { complete: false }); K.captions(null); S.fightEnd();`, wait: `K.tagState().on` },
};
/* the minigames: each kind's briefing window, and the kind running. The numbers are fixturetest's own, with the clock long */
const EVS = {
  tap: `{ kind: 'tap', secs: 900 }`, timed: `{ kind: 'timed', open: 600, close: 900 }`,
  mash: `{ kind: 'mash', secs: 900, start: 0.5, decay: 0, gain: 0.02 }`, hold: `{ kind: 'hold', secs: 900, grace: 900 }`,
  heartbeat: `{ kind: 'heartbeat', n: 400, bpm: 30, win: 0.34, zone: 1, lead: 600 }`,
  resist: `{ kind: 'resist', secs: 900, rate0: 0, rate1: 0, window: 1, grace: 900, lead: 600, empty: 9000 }`,
  steady: `{ kind: 'steady', secs: 900, amp0: 0, amp1: 0, tug0: 0, tug1: 0, grace: 900, lead: 600 }`,
  seesaw: `{ kind: 'seesaw', secs: 900, push0: 0, push1: 0, inst: 0, flipGap0: 900, flipGap1: 900, grace: 900, lead: 600 }`,
  focus: `{ kind: 'focus', targets: [{ sx: 0.5, sy: 0.5 }, { sx: 0.3, sy: 0.4 }], secs: 900 }`,
  sequence: `{ kind: 'sequence', items: [{ label: 'Light the candle' }, { label: 'Pour the water' }, { label: 'Tie the thread' }], secs: 900 }`,
  match: `{ kind: 'match', pairs: [{ id: 'a', label: 'The bowl', to: 'On the mat' }, { id: 'b', label: 'The thread', to: 'Round his wrist' }], secs: 900 }`,
  craft: `{ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, steps: [{ g: 'twist', turns: 40 }] }`,
  yield: `{ kind: 'yield', fill: 9000, at: { sx: 0.5, sy: 0.5 } }`,
  breath: `{ kind: 'breath', breaths: [{ enough: 600, edge: 900, told: true }] }`,
  gate: `{ kind: 'gate', breaths: [{ enough: 600, edge: 900, told: true }] }`,
  tug: `{ kind: 'tug', at: { sx: 0.5, sy: 0.3 }, secs: 900, gap0: 600, gap1: 700, drain: 0 }`,
  rhythm: `{ kind: 'rhythm', at: { sx: 0.5, sy: 0.3 }, chart: [{ lane: 1, t0: 600, t1: 601 }], secs: 900 }`,
  surface: `{ kind: 'surface', secs: 900, start: 0.3, sink: 0, pull: 0, goal: 0.99, hold: 600, lead: 600 }`,
};
for (const k of Object.keys(EVS)) {
  const o = EVS[k].replace(/^\{/, `{ label: 'KEEP THE WATER STILL', brief: 'Keep the light inside the ring. When it drifts, draw it back with one finger.',`);
  /* (the briefing is up once the event has started and is still briefing; START is the engine's own press, as fixturetest's) */
  const EVD = `(E.kitDebug().event || {})`;
  STATES['ev_' + k + '_brief'] = { grid: 'few', on: `K.objective(${J(OBJ2)}, { complete: false }); window.__hudEv = K.event(${o});`, off: `K.abortEvent(); K.objective(null, { complete: false });`,
                                   wait: `${EVD}.started && ${EVD}.briefing`, gone: `!window.__enc.kit.eventActive()` };
  STATES['ev_' + k + '_run'] = { grid: 'few', on: `K.objective(${J(OBJ2)}, { complete: false }); window.__hudEv = K.event(${o});`, off: `K.abortEvent(); K.objective(null, { complete: false });`,
                                 wait: `${EVD}.started && ${EVD}.briefing`, then: `E.evPress(); E.evRelease();`, wait2: `${EVD}.started && !${EVD}.briefing`, gone: `!window.__enc.kit.eventActive()` };
}
const SIZES_PHONE = [];
for (const w of [320, 360, 375, 384, 393, 412, 430, 480, 600]) for (const h of [480, 553, 600, 650, 672, 704, 740, 785, 832, 880, 932]) SIZES_PHONE.push([w, h]);
for (const [w, h] of [[568, 320], [640, 360], [667, 375], [740, 340], [832, 340], [852, 393], [932, 430]]) SIZES_PHONE.push([w, h]);
const SIZES_DESK = [[800, 600], [1024, 640], [1024, 768], [1280, 720], [1280, 800], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440], [640, 480], [500, 800], [1600, 500]];
const FEW_PHONE = [[320, 553], [360, 650], [384, 650], [375, 553], [390, 844], [412, 785], [430, 932], [740, 340], [852, 393]];
const FEW_DESK = [[800, 600], [1280, 720], [1920, 1080]];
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
/* THE SAME EVERY RUN: the fixture's ghost is stood down (her banner is a state of its own, through kit.presence), and his
   three numbers are put back to full before every case, so nothing drains into a faint or a film in the middle of a sweep */
const steady = () => p.evaluate(() => { const E = window.__enc; if (E.ghostOff) E.ghostOff(true); E.stats.sanity = 100; E.stats.awareness = Math.max(E.stats.awareness, 50); return E.getState(); });
await steady();
console.log(`booted in ${((Date.now() - T0) / 1000).toFixed(0)} s`);
const run = (js) => p.evaluate((js) => { const E = window.__enc, K = E.kit, S = E.stage; return (new Function('E', 'K', 'S', js))(E, K, S); }, js);
/* settled: two looks in a row, a drawn frame apart, find every thing in the same place (polled, never timed) */
const look = () => p.evaluate(() => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => {
  const r = window.__hudCheck({ step: 64, world: ['#tagMarks', '#tagArrow', '#tagMate', '#hotmarks', '#chgMarks', '#waypoint', '#popLayer', '#evTug .tline'] });
  res(JSON.stringify(r.units.filter(u => !u.world).map(u => u.name + u.box.join(',')))); }))));
const settle = async () => { let a = await look(); for (let i = 0; i < 12; i++) { await p.waitForTimeout(140); const c = await look(); if (c === a) return true; a = c; } return false; };
let n = 0, bad = 0, cur = null;
for (const [st, w, h] of todo) {
  if (LIMIT && n >= LIMIT) break;
  const t1 = Date.now();
  const one = (async () => {
    if (cur !== st) {
      if (cur && STATES[cur].off) await run(STATES[cur].off);
      if (cur && STATES[cur].gone) await p.waitForFunction((js) => (new Function('return (' + js + ')'))(), STATES[cur].gone, { timeout: 15000, polling: 100 });
      await p.setViewportSize({ width: w0, height: h0 });
      await run(STATES[st].on);
      const until = (js) => p.waitForFunction((js) => { const E = window.__enc, K = E.kit, S = E.stage; return (new Function('E', 'K', 'S', 'return (' + js + ')'))(E, K, S); }, js, { timeout: 20000, polling: 100 });
      if (STATES[st].wait) await until(STATES[st].wait);
      if (STATES[st].then) await run(STATES[st].then);
      if (STATES[st].wait2) await until(STATES[st].wait2);
      cur = st;
    }
    else if (STATES[st].redo) await run(STATES[st].on);
    const gs = await steady();
    await p.setViewportSize({ width: w, height: h });
    const still = await settle();
    /* read with every moving part held at the start of its loop, and again at its middle (where a pulse is widest):
       what either finds is reported; the things' places are the first reading's */
    const r = await p.evaluate(([allow, touch, world]) => new Promise(res => {
      const once = (ph) => { const held = window.__hudFreeze(ph); void document.body.offsetWidth; const q = window.__hudCheck({ allow, touch, world }); window.__hudThaw(held); return q; };
      const a = once(0), b = once(0.5), seen = new Set(a.faults.map(f => f.kind + '|' + f.a + '|' + (f.b || '')));
      for (const f of b.faults) if (!seen.has(f.kind + '|' + f.a + '|' + (f.b || ''))) { f.phase = 0.5; a.faults.push(f); }
      res(a); }), [ALLOW, touch, WORLD]);
    return { still, r, gs };
  })();
  let rec;
  try {
    const got = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in ' + CASE_MS + ' ms')), CASE_MS))]);
    const faults = got.r.faults.filter(f => f.kind !== 'meant');
    rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, still: got.still, game: got.gs, units: got.r.units, faults };
    if (faults.some(f => f.kind !== 'under' && f.kind !== 'world')) { bad++; if (SHOTS) await p.screenshot({ path: `${OUT}/shots-${CTX}/${st}_${w}x${h}.png` }).catch(() => {}); }
  } catch (e) { rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, dnf: String(e.message).slice(0, 200), faults: [{ kind: 'dnf' }] }; bad++; cur = null; }
  fs.appendFileSync(file, JSON.stringify(rec) + '\n');
  n++;
  if (n % 20 === 0) console.log(`${n}/${todo.length} cases, ${bad} with a fault, ${((Date.now() - T0) / 1000).toFixed(0)} s`);
}
if (cur && STATES[cur].off) await run(STATES[cur].off).catch(() => {});
console.log(`${CTX}: ran ${n} case(s), ${bad} with a fault; page errors: ${errs.length ? errs.join(' | ') : 'none'}`);
await b.close();
