/* v31.0 (E5C3, CP6.5) · EPISODE 5 CHAPTER 3'S SAVES, BY THE REAL ENTRY PATH (?ch= reads and writes no save: v18.4; made from
   tools/probes/e5c2save.mjs). On a phone page (390 x 844 at 2, a touch context): a save of the game's own making given each
   phase and receipt in turn, the page reloaded and Continue TAPPED on the title; what each lands on is read (the phase and
   its receipts, where he stands, the order up, the briefing, the question, Desmond, the key carried, the light) and
   photographed. Then a SAME-SITTING Continue (the menu, Back to the title screen, Continue, all tapped) from the fifth
   floor with the key in hand: it must land where a reload's does. Then a REPLAY (stage.reset, what a same-chapter replay
   runs: v8.1) from BACK AWAY read against a fresh start; and a REAL replay by the selector.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] [ONLY="room:;fifth:g"] sh tools/bslot.sh node tools/probes/e5c3save.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3save'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [], res = {};
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|no line|has no take|e5c3:/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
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
  await sleep(1500); await frames(6);
};
const read = () => p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), D = S.dbg.cast.desmond;
  return { state: E.getState(), phase: i.story.phase, found: (i.story.found || []).join(','), saved: E.kit.getPhase(), at: [E.yaw.position.x, E.yaw.position.z].map(v => +v.toFixed(2)),
           /* (the order as the player sees it: the box's words only while it is shown; hidden, it keeps its last words) */
           ev: !!E.kit.eventActive(), obj: (() => { const L = document.getElementById('objective'), B = document.querySelector('#objective .obox');
             if (!L || !B || L.classList.contains('hide') || getComputedStyle(L).display === 'none' || +getComputedStyle(L).opacity < 0.05) return '';
             return (B.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70); })(),
           held: i.story.held, look: i.story.look, busy: i.story.busy, desmond: D ? (D.hidden ? '-' : D.cur) : null, dpos: D && !D.hidden ? [D.group.position.x, D.group.position.z].map(v => +v.toFixed(2)) : null,
           back: i.story.back }; });
