/* sealcheck — THE CHOICE OF ONE, CONFIRMED: every card of it picked and confirmed on every page size, and the window
   read WHILE ITS SEAL PLAYS (docs/HUD-LAYOUT-PLAN.md section 8c; v30.0, 8 Dec 2026, build 33). The windows' sweep opens
   a window and reads it as it stands; it never pressed Confirm, and the first real Confirm on the live build 32 showed
   the mark that says "more below" lit across the foot of the card being sealed. A window on its way out is a state of
   its own: this reads it there (tools/hud/wincheck.js: off the page, cut, covered, met, and a mark with nothing under
   it), a third of a second into the seal, and then waits for the choice to be answered with the card that was picked.

     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [SIZES=384x650,...] [SHOTS=1] [DPR=2]
       sh tools/bslot.sh node tools/hud/sealcheck.mjs

   One line a case, written as it comes; a case already on disk is not run again; every case has a hard limit. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LAUNCH } from '../../testlib.mjs';
import { openPlay, run as runIn, until as untilIn, steady as steadyIn } from './states.mjs';

const OUT = process.env.OUT || '/tmp/sealcheck'; fs.mkdirSync(OUT, { recursive: true });
const CTX = process.env.CTX || 'phone', touch = CTX !== 'desk', SHOTS = process.env.SHOTS === '1', DPR = +(process.env.DPR || 1);
if (SHOTS) fs.mkdirSync(`${OUT}/seal-${CTX}`, { recursive: true });
const CHECK = fileURLToPath(new URL('./wincheck.js', import.meta.url)), CASE_MS = 60000;
const SIZES = (process.env.SIZES ? process.env.SIZES.split(',').map(s => s.split('x').map(Number))
  : touch ? [[320, 553], [360, 650], [384, 650], [375, 553], [384, 704], [360, 780], [390, 844], [412, 785], [430, 932], [568, 320], [740, 340], [852, 393]]
    : [[640, 480], [800, 600], [1280, 720], [1920, 1080]]);
const src = (f) => fs.readFileSync(fileURLToPath(new URL('../../src/chapters/' + f, import.meta.url)), 'utf8');
const YANTS = (0, eval)('(' + src('e3/e3c1.js').match(/const YANTS = (\[[^\]]*\]);/)[1] + ')');
const WINS = {
  yant: { ids: YANTS, open: `const W = window.__CHAPTERS__.e3c1.words; window.__got = 'pending'; K.choose(${JSON.stringify(YANTS)}, { label: W.yantLabel, title: W.yantTitle, confirm: W.yantConfirm, hint: W.yantHint }).then(id => { window.__got = id; });` },
  piece: { ids: ['nangkwak', 'takrut', 'phayant'], open: `const W = window.__CHAPTERS__.e4c1.words; window.__got = 'pending'; K.choose(['nangkwak', 'takrut', 'phayant'], { label: W.chooseLabel, title: W.chooseTitle }).then(id => { window.__got = id; });` },
};
const file = `${OUT}/${CTX}.jsonl`, done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { try { const r = JSON.parse(l); done.add(r.win + '|' + r.v + '|' + r.w + 'x' + r.h); } catch (e) { /* (a line cut short by a stop: run again) */ } }
const b = await chromium.launch(LAUNCH), errs = [];
let p = await openPlay(b, touch, errs, DPR); await p.addScriptTag({ path: CHECK }); await steadyIn(p);
let n = 0, bad = 0;
for (const [name, Wn] of Object.entries(WINS)) for (const [w, h] of SIZES) for (let i = 0; i < Wn.ids.length; i++) {
  const key = name + '|seal.' + i + '|' + w + 'x' + h; if (done.has(key)) continue;
  const one = (async () => {
    await p.setViewportSize({ width: w, height: h });
    await steadyIn(p);
    await runIn(p, Wn.open); await untilIn(p, `E.chooseState().ids`);
    await p.waitForTimeout(800);                                   // (a press in the window's first 0.6 s is not a press: the engine's own guard)
    const form = await p.evaluate(() => document.querySelector('#choose .choBox').classList.contains('winCompact') ? 'short' : 'full');
    await runIn(p, `E.chooseSel(${i}); E.chooseClose('key');`);
    await untilIn(p, `E.chooseState().sealing === true`);
    await p.waitForTimeout(330);
    const r = await p.evaluate(([touch]) => window.__winCheck('#choose', { touch, extra: '.soundBtn' }), [touch]);
    const marks = await p.evaluate(() => Array.from(document.querySelectorAll('#choose .winCue.on')).length);
    if (SHOTS) await p.screenshot({ path: `${OUT}/seal-${CTX}/${name}_${i}_${w}x${h}.png` });
    await p.waitForFunction(() => window.__got !== 'pending' && window.__enc.getState() === 'play', null, { timeout: 30000, polling: 100 });
    const got = await p.evaluate(() => window.__got);
    await p.waitForFunction(() => document.getElementById('choose').classList.contains('hide'), null, { timeout: 10000, polling: 100 });
    return Object.assign({ win: name, v: 'seal.' + i, w, h, form, marks, answered: got === Wn.ids[i] }, r);
  })();
  let row;
  try { row = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('limit')), CASE_MS))]); }
  catch (e) { row = { win: name, v: 'seal.' + i, w, h, dnf: String(e && e.message || e).slice(0, 200) }; }
  /* (while it seals, the cards it did not pick fall back and its button and hint fade: what counts here is what a seal
     must never do: a mark lit, something off the page or cut that was not before, the wrong card answered) */
  const hard = (row.faults || []).filter(f => f.kind === 'falsecue' || f.kind === 'off');
  if (row.dnf || row.marks || !row.answered || hard.length) { bad++; console.log(`${name} seal.${i} ${w}x${h}: ${row.dnf || ''}${row.marks ? ' MARK LIT (' + row.marks + ')' : ''}${row.answered === false ? ' WRONG ANSWER' : ''} ${hard.map(f => f.kind + ': ' + f.what).join('; ')}`); }
  fs.appendFileSync(file, JSON.stringify(row) + '\n'); n++;
  if (row.dnf) { await p.context().close().catch(() => {}); p = await openPlay(b, touch, errs, DPR); await p.addScriptTag({ path: CHECK }); await steadyIn(p); }
}
console.log(`${CTX}: ${n} seal(s) read, ${bad} with a mark lit, the wrong answer, something off the page, or not finished; page errors: ${errs.length ? errs.slice(0, 3).join(' | ') : 'none'}`);
await b.close();
process.exit(bad || errs.length ? 1 : 0);
