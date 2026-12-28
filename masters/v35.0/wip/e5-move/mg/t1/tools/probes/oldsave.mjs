/* v29.1 (R120 to R122: "are you sure there is nothing else to check or debug? ... Especially those old chapter changes";
   "You dont do code checks?"): THE OLDER CHAPTERS' SAVES, CONTINUE AND REPLAY, BY THE REAL ENTRY PATH (?ch= reads and writes
   no save: v18.4). A first game makes a save of the game's own making; then for each phase PHASES names, that save is given
   the chapter and the phase, laid before the next load, the page reloaded and Continue pressed on the title (a tap on a
   phone, a click on a desktop); what it lands on is read: the state, the phase and its marks, the beds playing, and the
   chapter's own changed things (episode 4 chapter 2: Pong shown, where, seated or not, and Lersi Chin; episode 4 chapter 1:
   the tray's pieces and the bag; episode 3 chapter 5: its care state), every page error; photographed. Then a REPLAY from
   the last phase (stage.reset, as a same-chapter replay runs: v8.1) read against the FIRST case's landing, key by key.
     ENC_DIST=<snap> CHROMIUM_PATH=... CH=e4c2 PHASES='shop;night;visit;clearing:k,b,tA,x;clearing:k,b,tA,x,c;decide'
       [VIEW=phone|desktop] [OUT=dir] [SWAPJS=key=file] sh tools/bslot.sh node tools/probes/oldsave.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const CH = process.env.CH || 'e4c2', DESK = process.env.VIEW === 'desktop';
const PHASES = (process.env.PHASES || 'shop;night;visit;clearing:k,b,tA,x;clearing:k,b,tA,x,c;decide').split(';').filter(Boolean);
const OUT = (process.env.OUT || '/tmp/oldsave') + '-' + CH + (DESK ? '-desktop' : '-phone'); fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 }
                                    : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|has no take|failed to load/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3); };
const press = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const e = document.getElementById(id); const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, id);
  if (DESK) await p.mouse.click(r.x, r.y); else await p.touchscreen.tap(r.x, r.y); };
const landed = async () => {
  await p.waitForFunction(() => ['play', 'decide', 'cine'].includes(window.__enc.getState()), null, { timeout: 1500000, polling: 300 });
  await sleep(6000); await frames(6);
};
/* the chapter's own changed things, read in the page */
const read = () => p.evaluate((CH) => {
  const E = window.__enc, S = E.stage; let i = {}; try { i = S.info() || {}; } catch { /* */ }
  const out = { state: E.getState(), saved: E.kit && E.kit.getPhase ? E.kit.getPhase() : null, phase: i.phase || null, mark: i.mark || null,
                obj: ((document.querySelector('#objective .obox') || document.getElementById('objTxt') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70) };
  try { const B = (window.__CHAPTERS__[CH].ambience || {}).beds || []; const beds = {}; for (const r of B) if (r[1] > 0.01) beds[r[0]] = +r[1].toFixed(2); out.beds = beds; } catch { /* */ }
  /* (episode 3 chapter 5: the step its offerings are at, and their receipts) */
  if (i.care) out.care = i.care;
  const person = (P) => { if (!P) return null; let v = true; for (let q = P.group; q; q = q.parent) if (!q.visible) v = false;
    return { shown: v, ready: !!P.ready, at: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)), sitW: +(+(P.sitW || 0)).toFixed(2) }; };
  if (S.cast) { out.pong = person(S.cast.pong); out.lersi = person(S.cast.lersi); }
  /* the tray (episode 4 chapter 1): its pieces shown or not, and the bag's items */
  let tray = null; E.scene.traverse(o => { if (!tray && o.userData && o.userData.pieces && o.userData.env) tray = o; });
  if (tray) { out.tray = {}; for (const [k, g] of Object.entries(tray.userData.pieces)) { let v = true; for (let q = g; q; q = q.parent) if (!q.visible) v = false; out.tray[k] = v; } }
  try { const bag = E.kit && E.kit.bag ? E.kit.bag() : null; if (bag) out.bag = JSON.stringify(bag).slice(0, 160); } catch { /* */ }
  return out; }, CH);
let saveN = 0;
async function continueFrom(save) {
  const tok = 'probeSave' + (++saveN);
  await p.addInitScript(([tok, s]) => { try { if (!sessionStorage.getItem(tok)) { sessionStorage.setItem(tok, '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, [tok, JSON.stringify(save)]);
  await boot(); await press('startBtn'); await landed();
}
/* a first game, so the title has a save of the game's own making to change */
await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
await press('startBtn'); await toPlay(p, 1500000); await frames(6);
await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
const base = await p.evaluate(() => window.__enc.loadCheckpoint());
say('base save keys', Object.keys(base || {}).join(','));
const rows = [];
let n = 0;
/* a run in progress carries where he stood (`at`); one without it is a chapter-boundary save, which the engine opens at the
   chapter's start with its film and no phase (main.js resumeRun): so each case stands him on the chapter's own spawn, read
   from the chapter's source (an unloaded chapter is not in the page's registry yet) */
const chFile = (function find(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = d + '/' + e.name;
  if (e.isDirectory()) { const r = find(f); if (r) return r; } else if (e.name === CH + '.js') return f; } return null; })(new URL('../../src/chapters', import.meta.url).pathname);
const spM = fs.readFileSync(chFile, 'utf8').match(/spawn:\s*\{\s*x:\s*([^,]+),\s*y:\s*([^,]+),\s*z:\s*([^,]+),\s*rot:\s*([^}]+?)\s*\}/);
const num = (e) => Function('"use strict"; return (' + e + ')')();
const SPAWN = { x: num(spM[1]), y: num(spM[2]), z: num(spM[3]), ry: num(spM[4]) };
say('spawn of', CH, JSON.stringify(SPAWN));
for (const ph of PHASES) {
  const s = JSON.parse(JSON.stringify(base)); s.ch = CH; s.phase = ph; s.at = { ...SPAWN }; s.done = false;
  const e0 = errs.length;
  await continueFrom(s); const r = await read();
  rows.push([ph, r]);
  say(errs.length > e0 ? 'ERR ' : 'read', 'continue', JSON.stringify(ph), JSON.stringify(r).slice(0, 600));
  await p.screenshot({ path: `${OUT}/${++n}-continue-${ph.replace(/[:,]/g, '_') || 'start'}.png`, timeout: 300000 });
}
/* a replay from the last phase: what a same-chapter replay runs (the save's phase let go, the stage reset), read against the
   first case's landing */
{ await p.evaluate(() => { const E = window.__enc; if (E.kit.setPhase) E.kit.setPhase(null); E.stage.reset(); });
  await sleep(4000); await frames(10);
  const r = await read(), first = rows[0] && rows[0][1];
  say('read', 'replay from', JSON.stringify(PHASES[PHASES.length - 1]), JSON.stringify(r).slice(0, 600));
  if (first) for (const k of ['pong', 'lersi', 'tray', 'beds']) if (JSON.stringify(first[k]) !== JSON.stringify(r[k])) say('DIFF replay vs the first Continue:', k, JSON.stringify(first[k]), '->', JSON.stringify(r[k]));
  await p.screenshot({ path: `${OUT}/${++n}-replay.png`, timeout: 300000 }); }
fs.writeFileSync(`${OUT}/rows.json`, JSON.stringify(rows));
console.log('errors', errs.length ? errs.slice(0, 8).join('\n') : 'none');
await b.close();
