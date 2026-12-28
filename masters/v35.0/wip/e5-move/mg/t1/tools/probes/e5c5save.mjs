/* v33.0 (E5C5, CP5.1) · EPISODE 5 CHAPTER 5'S SAVES, BY THE REAL ENTRY PATH (?ch= reads and writes no save: v18.4; made from
   tools/probes/e5c4save.mjs). On a phone page (390 x 844 at 2, a touch context): a save of the game's own making given each
   phase and receipt in turn (the night's ledger in capitals riding with them), the page reloaded and Continue TAPPED on the
   title; what each lands on is read (the phase and its receipts, the order up, the night's card, the light, the curtains,
   the decision) and photographed. Then a SAME-SITTING Continue (the menu, Back to the title screen, Continue, all tapped)
   from her room: it must land where a reload's does. Then a REPLAY (stage.reset, what a same-chapter replay runs: v8.1)
   from her room, read against a fresh start. Every case has a hard limit and is written to disk as it comes.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] [ONLY="room:n;hers:P"] [SKIP=same,replay] node tools/probes/e5c5save.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c5save'; fs.mkdirSync(OUT, { recursive: true });
const SKIP = (process.env.SKIP || '').split(',');
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [], res = {};
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|no line|has no take|e5c5:/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const ok = (k, v, d) => { res[k] = { ok: !!v, d }; say(v ? 'ok  ' : 'FAIL', k, d === undefined ? '' : JSON.stringify(d).slice(0, 460));
  fs.writeFileSync(OUT + '/save.json', JSON.stringify({ res, errs }, null, 1)); };
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3); };
const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const e = document.getElementById(id); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, id); await p.touchscreen.tap(r.x, r.y); };
const landed = async () => {
  await p.waitForFunction(() => ['play', 'decide'].includes(window.__enc.getState()) || (window.__enc.kit && window.__enc.kit.eventActive && window.__enc.kit.eventActive()), null, { timeout: 1500000, polling: 300 });
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
  await sleep(1500); await frames(6);
};
/* (what the player has before him: the phase and its receipts, the order as he sees it, the night's card, the light) */
const read = () => p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), st = i.story, d = E.kitDebug ? E.kitDebug() : {};
  return { state: E.getState(), phase: st.phase, found: (st.found || []).join(','), saved: E.kit.getPhase(), look: st.look,
           ev: !!E.kit.eventActive(), brief: !!(d.event && d.event.briefing),
           obj: (() => { const L = document.getElementById('objective'), B = document.querySelector('#objective .obox');
             if (!L || !B || L.classList.contains('hide') || getComputedStyle(L).display === 'none' || +getComputedStyle(L).opacity < 0.05) return '';
             return (B.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70); })(),
           busy: st.busy, decOpen: st.decOpen, banging: st.room && st.room.banging, world: i.world || null }; });
