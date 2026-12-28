/* hudtest — THE HUD'S NET AS ONE HARNESS (docs/HUD-LAYOUT-PLAN.md section 9 H; v30.0, build 39; Chad's R85 to R87 and R97).
   The full net is tools/hud's sweeps against a baseline of the build before (CLAUDE.md, Testing): hours of cases, run
   for a change to the HUD. This is its short form, for every release: eight of its checks, each a run of its own tool
   on the build in dist/ (or ENC_DIST), and a non-zero exit if any of them fails.

     1 · THE CHECK'S OWN STRENGTH: every planted fault is caught (tools/hud/hudplant.mjs). A check that has gone blind
         passes everything; this is what would say so.
     2 · THE REWRITE: every length the build rewrote computes the same as the one written (tools/hud/samedecl.mjs).
     3 · EVERY HUD STATE ON FOUR PAGES (his own, an upright phone, a phone turned sideways, a desktop window): nothing
         off the page, gone, cut, covered, met or under a finger's size (tools/hud/hudsweep.mjs, read here). Since 24 Dec
         2026 a film too (its subtitle, its Skip button, its titles) and the longest instructions there are (the night's map).
     4 · NOTHING THE LOGIC PLACED MOVES AFTER IT IS FIRST DRAWN (tools/hud/hudmotion.mjs, two pages).
     5 · A PHONE IS A PHONE WHATEVER IT SAYS ABOUT HOVERING (tools/hud/phonetest.mjs; build 40, R102): the answers a
         Samsung touchscreen gives (a finger that "can hover") and a mobile browser wrong about its pointer are drawn
         exactly as an honest phone is; a phone with a real mouse and a desktop are left alone. Every other check here
         runs on Playwright's touch emulation, which answers as an honest phone does: this is the one that does not.
     6 · THE COMPACT ROWS' THREE BARS ON ONE LINE (tools/hud/barscheck.mjs; build 41): with a worn amulet's number
         after sanity's, the bars still start and end together: a fault of alignment, which no check of what lies
         over what can see.
     7 · THE WINDOWS' CHECK'S OWN STRENGTH (tools/hud/winplant.mjs; 24 Dec 2026): every fault planted in the pause menu and in
         the decision's sheet is caught. Its first run caught 24 of 34, and one of its three kinds of miss was the check
         gone blind (a button past a window's side counted as one that scrolling reaches).
     8 · THE PAGE A PHONE REALLY SHOWS (24 Dec 2026, tools/hud/pagebars.mjs): a phone's browser keeps its bars, and what the
         stylesheet writes in `vh` is a share of the page without them. The pause menu, the bag, an item's bigger view, an
         item unlocked and the decision stand whole on three such pages (tools/hud/winsweep.mjs BARS=), and a quick
         moment's ring stands on its thing (tools/hud/markcheck.mjs). Every other check here runs on a page with no bars.

   KNOWN: a finding that is understood and left is named here with its reason, never passed over by a kind or a state. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'hudtest-'));
const env = { ...process.env };
const run = (label, args, extra) => {
  const t0 = Date.now();
  const r = spawnSync(process.execPath, args, { cwd: DIR, env: { ...env, ...(extra || {}) }, encoding: 'utf8', maxBuffer: 64 << 20 });
  const out = (r.stdout || '') + (r.stderr || '');
  return { label, code: r.status, out, last: out.trim().split('\n').pop() || '', secs: Math.round((Date.now() - t0) / 1000) };
};
/* (a pair that is understood and left: [kind, a thing's name, the other's or null, why]) */
const KNOWN = [
  ['meet', '#caption', '#cineSkip', "a film's subtitle on a page 340 px tall: its box's foot, 6 px of its own padding, over the Skip button's top; clear of its words (docs/HUD-CODEREVIEW.md section 3c, L25)"],
  ['meet', '#filmPhone', '#cineSkip', "the drawn phone of a film on a phone turned sideways: the Skip button over its send arrow, as it has been since the phone was made; the messages clear of it (L21)"],
  ['meet', '#filmPhone', '#mute', "the same phone: the sound button over its corner (L21)"],
  ['small', '#tagParty button.tpTile', null, "the top party tile answers 37.4 px on a 568 x 320 page and 38.6 on 780 x 304 (a finger wants 40): the list rests 11.6 px under the menu button, whose own reach takes the 1.65 px the two share; two mends were tried and taken out in build 41 (the placing logic keeping reaches apart: no room on that page; the list drawn over the buttons: the buttons then answered 33 to 37). Open, docs/HUD-LAYOUT-PLAN.md section 6.1 row 41"],
];
const known = (f) => KNOWN.some(([k, a, b]) => f.kind === k && [f.a, f.b || ''].some(n => n.includes(a)) && (!b || [f.a, f.b || ''].some(n => n.includes(b))));
const checks = {};
/* HUD_ONLY=planted,bars runs some of its eight checks alone (24 Dec 2026: on GitHub's machines each has one of its own, tools/farm/farm.py: one after another they took more than three quarters of an hour there). Unset: all of them, as ever */
const PARTS = ['planted', 'rewrite', 'states', 'motion', 'phone', 'bars', 'windows', 'realpage'], ONLY = (process.env.HUD_ONLY || '').split(',').filter(Boolean), part = (k) => !ONLY.length || ONLY.includes(k);
{ const no = ONLY.filter(k => !PARTS.includes(k)); if (no.length) { console.log(`HUD_ONLY: no such check: ${no.join(', ')} (${PARTS.join(', ')})`); process.exit(2); } }

