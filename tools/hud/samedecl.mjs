/* samedecl.mjs — runs tools/hud/samedecl.js in the lab's browser against a built page (docs/HUD-LAYOUT-PLAN.md §7).
     ENC_DIST=<build> CHROMIUM_PATH=... sh tools/bslot.sh node tools/hud/samedecl.mjs
   Exits non-zero on any declaration that computes differently, or that the browser keeps as written and refuses rewritten. */
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAUNCH, PAGE, DIR } from '../../testlib.mjs';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'samedecl-')), list = path.join(tmp, 'decls.json');
execFileSync('python3', ['-I', path.join(DIR, 'tools/hud/unitize.py'), path.join(DIR, 'shell.html'), '--decls', list]);
let decls = JSON.parse(fs.readFileSync(list, 'utf8'));
/* PLANT=1: THE CHECK ITSELF PROVED (v14.16: prove a check by breaking what it guards). One declaration in every 23 is
   spoiled on the way in, by turns a number changed by one (a wrong size) and a unit the browser cannot read (a refused
   value): every spoiled one must be reported, or this check is blind and says so */
const PLANT = process.env.PLANT === '1', planted = new Set();
if (PLANT) {
  const seen = new Set(); let i = 0;
  decls = decls.filter(d => { const k = d.prop + '|' + d.plain; if (seen.has(k)) return false; seen.add(k); return true; }).map(d => {
    if (++i % 23) return d;
    const wrong = (i / 23) % 2 === 0;
    const nv = wrong ? d.new.replace(/calc\((-?[\d.]+)( \* var\(--u\)|rem \* var\(--uk\))\)/, (m, n, r) => `calc(${+n + 1}${r})`) : d.new.replace(/var\(--u\)/, '1qq').replace(/var\(--uk\)/, '1qq');
    if (nv === d.new) return d;
    planted.add(d.prop + '|' + d.plain); return { ...d, new: nv };
  });
  console.log(`PLANT: ${planted.size} of ${decls.length} declarations spoiled on purpose`);
}
const b = await chromium.launch(LAUNCH);
let fail = 0;
for (const [label, opt] of [['phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
  const p = await (await b.newContext(opt)).newPage();
  await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.addScriptTag({ path: fileURLToPath(new URL('./samedecl.js', import.meta.url)) });
  const r = await p.evaluate((d) => window.__sameDecl(d), decls);
  console.log(`${label}: ${decls.length} changed declarations, ${r.n} distinct; the browser refuses ${r.refused} both ways; --u ${r.u || '(unset)'}, --uk ${r.uk || '(unset)'}, --hudK ${r.hudK || '(unset)'}; DIFFERENT: ${r.bad.length}`);
  if (!PLANT) for (const x of r.bad.slice(0, 40)) console.log('   ', x.prop, '|', x.plain, '=>', x.now, '\n       as written:', x.a, '\n       rewritten: ', x.b, '\n       in', x.sel.slice(0, 90));
  if (PLANT) {
    const found = new Set(r.bad.map(x => x.prop + '|' + x.plain)), missed = [...planted].filter(k => !found.has(k)), extra = [...found].filter(k => !planted.has(k));
    console.log(`  PLANT: caught ${planted.size - missed.length} of ${planted.size}; missed ${missed.length}${missed.length ? ': ' + missed.slice(0, 8).join('  ||  ') : ''}; reported but not spoiled: ${extra.length}`);
    if (missed.length || extra.length) fail++;
  } else if (r.bad.length || r.u !== '1px' || r.uk !== '1') fail++;
  await p.close();
}
await b.close();
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(fail ? 1 : 0);