/* the save itself, as the game wrote it */
const stored = () => p.evaluate(() => { try { const s = JSON.parse(localStorage.getItem('mz.encounters.checkpoint') || 'null'); return s ? { ch: s.ch, phase: s.phase } : null; } catch { return null; } });
let saveN = 0;
async function continueFrom(save) {
  const tok = 'probeSave' + (++saveN);
  await p.addInitScript(([tok, s]) => { try { if (!sessionStorage.getItem(tok)) { sessionStorage.setItem(tok, '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, [tok, JSON.stringify(save)]);
  await boot(); await tapEl('startBtn'); await landed();
}
/* an order comes after the lines before it (v21.21): read it once the chapter has settled */
const settled = () => p.waitForFunction(() => { const i = window.__enc.stage.info(); return !i.story.busy && i.queued === 0 && !i.pending && window.__enc.getState() === 'play'; }, null, { timeout: 180000, polling: 250 }).then(() => true, () => false);
/* (a save of the game's own making, from a fresh game: its chapter and phase then set for each case, e5c2save's way) */
await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
await tapEl('startBtn'); await toPlay(p, 1500000); await frames(6);
await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
const base0 = await p.evaluate(() => window.__enc.loadCheckpoint());
say('base save', JSON.stringify(base0).slice(0, 200));
const base = base0 || { ch: 'e5c5' };
const has = (r, ...cs) => cs.every(c => (',' + r.found + ',').includes(',' + c + ','));
const CASES = [
  /* a chapter-start save (no phase: the advance from the tree chapter writes one): THE NIGHT's card first */
  [null, (r) => r.phase === 'room' && r.brief],
  ['room:', (r) => r.phase === 'room' && r.brief],
  /* the card read: the first order */
  ['room:n', (r) => r.phase === 'room' && !r.ev && /bag down/i.test(r.obj)],
  ['room:n,b', (r) => r.phase === 'room' && /curtains/i.test(r.obj)],
  ['room:n,b,c', (r) => r.phase === 'room' && /main light/i.test(r.obj)],
  /* the light off: the lamps' light and the banging's order (the banging begins) */
  ['room:n,b,c,l', (r) => r.phase === 'room' && r.look === 'LAMPS' && /banging/i.test(r.obj)],
  /* the banging found and answered, the knock not yet: the knock comes, then its order */
  ['room:n,b,c,l,f,H', (r) => r.phase === 'room' && r.look === 'LAMPS' && has(r, 'H') && /door/i.test(r.obj)],
  ['room:n,b,c,l,f,k,H,1', (r) => r.phase === 'room' && /Answer the door/i.test(r.obj) && has(r, 'H', '1')],
  /* her room: the order, the ledger carried */
  ['hers:P,1', (r) => r.phase === 'hers' && /Look around her room/i.test(r.obj) && has(r, 'P', '1')],
  ['hers:s,t,P,2', (r) => r.phase === 'hers' && has(r, 's', 't', 'P', '2') && !has(r, 'w')],
  /* the question */
  ['ask:H,P,X,1,2,3', (r) => r.phase === 'ask' && r.state === 'decide' && has(r, 'H', 'P', 'X', '1', '2', '3')]
];
let n = 0, fresh = null;
const ONLY = process.env.ONLY ? process.env.ONLY.split(';') : null;
for (const [ph, want] of CASES) {
  if (ONLY && !ONLY.includes(String(ph))) continue;
  const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c5'; if (ph == null) delete s.phase; else s.phase = ph;
  await continueFrom(s);
  if (ph !== null && ph !== 'room:' && !/^ask/.test(ph)) await settled();
  /* (the knock's order comes a few seconds after a found banging: waited for, as a player waits) */
  if (ph === 'room:n,b,c,l,f,H') await p.waitForFunction(() => /door/i.test((document.querySelector('#objective .obox') || {}).textContent || ''), null, { timeout: 90000, polling: 300 }).catch(() => say('  (no door order yet)'));
  await sleep(2000); await frames(6);
  const r = await read();
  if (ph === null) fresh = r;
  ok('continue ' + ph, want(r), r);
  await p.screenshot({ path: `${OUT}/${++n}-continue-${String(ph).replace(/[:,]/g, '_')}.png`, timeout: 300000 });
}
/* a same-sitting Continue from her room: the menu, the title, Continue, all tapped */
if (!SKIP.includes('same') && !ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c5'; s.phase = 'hers:s,P';
  await continueFrom(s); await settled(); await sleep(2000); const before = await read();
  await tapEl('menuBtn'); await sleep(800); await tapEl('menuTitle'); await sleep(1500); await tapEl('startBtn'); await landed(); await settled(); await sleep(2000);
  const r = await read();
  ok('same-sitting continue: lands where a reload does', r.phase === 'hers' && has(r, 's', 'P') && /her room/i.test(r.obj), { before, r, saved: await stored() });
  await p.screenshot({ path: `${OUT}/${++n}-samesitting.png`, timeout: 300000 }); }
/* a replay: reset from her room, read against what a fresh start reads */
if (!SKIP.includes('replay') && !ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c5'; s.phase = 'hers:s,t,H,P,1,2';
  await continueFrom(s); await settled(); await sleep(2000);
  await p.evaluate(() => { const E = window.__enc; if (E.kit.eventActive() && E.kit.abortEvent) E.kit.abortEvent(); E.kit.setPhase(null); E.stage.reset(); });
  await frames(10); await sleep(2000);
  const A = await p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), st = i.story, d = E.kitDebug ? E.kitDebug() : {};
    return { phase: st.phase, found: st.found, busy: st.busy, decOpen: st.decOpen, look: st.look, held: st.held, room: st.room, hers: st.hers, queued: i.queued,
             brief: !!(d.event && d.event.briefing) }; });
  /* (read against the fresh start's own read: a replay begins the night again, its card up and the chapter busy under it) */
  const F = fresh || { busy: true, brief: true };
  ok("replay: the play's state back to a fresh start", A.phase === 'room' && (A.found || []).length === 0 && A.busy === F.busy && A.brief === F.brief && !A.decOpen && A.look === 'ROOM'
     && A.held === 0 && A.room && !A.room.banging && A.room.blows === 0 && A.hers && !A.hers.looking && A.hers.said === 0, { A, fresh: F && { busy: F.busy, brief: F.brief } }); }
for (const e of errs.slice(0, 12)) say(e);
const bad = Object.values(res).filter(r => !r.ok).length;
say('failures', bad, 'errors', errs.length);
await b.close(); process.exit(bad || errs.length ? 1 : 0);
