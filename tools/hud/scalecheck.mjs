/* scalecheck.mjs — tools/hud/scalecheck.js over every game state (docs/HUD-LAYOUT-PLAN.md §7).
     ENC_DIST=<build> CHROMIUM_PATH=... [CTX=phone|desk] [STATES=..] sh tools/bslot.sh node tools/hud/scalecheck.mjs
   Prints each thing on the HUD that did not follow the scale, once, with the states it was seen in. */
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAUNCH, DIR } from '../../testlib.mjs';
import { STATES, openPlay, steady, enter, leave } from './states.mjs';
const touch = (process.env.CTX || 'phone') !== 'desk';
const ROOTS = JSON.parse(execFileSync('python3', ['-I', '-c', 'import sys,json; sys.path.insert(0, sys.argv[1]); import unitize; print(json.dumps(unitize.HUD_ROOTS))', path.join(DIR, 'tools/hud')]).toString());
const WANT = (process.env.STATES || Object.keys(STATES).join(',')).split(',').filter(k => STATES[k]);
const b = await chromium.launch(LAUNCH), errs = [];
const p = await openPlay(b, touch, errs);
await p.addScriptTag({ path: fileURLToPath(new URL('./scalecheck.js', import.meta.url)) });
const seen = new Map(); let total = 0;
for (const st of WANT) {
  try {
    await enter(p, st); await steady(p);
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const r = await p.evaluate(([roots]) => window.__scaleCheck(roots, 0.8), [ROOTS]);
    total += r.n;
    for (const m of r.missed) { const k = m.path + ' | ' + m.why; if (!seen.has(k)) seen.set(k, { ...m, states: [] }); seen.get(k).states.push(st); }
    await leave(p, st);
  } catch (e) { console.log('  ' + st + ': did not finish (' + String(e.message).slice(0, 80) + ')'); }
}
console.log(`${touch ? 'phone' : 'desktop'}: ${WANT.length} states, ${total} drawn things read at full size and at 0.8; did not follow: ${seen.size}`);
for (const m of seen.values()) console.log(`  ${m.why}: ${m.a} -> ${m.b}  ${m.path}   [${m.states.slice(0, 4).join(', ')}${m.states.length > 4 ? ', +' + (m.states.length - 4) : ''}]`);
console.log('page errors:', errs.length ? errs.join(' | ') : 'none');
await b.close();
