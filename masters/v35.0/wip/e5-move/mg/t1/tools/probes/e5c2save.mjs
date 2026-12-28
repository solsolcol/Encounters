/* v30.0 (E5C2, CP6.5, build 6): EPISODE 5 CHAPTER 2'S SAVES, BY THE REAL ENTRY PATH (?ch= reads and writes no save: v18.4;
   tools/probes/e5c1save.mjs made for this chapter). On a phone page (390 x 844 at 2, a touch context): a save of the game's own
   making given each phase in turn, the page reloaded and Continue TAPPED on the title; what each lands on is read (the phase
   and its receipts, where he is and how he holds himself, the order up, the event's brief, the question, Darren's take, the
   table, the beds, the café's clock: 10:59 from the call's end on, build 9) and photographed. Then a SAME-SITTING Continue (the menu, Back to the title screen, Continue, all tapped)
   from sitting with him: it must land where a reload's does. Then a REPLAY (stage.reset, what a same-chapter replay runs:
   v8.1) from the tug of war: the play's state read against a fresh start's, key by key; and a REAL replay by the selector.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] [CHFILE=<e5c2.js>] node tools/probes/e5c2save.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c2save'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [], res = {};
if (process.env.CHFILE) { const CHSRC = fs.readFileSync(process.env.CHFILE, 'utf8');
  await p.route(new RegExp('/assets/e5c2\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: CHSRC })); }
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|no line|has no take|e5c2:/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const ok = (k, v, d) => { res[k] = { ok: !!v, d }; say(v ? 'ok  ' : 'FAIL', k, d === undefined ? '' : JSON.stringify(d).slice(0, 420)); };
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3); };
const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const e = document.getElementById(id); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, id); await p.touchscreen.tap(r.x, r.y); };
const landed = async () => {
  await p.waitForFunction(() => ['play', 'decide'].includes(window.__enc.getState()) || (window.__enc.kit && window.__enc.kit.eventActive && window.__enc.kit.eventActive()), null, { timeout: 1500000, polling: 300 });
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
  await sleep(3000); await frames(6);
};
const read = () => p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), D = S.dbg.cast.darren;
  return { state: E.getState(), phase: i.story.phase, found: i.story.found.join(','), saved: E.kit.getPhase(), at: [E.yaw.position.x, E.yaw.position.y, E.yaw.position.z].map(v => +v.toFixed(2)),
           pose: E.kit.getPose(), ev: !!E.kit.eventActive(), obj: ((document.querySelector('#objective .obox') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70),
           vis: (E.kit.vision() || {}).on, table: i.story.table, held: i.story.held, darren: D ? (D.hidden ? '-' : D.cur) : null, dpos: D ? D.group.position.toArray().map(v => +v.toFixed(2)) : null,
           beds: window.__CHAPTERS__.e5c2.ambience.beds.filter(b => b[1] > 0.01).map(b => b[0].replace('u52', '')).join(','), clock: (i.world || {}).clock || null,
           /* (build 13: the closing-up beat's own state: where the coffees are) */
           cups: S.plan.WORLD.cups ? S.plan.WORLD.cups() : null }; });
