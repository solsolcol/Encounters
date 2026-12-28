/* v32.0 (E5C4, M9) · EPISODE 5 CHAPTER 4'S SAVES, BY THE REAL ENTRY PATH (?ch= reads and writes no save: v18.4; made from
   tools/probes/e5c3save.mjs). On a phone page (390 x 844 at 2, a touch context): a save of the game's own making given each
   phase and receipt in turn, the page reloaded and Continue TAPPED on the title; what each lands on is read (the phase and
   its receipts, the order up, the briefing, the game's stretch and how many of the nine had stopped, the tree fight, the
   question) and photographed. Then THE CODE READ'S F1, by the same path: the way back won from its last stretch, and the
   tree fight won, each at once (the game's probe handle, dbg.rails.win), and what the game then SAVES read from the save
   itself (it must be the next phase, never the fight's held start). Then a SAME-SITTING Continue (the menu, Back to the
   title screen, Continue, all tapped) from the third stretch: it must land where a reload's does. Then a REPLAY
   (stage.reset, what a same-chapter replay runs: v8.1) from the tree fight, read against a fresh start.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] [ONLY="in:;tree:bk1"] [SKIP=f1,same,replay] sh tools/bslot.sh node tools/probes/e5c4save.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4save'; fs.mkdirSync(OUT, { recursive: true });
const SKIP = (process.env.SKIP || '').split(',');
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [], res = {};
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|no line|has no take|e5c4:/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const ok = (k, v, d) => { res[k] = { ok: !!v, d }; say(v ? 'ok  ' : 'FAIL', k, d === undefined ? '' : JSON.stringify(d).slice(0, 460)); };
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3); };
const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const e = document.getElementById(id); const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, id); await p.touchscreen.tap(r.x, r.y); };
const landed = async () => {
  await p.waitForFunction(() => ['play', 'decide'].includes(window.__enc.getState()) || (window.__enc.kit && window.__enc.kit.eventActive && window.__enc.kit.eventActive()), null, { timeout: 1500000, polling: 300 });
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
  await sleep(1500); await frames(6);
};
/* (what the player has before him: the phase and its receipts, the order as he sees it, a briefing, the game) */
const read = () => p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), g = i.story.rails || {}, RB = S.dbg && S.dbg.rails ? S.dbg.rails.RB : null, r = E.rails ? E.rails() : {};
  return { state: E.getState(), phase: i.story.phase, found: (i.story.found || []).join(','), saved: E.kit.getPhase(),
           ev: !!E.kit.eventActive(), obj: (() => { const L = document.getElementById('objective'), B = document.querySelector('#objective .obox');
             if (!L || !B || L.classList.contains('hide') || getComputedStyle(L).display === 'none' || +getComputedStyle(L).opacity < 0.05) return '';
             return (B.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70); })(),
           rails: { on: !!r.on, live: !!r.live, stg: g.stg, broken: g.broken, nerve: g.nerve, failed: g.failed }, boss: RB ? !!RB.on : null, busy: i.story.busy,
           worn: !!(E.kit.equipped && E.kit.equipped('amulet')) }; });