if (part('planted')) { const r = run('planted', ['tools/hud/hudplant.mjs']);
  checks.plantedFaultsAllCaught = r.code === 0;
  console.log(`planted faults (${r.secs} s): ${r.last}`); }

if (part('rewrite')) { const r = run('samedecl', ['tools/hud/samedecl.mjs']);
  checks.rewrittenLengthsSame = r.code === 0;
  console.log(`the rewrite (${r.secs} s): ${r.last}`); }

if (part('states')) { const bad = [];
  for (const [ctx, sizes] of [['phone', '384x650,390x844,740x340'], ['desk', '1280x720']]) {
    const o = path.join(OUT, 'sweep-' + ctx);
    const r = run('sweep ' + ctx, ['tools/hud/hudsweep.mjs'], { OUT: o, CTX: ctx, STATES: 'hud,film,filmPhone,filmTitle,filmSaid,filmSaidPhone,filmSaidTitle,ev_nightMap_brief', SIZES: sizes });
    const file = path.join(o, ctx + '.jsonl');
    let n = 0;
    if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) {
      if (!l.trim()) continue;
      let c; try { c = JSON.parse(l); } catch { continue; }
      n++;
      if (c.dnf) { bad.push(`${ctx} ${c.state} ${c.w}x${c.h}: did not finish`); continue; }
      for (const f of (c.faults || [])) { if (f.kind === 'under' || f.kind === 'world' || f.kind === 'meant' || known(f)) continue; bad.push(`${ctx} ${c.state} ${c.w}x${c.h}: ${f.kind} ${f.a}${f.b ? ' | ' + f.b : ''} (${f.px} px)`); }
    }
    console.log(`every HUD state, ${ctx} (${r.secs} s): ${n} case(s) read; ${r.last}`);
    if (!n) bad.push(`${ctx}: nothing was read (${r.last})`);
  }
  checks.everyStateClean = bad.length === 0;
  if (bad.length) console.log('  ' + bad.slice(0, 20).join('\n  ') + (bad.length > 20 ? `\n  ... and ${bad.length - 20} more` : '')); }

