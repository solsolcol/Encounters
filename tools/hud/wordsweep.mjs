/* wordsweep — THE GAME'S OWN WORDS THROUGH THE HUD'S OWN ELEMENTS (docs/HUD-LAYOUT-PLAN.md section 3 and section 9 C; v30.0,
   build 39; Chad's R85/R86: "states and words are ENUMERATED (every state the stylesheet tests, every string the sheet
   holds), not sampled"). The sweep of states (hudsweep.mjs) lays two objective lines of its own; the windows' sweep lays
   every chapter's words in every window. This lays, in the play HUD itself:

     · EVERY OBJECTIVE LINE OF EVERY CHAPTER (each chapter's words whose key begins `obj`, read from the page's own
       table of chapters, so none is copied here), with every round button up, a weapon out and the banner up: the
       longest of them is the one that wraps to a third line and pushes what rests under it;
     · THE LONGEST SPOKEN LINES OF THE WHOLE GAME (src/voicelines.js, the 40 longest and every one over 120 letters) as a
       subtitle with a weapon out, where the subtitle has the least room.

   Each case is read by tools/hud/hudcheck.js, as the sweep's are: off the page, gone, cut, met, covered, too small.

     ENC_DIST=<build> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [SIZES=384x650,...] [ONLY=obj|cap] [SHOTS=1]
       sh tools/bslot.sh node tools/hud/wordsweep.mjs

   One line a case, written as it comes; a case on disk is not run again; a hard limit a case. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LAUNCH } from '../../testlib.mjs';
import { ALLOW, WORLD, PARKED, openPlay, steady, run } from './states.mjs';

const OUT = process.env.OUT || '/tmp/wordsweep'; fs.mkdirSync(OUT, { recursive: true });
const CTX = process.env.CTX || 'phone', touch = CTX !== 'desk';
const SHOTS = process.env.SHOTS === '1'; if (SHOTS) fs.mkdirSync(`${OUT}/shots-${CTX}`, { recursive: true });
const SIZES = (process.env.SIZES || (touch ? '320x553,384x650,390x844,740x340' : '800x600,1280x720')).split(',').map(s => s.split('x').map(Number));
const ONLY = process.env.ONLY || '';
const CHECK = fileURLToPath(new URL('./hudcheck.js', import.meta.url)), CASE_MS = 30000;

/* the spoken lines, from the registry's own source: every `text: '...'` (or "..."), the longest first */
const VL = fs.readFileSync(fileURLToPath(new URL('../../src/voicelines.js', import.meta.url)), 'utf8');
const lines = new Set();
for (const m of VL.matchAll(/\btext:\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)) { const t = (m[1] !== undefined ? m[1] : m[2]).replace(/\\(['"])/g, '$1').trim(); if (t) lines.add(t); }
const byLen = [...lines].sort((a, b) => b.length - a.length);
const CAPS = byLen.filter((t, i) => i < 40 || t.length > 120);

const file = `${OUT}/${CTX}.jsonl`, done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { try { const r = JSON.parse(l); done.add(r.kind + '|' + r.id + '|' + r.w + 'x' + r.h); } catch { /* (a line cut short by a stopped run) */ } }

const b = await chromium.launch(LAUNCH);
const errs = [];
const p = await openPlay(b, touch, errs);
await p.addScriptTag({ path: CHECK });
await steady(p);
/* every chapter's objective lines, from the page's own table ({n} and the like filled with a number as the game does) */
const OBJS = await p.evaluate(() => { const out = []; const C = window.__CHAPTERS__ || {};
  for (const k of Object.keys(C)) { const W = C[k].words || {}; for (const key of Object.keys(W)) { if (!/^obj/i.test(key) || typeof W[key] !== 'string' || !W[key].trim()) continue; out.push({ id: k + '.' + key, text: W[key].replace(/\{[a-z]+\}/gi, '9') }); } }
  return out; });
console.log(`${CTX}: ${OBJS.length} objective lines in ${new Set(OBJS.map(o => o.id.split('.')[0])).size} chapters; ${CAPS.length} spoken lines (the longest ${CAPS[0] ? CAPS[0].length : 0} letters); ${SIZES.length} page sizes`);
const cases = [];
if (ONLY !== 'cap') for (const o of OBJS) cases.push({ kind: 'obj', id: o.id, text: o.text });
if (ONLY !== 'obj') CAPS.forEach((t, i) => cases.push({ kind: 'cap', id: 'line' + i + '.' + t.length, text: t }));

const read = () => p.evaluate(([allow, touch, world, parked]) => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => {
  const held = window.__hudFreeze(0); void document.body.offsetWidth; const q = window.__hudCheck({ allow, touch, world, parked }); window.__hudThaw(held);
  res({ faults: q.faults.filter(f => f.kind !== 'meant' && f.kind !== 'under' && f.kind !== 'world'), obj: (q.units.find(u => /objective/.test(u.name)) || {}).box, cap: (q.units.find(u => u.name === '#caption') || {}).box });
}))), [ALLOW, touch, WORLD, PARKED]);
const settle = async (sel) => { let a = ''; for (let i = 0; i < 14; i++) { await p.waitForTimeout(130); const c = await p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return 'none'; const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round).join(','); }, sel); if (c === a && c !== 'none') return; a = c; } };