let saveN = 0;
async function continueFrom(save) {
  const tok = 'probeSave' + (++saveN);
  await p.addInitScript(([tok, s]) => { try { if (!sessionStorage.getItem(tok)) { sessionStorage.setItem(tok, '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, [tok, JSON.stringify(save)]);
  await boot(); await tapEl('startBtn'); await landed();
}
/* (a save of the game's own making, from a fresh game: its chapter and phase are then set for each case, e5c2save's way) */
await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
await tapEl('startBtn'); await toPlay(p, 1500000); await frames(6);
await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
const base0 = await p.evaluate(() => window.__enc.loadCheckpoint());
say('base save', JSON.stringify(base0).slice(0, 200));
const base = base0 || { ch: 'e5c3' };
const CASES = [
  /* his room: before the knock no order (the knock is 8 s in since R17: on a slow box the read can come after it, and
     then the order is "Open the door."), Desmond not there */
  ['room:', (r) => r.phase === 'room' && r.state === 'play' && r.desmond === '-' && ((r.found === '' && r.obj === '') || (r.found === 'k' && /Open the door/.test(r.obj)))],
  ['room:k', (r) => r.phase === 'room' && r.found === 'k' && /Open the door/.test(r.obj)],
  /* the knock: Desmond at the door, his line and Zavier's, then the order to go with him (a ride under way lands at the door) */
  ['knock:', (r) => r.phase === 'knock' && /Go with Desmond/.test(r.obj) && r.desmond !== '-'],
  ['knock:r', (r) => r.phase === 'knock' && /Go with Desmond/.test(r.obj) && r.desmond !== '-'],
  /* the fifth floor: he walks ahead, gives the key (it floats: R17), the order to open; with the key given, at once */
  ['fifth:', (r) => r.phase === 'fifth' && r.found === 'g' && /Open Desmond/.test(r.obj) && r.held === 1],
  ['fifth:g', (r) => r.phase === 'fifth' && r.found === 'g' && /Open Desmond/.test(r.obj) && r.held === 1],
  /* BACK AWAY: its briefing up, START waiting */
  ['retreat:', (r) => r.phase === 'retreat' && r.ev],
  /* the lift: the question */
  ['lift:', (r) => r.phase === 'lift' && r.state === 'decide']
];
let n = 0;
const ONLY = process.env.ONLY ? process.env.ONLY.split(';') : null;
const settle = () => p.waitForFunction(() => { const i = window.__enc.stage.info(); return !i.story.busy && i.queued === 0; }, null, { timeout: 180000, polling: 250 }).catch(() => say('  (not settled)'));
for (const [ph, want] of CASES) {
  if (ONLY && !ONLY.includes(ph)) continue;
  const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c3'; s.phase = ph;
  await continueFrom(s);
  if (ph !== 'room:' && ph !== 'retreat:' && ph !== 'lift:') { await settle(); await sleep(800); }
  const r = await read();
  ok('continue ' + ph, want(r), r);
  await p.screenshot({ path: `${OUT}/${++n}-continue-${ph.replace(/[:,]/g, '_')}.png`, timeout: 300000 });
}
/* a same-sitting Continue from the fifth floor with the key: the menu, the title, Continue, all tapped */
if (!ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c3'; s.phase = 'fifth:g';
  await continueFrom(s); await settle(); await sleep(1500); const before = await read();
  await tapEl('menuBtn'); await sleep(800); await tapEl('menuTitle'); await sleep(1500); await tapEl('startBtn'); await landed(); await settle(); await sleep(800);
  const r = await read();
  ok('same-sitting continue: lands where a reload does', r.phase === 'fifth' && r.found === 'g' && r.held === 1 && /Open Desmond/.test(r.obj), { before, r });
  await p.screenshot({ path: `${OUT}/${++n}-samesitting.png`, timeout: 300000 }); }
/* a replay: reset from BACK AWAY, read against what a fresh start reads */
if (!ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c3'; s.phase = 'retreat:';
  await continueFrom(s); await sleep(2500);
  await p.evaluate(() => { const E = window.__enc; if (E.kit.eventActive() && E.kit.abortEvent) E.kit.abortEvent(); E.kit.setPhase(null); E.stage.reset(); });
  await frames(10); await sleep(1500);
  const A = await p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info();
    return { story: i.story, press: E.kit.pressState ? E.kit.pressState() : null, beds: window.__CHAPTERS__.e5c3.ambience.beds.map(b => +b[1].toFixed(3)), btn: !!document.querySelector('.kitBtn[data-id="blow"]:not(.hidden)') }; });
  ok('replay: the play\'s state back to a fresh start', (A.story.found || []).length === 0 && !A.story.busy && A.story.held === 0 && !A.story.decOpen && A.story.back && !A.story.back.on && A.story.back.landed === 0, A); }
/* a REAL replay by the selector: from the fifth floor, the menu, Select a chapter, this chapter, Play it, all tapped */
if (!ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c3'; s.phase = 'fifth:g';
  await p.evaluate(() => localStorage.setItem('mz.encounters.progress', JSON.stringify({ reached: 'e5c3' })));
  await continueFrom(s); await sleep(4000);
  await tapEl('menuBtn'); await sleep(800); await tapEl('menuChapters'); await sleep(1500);
  const tile = await p.evaluate(() => { const e = document.querySelector('#chList .chTile[data-ch="e5c3"]'); if (!e) return null; e.scrollIntoView({ block: 'center', inline: 'center' }); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
  if (tile) { await p.touchscreen.tap(tile.x, tile.y); await sleep(900); await tapEl('chYes'); }
  await toPlay(p, 1500000); await landed(); await sleep(2000);
  const R = await read();
  ok('replay by the selector: his room as a fresh start', !!tile && R.phase === 'room' && R.found === '' && R.held === 0 && !R.ev && R.desmond === '-', R);
  await p.screenshot({ path: `${OUT}/${++n}-replay-selector.png`, timeout: 300000 }); }
fs.writeFileSync(OUT + '/save.json', JSON.stringify({ res, errs }, null, 1));
for (const e of errs.slice(0, 12)) say(e);
const bad = Object.values(res).filter(r => !r.ok).length;
say('failures', bad, 'errors', errs.length);
await b.close(); process.exit(bad || errs.length ? 1 : 0);