if (part('motion')) { const o = path.join(OUT, 'motion');
  const r = run('motion', ['tools/hud/hudmotion.mjs'], { OUT: o, CTX: 'phone', ONLY: 'st', SIZES: '390x844,740x340' });
  checks.nothingMovesAfterItIsDrawn = r.code === 0;
  console.log(`nothing moves after it is drawn (${r.secs} s): ${r.last}`);
  if (r.code !== 0) console.log('  ' + r.out.split('\n').filter(l => /HOPS [1-9]|DID NOT FINISH/.test(l)).slice(0, 12).join('\n  ')); }      // (which state, which page, what moved and by how much: until 25 Dec 2026 a red one said only how many)

if (part('phone')) { const r = run('phone', ['tools/hud/phonetest.mjs'], { OUT: '', SIZES: '384x832' });
  checks.aPhoneIsAPhoneWhateverItSays = r.code === 0;
  console.log(`a phone is a phone whatever it says (${r.secs} s): ${r.last}`);
  if (r.code !== 0) console.log('  ' + r.out.split('\n').filter(l => /FAIL/.test(l)).slice(0, 12).join('\n  ')); }

if (part('bars')) { const r = run('bars', ['tools/hud/barscheck.mjs'], { OUT: '' });
  checks.theBarsOnOneLine = r.code === 0;
  console.log(`the compact bars on one line (${r.secs} s): ${r.last}`);
  if (r.code !== 0) console.log('  ' + r.out.split('\n').filter(l => /FAIL/.test(l)).slice(0, 12).join('\n  ')); }

if (part('windows')) { const r = run('windows planted', ['tools/hud/winplant.mjs']);
  checks.windowsPlantedFaultsAllCaught = r.code === 0;
  console.log(`planted faults in the windows (${r.secs} s): ${r.last}`);
  if (r.code !== 0) console.log('  ' + r.out.split('\n').filter(l => /MISSED:/.test(l)).slice(0, 12).join('\n  ')); }

if (part('realpage')) { const bad = []; let n = 0;
  for (const [bars, size] of [['104', '384x650'], ['81', '390x664'], ['56', '740x304']]) {
    const o = path.join(OUT, 'bars-' + bars);
    const r = run('bars ' + bars, ['tools/hud/winsweep.mjs'], { OUT: o, CTX: 'phone', BARS: bars, SIZES: size, ONLY: 'menu,inv,invZoom,unlock,decide', VARS: '2' });
    const file = path.join(o, 'phone.jsonl');
    let k = 0;
    if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) {
      if (!l.trim()) continue;
      let c; try { c = JSON.parse(l); } catch { continue; }
      k++; n++;
      if (c.dnf || c.missing || c.hidden) { bad.push(`${c.win} ${c.v} on ${size} with bars ${bars}: ${c.dnf || 'not there'}`); continue; }
      for (const f of (c.faults || [])) if (f.kind === 'off' || f.kind === 'cut' || f.kind === 'under') bad.push(`${c.win} ${c.v} on ${size} with bars ${bars}: ${f.kind} ${f.what} (${f.by} px)`);
    }
    if (!k) bad.push(`${size} with bars ${bars}: nothing was read (${r.last})`);
  }
  checks.windowsWholeOnARealPhonesPage = bad.length === 0;
  console.log(`windows on the page a phone really shows: ${n} read, ${bad.length} wrong`);
  if (bad.length) console.log('  ' + bad.slice(0, 16).join('\n  '));
  const m = run('marks', ['tools/hud/markcheck.mjs']);
  checks.marksOnTheirThings = m.code === 0;
  console.log(`a mark on its thing (${m.secs} s): ${m.last}`);
  if (m.code !== 0) console.log('  ' + m.out.split('\n').filter(l => /FAIL/.test(l)).slice(0, 12).join('\n  ')); }

try { fs.rmSync(OUT, { recursive: true, force: true }); } catch { /* (a scratch folder under the system's temp) */ }
console.log(JSON.stringify(checks));
process.exit(Object.values(checks).every(Boolean) ? 0 : 1);
