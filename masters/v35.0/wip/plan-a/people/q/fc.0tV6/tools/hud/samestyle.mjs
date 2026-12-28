/* samestyle.mjs — every game state on a set of page sizes, each laid under the stylesheet as rewritten and as written
   (tools/hud/samestyle.js), in the lab's browser (docs/HUD-LAYOUT-PLAN.md §7; v30.0, 7 Dec 2026).

     ENC_DIST=<build> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [STATES=..] [SIZES=..] sh tools/bslot.sh node tools/hud/samestyle.mjs

   TWO CLAIMS, each failing the run:
   (1) AT FULL SIZE NOTHING CHANGES: on a page where the HUD's scale is 1, no element differs in any property.
   (2) ON A SQUEEZED PAGE ONLY THE HUD CHANGES: where the scale is under 1, every element that differs is inside one of
       the scaled roots (tools/hud/unitize.py HUD_ROOTS); a window, a card, a menu is exactly as written.
   One line a case to <OUT>/samestyle-<ctx>.jsonl as it comes; a case on disk is not run again; a case has a hard limit.

   BUILD AGAINST BUILD (VS=<another build's folder>; 24 Dec 2026). The same page, at the same instant, under THIS build's
   stylesheet and under the other's: every element of the page, its generated pieces and its box, every property. What
   differs is listed at the end, each change once with how many cases and which element: a colour, a shadow, a letter's
   weight, a layer's order, a rule lost to a brace. It does the pixel baseline's job (docs/HUD-LAYOUT-PLAN.md section 9 E, closed the
   same day) without its noise: nothing is drawn and nothing moves between the two readings. It does not see what the code
   draws or a change of the markup: those are the boxes' (hudreport.py --vs). Exit 1 where anything differs: read the list
   against what was meant. */
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAUNCH, DIR } from '../../testlib.mjs';
import { STATES, HOME, openPlay, steady, enter, leave } from './states.mjs';
const OUT = process.env.OUT || '/tmp/samestyle'; fs.mkdirSync(OUT, { recursive: true });
const CTX = process.env.CTX || 'phone', touch = CTX !== 'desk';
const CASE_MS = +(process.env.CASE_MS || 60000);
const ROOTS = JSON.parse(execFileSync('python3', ['-I', '-c', 'import sys,json; sys.path.insert(0, sys.argv[1]); import unitize; print(json.dumps(unitize.HUD_ROOTS))', path.join(DIR, 'tools/hud')]).toString());
/* sizes: where the scale is 1 (claim 1) and where it is under 1 (claim 2), in each of the stylesheet's three layouts */
const SIZES = (process.env.SIZES ? process.env.SIZES.split(',').map(s => s.split('x').map(Number))
  : touch ? [[390, 844], [430, 932], [360, 780], [600, 900], [852, 393], [384, 650], [375, 553], [320, 568], [640, 340]]
          : [[1280, 800], [1920, 1080], [700, 560], [1024, 500], [660, 520], [600, 420]]);