/* (the save laid by a one-shot script that runs before the page's own, on the next load: e5c1save's way) */
let saveN = 0;
async function continueFrom(save) {
  const tok = 'probeSave' + (++saveN);
  await p.addInitScript(([tok, s]) => { try { if (!sessionStorage.getItem(tok)) { sessionStorage.setItem(tok, '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, [tok, JSON.stringify(save)]);
  await boot(); await tapEl('startBtn'); await landed();
}
await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
await tapEl('startBtn'); await toPlay(p, 1500000); await frames(6);
await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
const base = await p.evaluate(() => window.__enc.loadCheckpoint());
say('base save', JSON.stringify(base).slice(0, 200));
const CASES = [
  /* (build 13, R43: CLOSING UP, the chapter's first phase: each of its receipts) */
  ['close:', (r) => r.phase === 'close' && r.found === '' && /Put the chairs up/.test(r.obj) && r.cups === 'counter' && r.darren !== '-'],
  ['close:a', (r) => r.phase === 'close' && r.found === 'a' && /Put the chairs up/.test(r.obj)],
  ['close:a,b,k', (r) => r.phase === 'close' && r.found === 'a,b,k' && /amulet/i.test(r.obj)],
  ['close:a,b,k,m', (r) => r.phase === 'close' && r.found === 'a,b,k,m' && /Spirit Vision/.test(r.obj)],
  ['close:a,b,k,m,v', (r) => r.phase === 'close' && r.found === 'a,b,k,m,v' && /coffees to the table/.test(r.obj)],
  ['safe:', (r) => r.phase === 'safe' && r.found === '' && r.pose === 'standing' && /Move the table/.test(r.obj) && r.table === 0 && /cafe/.test(r.beds)],
  ['safe:t,l', (r) => r.phase === 'safe' && r.found === 't,l' && /Check on him/.test(r.obj) && r.table === 1],
  ['safe:t,l,c', (r) => r.phase === 'safe' && r.found === 't,l,c' && /Spirit Vision/.test(r.obj) && r.table === 1],
  ['safe:t,l,c,v', (r) => r.phase === 'safe' && r.found === 't,l,c,v' && /draw it out/i.test(r.obj)],
  ['tug:', (r) => r.phase === 'tug' && r.ev && r.table === 1],
  /* (build 13: the phase opens on his "Hey. You okay?" and Darren's answer, the order after them (R35, R36): read once they
     are done; its bed the calm after the call, u52m6after, the confession's music later) */
  ['sit:', (r) => r.phase === 'sit' && r.found === '' && /some water/.test(r.obj) && r.table === 0 && r.held === 0 && /m6after/.test(r.beds) && r.clock === '10:59'],
  ['sit:w', (r) => r.phase === 'sit' && r.found === 'w' && /Sit with him/.test(r.obj) && r.held === 1 && r.clock === '10:59'],
  ['ask:', (r) => r.phase === 'ask' && r.state === 'play' && r.pose === 'lying' && Math.abs(r.at[1] - 1.18) < 0.05 && /Spirit Vision/.test(r.obj) && r.clock === '10:59'],
  ['ask:e', (r) => r.phase === 'ask' && r.state === 'decide' && r.pose === 'lying' && r.clock === '10:59']
];
let n = 0;
const ONLY = process.env.ONLY ? process.env.ONLY.split(';') : null;   // (build 13: a few cases by their phases, ';' between)
const settle = () => p.waitForFunction(() => { const i = window.__enc.stage.info(); return !i.story.busy && i.queued === 0; }, null, { timeout: 120000, polling: 250 }).catch(() => say('  (not settled)'));
for (const [ph, want] of CASES) {
  if (ONLY && !ONLY.includes(ph)) continue;
  const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c2'; s.phase = ph;
  await continueFrom(s); await settle(); await sleep(600); const r = await read();
  ok('continue ' + ph, want(r), r);
  await p.screenshot({ path: `${OUT}/${++n}-continue-${ph.replace(/[:,]/g, '_')}.png`, timeout: 300000 });
}
/* a same-sitting Continue from sitting with him: the menu, the title, Continue, all tapped */
if (!ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c2'; s.phase = 'sit:w';
  await continueFrom(s); await sleep(6000); const before = await read();
  await tapEl('menuBtn'); await sleep(800); await tapEl('menuTitle'); await sleep(1500); await tapEl('startBtn'); await landed();
  const r = await read();
  ok('same-sitting continue: lands where a reload does', r.phase === 'sit' && r.found === 'w' && r.held === 1 && /Sit with him/.test(r.obj), { before, r });
  await p.screenshot({ path: `${OUT}/${++n}-samesitting.png`, timeout: 300000 }); }
/* a replay: reset from the tug of war, read against a fresh start */
if (!ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c2'; s.phase = 'tug:';
  await continueFrom(s); await sleep(4000);
  await p.evaluate(() => { const E = window.__enc; if (E.kit.eventActive() && E.kit.abortEvent) E.kit.abortEvent(); E.kit.setPhase(null); E.stage.reset(); });
  await frames(10); await sleep(1500);
  const A = await p.evaluate(() => { const E = window.__enc, S = E.stage, t = S.dbg.thread;
    return { story: S.info().story, pulse: !!E.kit.getPulse(), strain: E.stakes().strain, urge: E.stakes().urge, beds: window.__CHAPTERS__.e5c2.ambience.beds.map(b => +b[1].toFixed(3)), rate: window.__CHAPTERS__.e5c2.ambience.beds.find(b => b[0] === 'u52breath')[3], thread: { k: t.k, asked: t.asked, hold: t.hold } }; });
  ok('replay: the play\'s state back to a fresh start', A.story.found.length === 0 && !A.story.busy && A.story.table === 0 && A.story.held === 0 && !A.pulse && A.rate === 1 && A.thread.k === 0 && !A.thread.asked, A); }
/* a REAL replay by the selector (v8.2, v7.3): from sitting with him, the menu, Select a chapter, this chapter, Play it, all tapped */
if (!ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c2'; s.phase = 'sit:w';
  await p.evaluate(() => localStorage.setItem('mz.encounters.progress', JSON.stringify({ reached: 'e5c2' })));
  await continueFrom(s); await sleep(5000);
  await tapEl('menuBtn'); await sleep(800); await tapEl('menuChapters'); await sleep(1500);
  const tile = await p.evaluate(() => { const e = document.querySelector('#chList .chTile[data-ch="e5c2"]'); if (!e) return null; e.scrollIntoView({ block: 'center', inline: 'center' }); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
  if (tile) { await p.touchscreen.tap(tile.x, tile.y); await sleep(900); await tapEl('chYes'); }
  await toPlay(p, 1500000); await landed(); await sleep(3000);
  const R = await read();
  /* (build 13: a fresh start is closing up, at the door, the coffees on the counter) */
  ok('replay by the selector: the café as a fresh start', !!tile && R.phase === 'close' && R.found === '' && R.pose === 'standing' && R.table === 0 && R.held === 0 && !R.vis && !R.ev && /Put the chairs up/.test(R.obj) && R.cups === 'counter', R);
  await p.screenshot({ path: `${OUT}/${++n}-replay-selector.png`, timeout: 300000 }); }
fs.writeFileSync(OUT + '/save.json', JSON.stringify({ res, errs }, null, 1));
for (const e of errs.slice(0, 12)) say(e);
const bad = Object.values(res).filter(r => !r.ok).length;
say('failures', bad, 'errors', errs.length);
await b.close(); process.exit(bad || errs.length ? 1 : 0);
