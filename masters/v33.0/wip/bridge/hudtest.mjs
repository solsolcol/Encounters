/* hudtest — THE HUD'S NET AS ONE HARNESS (docs/HUD-LAYOUT-PLAN.md section 9 H; v30.0, build 39; Chad's R85 to R87 and R97).
   The full net is tools/hud's sweeps against a baseline of the build before (CLAUDE.md, Testing): hours of cases, run
   for a change to the HUD. This is its short form, for every release: six of its checks, each a run of its own tool
   on the build in dist/ (or ENC_DIST), and a non-zero exit if any of them fails.

     1 · THE CHECK'S OWN STRENGTH: every planted fault is caught (tools/hud/hudplant.mjs). A check that has gone blind
         passes everything; this is what would say so.
     2 · THE REWRITE: every length the build rewrote computes the same as the one written (tools/hud/samedecl.mjs).
     3 · EVERY HUD STATE ON FOUR PAGES (his own, an upright phone, a phone turned sideways, a desktop window): nothing
         off the page, gone, cut, covered, met or under a finger's size (tools/hud/hudsweep.mjs, read here).
     4 · NOTHING THE LOGIC PLACED MOVES AFTER IT IS FIRST DRAWN (tools/hud/hudmotion.mjs, two pages).
     5 · A PHONE IS A PHONE WHATEVER IT SAYS ABOUT HOVERING (tools/hud/phonetest.mjs; build 40, R102): the answers a
         Samsung touchscreen gives (a finger that "can hover") and a mobile browser wrong about its pointer are drawn
         exactly as an honest phone is; a phone with a real mouse and a desktop are left alone. Every other check here
         runs on Playwright's touch emulation, which answers as an honest phone does: this is the one that does not.
     6 · THE COMPACT ROWS' THREE BARS ON ONE LINE (tools/hud/barscheck.mjs; build 41): with a worn amulet's number
         after sanity's, the bars still start and end together: a fault of alignment, which no check of what lies
         over what can see.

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
  ['small', '#tagParty button.tpTile', null, "the top party tile answers 37.4 px on a 568 x 320 page and 38.6 on 780 x 304 (a finger wants 40): the list rests 11.6 px under the menu button, whose own reach takes the 1.65 px the two share; two mends were tried and taken out in build 41 (the placing logic keeping reaches apart: no room on that page; the list drawn over the buttons: the buttons then answered 33 to 37). Open, docs/HUD-LAYOUT-PLAN.md section 6.1 row 41"],
];
const known = (f) => KNOWN.some(([k, a, b]) => f.kind === k && [f.a, f.b || ''].some(n => n.includes(a)) && (!b || [f.a, f.b || ''].some(n => n.includes(b))));
const checks = {};

{ const r = run('planted', ['tools/hud/hudplant.mjs']);
  checks.plantedFaultsAllCaught = r.code === 0;
  console.log(`planted faults (${r.secs} s): ${r.last}`); }

{ const r = run('samedecl', ['tools/hud/samedecl.mjs']);
  checks.rewrittenLengthsSame = r.code === 0;
  console.log(`the rewrite (${r.secs} s): ${r.last}`); }

{ const bad = [];
  for (const [ctx, sizes] of [['phone', '384x650,390x844,740x340'], ['desk', '1280x720']]) {
    const o = path.join(OUT, 'sweep-' + ctx);
    const r = run('sweep ' + ctx, ['tools/hud/hudsweep.mjs'], { OUT: o, CTX: ctx, STATES: 'hud', SIZES: sizes });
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

{ const o = path.join(OUT, 'motion');
  const r = run('motion', ['tools/hud/hudmotion.mjs'], { OUT: o, CTX: 'phone', ONLY: 'st', SIZES: '390x844,740x340' });
  checks.nothingMovesAfterItIsDrawn = r.code === 0;
  console.log(`nothing moves after it is drawn (${r.secs} s): ${r.last}`); }

{ const r = run('phone', ['tools/hud/phonetest.mjs'], { OUT: '', SIZES: '384x832' });
  checks.aPhoneIsAPhoneWhateverItSays = r.code === 0;
  console.log(`a phone is a phone whatever it says (${r.secs} s): ${r.last}`);
  if (r.code !== 0) console.log('  ' + r.out.split('\n').filter(l => /FAIL/.test(l)).slice(0, 12).join('\n  ')); }

{ const r = run('bars', ['tools/hud/barscheck.mjs'], { OUT: '' });
  checks.theBarsOnOneLine = r.code === 0;
  console.log(`the compact bars on one line (${r.secs} s): ${r.last}`);
  if (r.code !== 0) console.log('  ' + r.out.split('\n').filter(l => /FAIL/.test(l)).slice(0, 12).join('\n  ')); }

try { fs.rmSync(OUT, { recursive: true, force: true }); } catch { /* (a scratch folder under the system's temp) */ }
console.log(JSON.stringify(checks));
process.exit(Object.values(checks).every(Boolean) ? 0 : 1);