const WANT = (process.env.STATES || Object.keys(STATES).join(',')).split(',').filter(k => STATES[k]);
const file = `${OUT}/samestyle-${CTX}.jsonl`, done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { if (!l.trim()) continue; try { const r = JSON.parse(l); done.add(r.state + '|' + r.w + 'x' + r.h); } catch { } }
const todo = []; for (const st of WANT) for (const [w, h] of SIZES) if (!done.has(st + '|' + w + 'x' + h)) todo.push([st, w, h]);
console.log(`${CTX}: ${todo.length} case(s) to run, ${done.size} already on disk`);
if (!todo.length) process.exit(0);
const b = await chromium.launch(LAUNCH), errs = [];
const p = await openPlay(b, touch, errs);
await p.addScriptTag({ path: fileURLToPath(new URL('./samestyle.js', import.meta.url)) });
await p.addScriptTag({ path: fileURLToPath(new URL('./hudcheck.js', import.meta.url)) });
/* the stylesheet as written: the rewrite taken back out of the page's own text (unitize.undo_shell's two patterns) */
const plain = await p.evaluate(() => {
  let t = document.querySelector('style').textContent;
  const head = t.indexOf('/* (tools/hud/unitize.py:');
  if (head < 0) return null;
  const end = t.indexOf('}\n', t.indexOf('--hudK', head)) + 2;      // the comment, the :root rule, the roots' rule
  t = t.slice(0, t.lastIndexOf('\n', head)) + t.slice(end);
  t = t.replace(/calc\((-?(?:\d+\.\d+|\d+|\.\d+)) \* var\(--u\)\)/g, '$1px').replace(/calc\((-?(?:\d+\.\d+|\d+|\.\d+))rem \* var\(--uk\)\)/g, '$1rem');
  return t;
});
if (plain === null) { console.log('this build is not rewritten (no unitize header in its stylesheet): nothing to compare'); process.exit(2); }
if (/var\(--u\)|var\(--uk\)/.test(plain)) { console.log('the rewrite could not be taken back out of the page: stop'); process.exit(2); }
const VS = process.env.VS || '', other = VS ? (/<style>([\s\S]*?)<\/style>/.exec(fs.readFileSync(path.join(VS, 'index.html'), 'utf8')) || [])[1] : null;
if (VS && !other) { console.log('no stylesheet found in ' + VS); process.exit(2); }
const changes = new Map();            // (build against build: 'element | property: the other build -> this one' -> the cases it was found in)
const [w0, h0] = touch ? HOME.phone : HOME.desk;
let n = 0, bad = 0, cur = null; const T0 = Date.now();
for (const [st, w, h] of todo) {
  const t1 = Date.now(); let rec;
  const one = (async () => {
    if (cur !== st) { if (cur) await leave(p, cur); await p.setViewportSize({ width: w0, height: h0 }); await enter(p, st); cur = st; }
    else if (STATES[st].redo) await enter(p, st);
    await steady(p);
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    return p.evaluate(([plain, roots]) => { const held = window.__hudFreeze(0); const r = window.__sameStyle(plain, roots); window.__hudThaw(held); r.k = window.__enc.hudScale().k; return r; }, [other || plain, ROOTS]);
  })();
  try {
    const r = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in ' + CASE_MS + ' ms')), CASE_MS))]);
    const outside = r.differ.filter(d => !d.inRoot);
    const fail = VS || r.k === 1 ? r.differ.length > 0 : outside.length > 0;
    if (VS) for (const d of r.differ) for (const q of d.what) { const k = d.path.split('>').slice(-2).join(' > ') + ' | ' + q[0] + ': ' + String(q[1]).slice(0, 60) + ' -> ' + String(q[2]).slice(0, 60); changes.set(k, (changes.get(k) || 0) + 1); }
    rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, k: r.k, elements: r.n, props: r.props, differ: r.differ.length, outside: outside.length, fail,
            quirk: (r.quirk || []).length, quirkShow: (r.quirk || []).slice(0, 2),
            show: (r.k === 1 ? r.differ : outside).slice(0, 6) };
    if (fail) bad++;
  } catch (e) {
    /* (the browser gone is not a case's failure: stop, write nothing for it, go on from here when started again) */
    if (!b.isConnected() || p.isClosed()) { console.log(`${CTX}: the browser is gone after ${n} case(s): stopped. Start it again to go on from here.`); process.exit(3); }
    rec = { ctx: CTX, state: st, w, h, ms: Date.now() - t1, dnf: String(e.message).slice(0, 200), fail: true }; bad++; cur = null;
  }
  fs.appendFileSync(file, JSON.stringify(rec) + '\n'); n++;
  if (n % 20 === 0) console.log(`${n}/${todo.length} cases, ${bad} failing, ${((Date.now() - T0) / 1000).toFixed(0)} s`);
}
if (cur) await leave(p, cur).catch(() => {});
console.log(`${CTX}: ran ${n} case(s), ${bad} failing; page errors: ${errs.length ? errs.join(' | ') : 'none'}`);
if (VS) {
  console.log(changes.size ? `against ${path.basename(VS)}: ${changes.size} change(s), the commonest first:` : `against ${path.basename(VS)}: every element the same in every property, in every case`);
  for (const [k, c] of [...changes].sort((x, y) => y[1] - x[1]).slice(0, 60)) console.log(`  ${String(c).padStart(4)} case(s)  ${k}`);
}
await b.close();
process.exit(bad ? 1 : 0);