await run(p, `K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} }); K.weaponOut(true); document.getElementById('hint').classList.add('hide');`);
let n = 0, bad = 0;
for (const [w, h] of SIZES) {
  await p.setViewportSize({ width: w, height: h });
  for (const c of cases) {
    if (done.has(c.kind + '|' + c.id + '|' + w + 'x' + h)) continue;
    const t0 = Date.now();
    let rec;
    try {
      rec = await Promise.race([(async () => {
        await steady(p);
        if (c.kind === 'obj') { await run(p, `K.captions(null); K.presence(1); K.objective(${JSON.stringify(c.text)}, { complete: false });`); await settle('#objective .obox'); }
        else { await run(p, `K.presence(0); K.objective('Find the marker on the floor', { complete: false }); K.captions([{ at: 0, end: 6000, text: ${JSON.stringify(c.text)}, sub: 'Grandmaster Pho' }]);`); await settle('#caption'); }
        const r = await read();
        return { kind: c.kind, id: c.id, len: c.text.length, w, h, ms: Date.now() - t0, obj: r.obj, cap: r.cap, faults: r.faults };
      })(), new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in ' + CASE_MS + ' ms')), CASE_MS))]);
    } catch (e) {
      if (!b.isConnected() || p.isClosed()) { console.log(`${CTX}: the browser is gone after ${n} case(s): stopped. Start it again to go on from here.`); process.exit(3); }
      rec = { kind: c.kind, id: c.id, len: c.text.length, w, h, dnf: String(e.message).slice(0, 160), faults: [{ kind: 'dnf' }] };
    }
    if (rec.faults.length) { bad++; if (SHOTS) await p.screenshot({ path: `${OUT}/shots-${CTX}/${c.kind}_${c.id.replace(/[^\w.]/g, '_')}_${w}x${h}.png` }).catch(() => {}); }
    fs.appendFileSync(file, JSON.stringify(rec) + '\n');
    n++;
    if (n % 100 === 0) console.log(`${n} cases, ${bad} with a fault, ${Math.round((Date.now() - t0) / 1000)} s the last`);
  }
}
await run(p, `K.captions(null); K.presence(0); K.objective(null, { complete: false }); K.button('hudA', null); K.button('hudB', null); K.weaponOut(false);`).catch(() => {});
await b.close();
/* the findings, each kind and pair once with how many cases and one example */
const all = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
const by = new Map();
for (const r of all) for (const f of r.faults) { const k = r.kind + ' | ' + f.kind + ' | ' + (f.a || '') + (f.b ? ' x ' + f.b : ''); const e = by.get(k) || { n: 0, eg: r.id + ' ' + r.w + 'x' + r.h + (f.px ? ' (' + f.px + ' px)' : '') }; e.n++; by.set(k, e); }
for (const [k, e] of [...by].sort((x, y) => y[1].n - x[1].n)) console.log(`  ${e.n} x ${k}   e.g. ${e.eg}`);
console.log(`${CTX}: ${all.length} case(s) read, ${all.filter(r => r.faults.length).length} with a fault; page errors: ${errs.length ? errs.slice(0, 3).join(' | ') : 'none'}`);
process.exit(errs.length ? 1 : 0);