/* the save itself, as the game wrote it */
const stored = () => p.evaluate(() => { try { const s = JSON.parse(localStorage.getItem('mz.encounters.checkpoint') || 'null'); return s ? { ch: s.ch, phase: s.phase } : null; } catch { return null; } });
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
const base = base0 || { ch: 'e5c4' };
const railsLive = () => p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 600000, polling: 300 }).then(() => true, () => false);
const CASES = [
  /* the walk in: the order to put his amulet on (a fresh bag: the chapter gives it him, not worn) */
  ['in:', (r) => r.phase === 'in' && r.state === 'play' && /LP Phiboon/.test(r.obj)],
  /* the fence: its film carried him to the stair's foot; the way back's game begins there: its instructions up */
  ['fence:', (r) => r.phase === 'back' && r.ev],
  ['back:', (r) => r.phase === 'back' && r.ev],
  /* a later stretch: the game at once, no instructions, the stretch and the stopped as the mark has them */
  ['back:st2', (r) => r.phase === 'back' && !r.ev && r.rails.on && r.rails.stg === 2 && r.rails.broken === 0],
  ['back:st3,bk1', (r) => r.phase === 'back' && !r.ev && r.rails.on && r.rails.stg === 3 && r.rails.broken === 1],
  /* the tree: the fight under way, the one who had stopped still stopped */
  ['tree:bk1', (r) => r.phase === 'tree' && r.rails.on && r.boss === true && r.rails.broken === 1],
  /* the question at the tree */
  ['turn:', (r) => r.phase === 'turn' && r.state === 'decide']
];
let n = 0;
const ONLY = process.env.ONLY ? process.env.ONLY.split(';') : null;
/* (CASES=... runs only those Continues and still the rest: a run a restart cut short is taken up where it stopped) */
const CASEONLY = process.env.CASES ? process.env.CASES.split(';') : null;
for (const [ph, want] of CASES) {
  if (ONLY && !ONLY.includes(ph)) continue;
  if (CASEONLY && !CASEONLY.includes(ph)) continue;
  const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c4'; s.phase = ph;
  await continueFrom(s);
  if (/^(back:st|tree)/.test(ph)) await railsLive();
  /* (the walk in's order comes after its first lines, as every order does (v21.21): read once they are said; build 92's
     first run read it 2.5 s in, under the lines, and failed a Continue its own picture showed right) */
  if (ph === 'in:') await p.waitForFunction(() => { const i = window.__enc.stage.info(); return !i.story.busy && i.queued === 0 && !i.speaking; }, null, { timeout: 180000, polling: 250 }).catch(() => say('  (not settled)'));
  await sleep(2500); await frames(6);
  const r = await read();
  ok('continue ' + ph, want(r), r);
  await p.screenshot({ path: `${OUT}/${++n}-continue-${ph.replace(/[:,]/g, '_')}.png`, timeout: 300000 });
}
/* F1: what is saved after each fight is won (it was the fight's held start before the code read's fix) */
if (!SKIP.includes('f1') && !ONLY) {
  { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c4'; s.phase = 'back:st4';
    await continueFrom(s); await railsLive(); await sleep(2000);
    const held = await stored();
    const w = await p.evaluate(() => window.__enc.stage.dbg.rails.win());
    /* (his line, then the turn's film: the tree is booked and saved before the film) */
    await p.waitForFunction(() => window.__enc.getState() === 'cine' || window.__enc.stage.info().story.phase === 'tree', null, { timeout: 300000, polling: 250 }).catch(() => {});
    await sleep(1500);
    const after = await stored();
    ok('F1: the way back won: the save is the tree, not the road', w === 'back' && after && /^tree:/.test(after.phase || ''), { held, w, after });
    await p.screenshot({ path: `${OUT}/${++n}-f1-back-won.png`, timeout: 300000 }); }
  { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c4'; s.phase = 'tree:';
    await continueFrom(s); await railsLive(); await sleep(2000);
    const held = await stored();
    const w = await p.evaluate(() => window.__enc.stage.dbg.rails.win());
    await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 250 }).catch(() => {});
    await sleep(1500);
    const after = await stored(), r = await read();
    ok('F1: the tree fight won: the save is the question, not the fight', w === 'tree' && r.state === 'decide' && after && /^turn:/.test(after.phase || ''), { held, w, after, state: r.state });
    await p.screenshot({ path: `${OUT}/${++n}-f1-tree-won.png`, timeout: 300000 });
    /* and a Continue from what it saved lands at the question */
    await boot(); await tapEl('startBtn'); await landed(); await sleep(2000);
    const r2 = await read();
    ok('F1: a Continue after the fight lands at the question', r2.phase === 'turn' && r2.state === 'decide', r2);
    await p.screenshot({ path: `${OUT}/${++n}-f1-continue-question.png`, timeout: 300000 }); }
}
/* a same-sitting Continue from the third stretch: the menu, the title, Continue, all tapped */
if (!SKIP.includes('same') && !ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c4'; s.phase = 'back:st3';
  await continueFrom(s); await railsLive(); await sleep(2500); const before = await read();
  await tapEl('menuBtn'); await sleep(800); await tapEl('menuTitle'); await sleep(1500); await tapEl('startBtn'); await landed(); await railsLive(); await sleep(2500);
  const r = await read();
  ok('same-sitting continue: lands where a reload does', r.phase === 'back' && r.rails.on && r.rails.stg === 3 && !r.ev, { before, r });
  await p.screenshot({ path: `${OUT}/${++n}-samesitting.png`, timeout: 300000 }); }
/* a replay: reset from the tree fight, read against what a fresh start reads */
if (!SKIP.includes('replay') && !ONLY) { const s = JSON.parse(JSON.stringify(base)); s.ch = 'e5c4'; s.phase = 'tree:bk2';
  await continueFrom(s); await railsLive(); await sleep(2500);
  await p.evaluate(() => { const E = window.__enc; if (E.kit.eventActive() && E.kit.abortEvent) E.kit.abortEvent(); E.kit.setPhase(null); E.stage.reset(); });
  await frames(10); await sleep(2000);
  const A = await p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), D = S.dbg.rails;
    return { story: { found: i.story.found, busy: i.story.busy, decOpen: i.story.decOpen, rails: i.story.rails && { on: i.story.rails.on, ghosts: i.story.rails.ghosts.length, failed: i.story.rails.failed } },
             rb: D.RB.on, rbG: D.RB.g ? D.RB.g.visible : null, railsOn: E.rails().on, chant: !!document.querySelector('.cBtn[data-id="chant54"]:not(.hidden)'),
             edge: E.kit.edgeState ? E.kit.edgeState() : null, score: D.score() }; });
  ok('replay: the play\'s state back to a fresh start', (A.story.found || []).length === 0 && !A.story.busy && !A.story.decOpen && A.story.rails && !A.story.rails.on && A.story.rails.ghosts === 0
     && A.rb === false && A.rbG !== true && !A.railsOn && !A.chant, A); }
fs.writeFileSync(OUT + '/save.json', JSON.stringify({ res, errs }, null, 1));
for (const e of errs.slice(0, 12)) say(e);
const bad = Object.values(res).filter(r => !r.ok).length;
say('failures', bad, 'errors', errs.length);
await b.close(); process.exit(bad || errs.length ? 1 : 0);
