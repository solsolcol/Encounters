/* cardfit — every chapter's finished-chapter card on seven pages: does the card hold everything, or must it be scrolled?
   (v30.0, R91, 7 Dec 2026). The lessons are read from the chapters themselves (no list here), laid on the real card of
   the fixture's page, and the engine's own fit is asked for (__enc.cardFit). Prints one row a chapter: fits, or over by
   how many px, the size the words stand at where they were stepped down, and how far the button is cut by the card's foot.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [KEYS=e4c1,e3c5] [SHOTS=p390x844:e4c1,...] OUT=<dir> sh tools/bslot.sh node tools/probes/cardfit.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/cards'; fs.mkdirSync(OUT, { recursive: true });
const chapDir = join(process.cwd(), 'src', 'chapters');
const files = readdirSync(chapDir, { recursive: true }).map(String).filter(f => f.endsWith('.js')).sort();
globalThis.window = { __CHAPTERS__: undefined };
for (const f of files) { try { (0, eval)(readFileSync(join(chapDir, f), 'utf8')); } catch (e) {} }
const C = globalThis.window.__CHAPTERS__;
const KEYS = (process.env.KEYS ? process.env.KEYS.split(',') : Object.keys(C).filter(k => k !== 'chtest' && C[k].core));
const SHOTS = new Set((process.env.SHOTS || '').split(',').filter(Boolean));
const VIEWS = [['p390x844', 390, 844, true], ['p384x832', 384, 832, true], ['p412x915', 412, 915, true], ['p360x672', 360, 672, true], ['p375x553', 375, 553, true], ['d1280x800', 1280, 800, false], ['d1366x768', 1366, 768, false]];
const b = await chromium.launch(LAUNCH);
const rows = [];
for (const touch of [true, false]) {
  const vs = VIEWS.filter(v => v[3] === touch);
  const ctx = await b.newContext(touch ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('PAGEERROR', e.message));
  await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  for (const [vn, W, H] of vs) {
    await p.setViewportSize({ width: W, height: H });
    for (const k of KEYS) {
      const r = await p.evaluate(([core]) => {
        const $ = id => document.getElementById(id);
        $('rank').textContent = 'A'; $('core').innerHTML = core; $('core').style.fontSize = '';
        $('complete').classList.remove('hide'); const hud = $('hud'); if (hud) hud.classList.add('hide');
        if (window.__enc.cardFit) window.__enc.cardFit();
        const c = $('core'), card = c.closest('.card'), btn = $('againBtn').getBoundingClientRect(), cr = card.getBoundingClientRect();
        return { over: card.scrollHeight - card.clientHeight, font: parseFloat(getComputedStyle(c).fontSize), btnCut: Math.max(0, Math.round(btn.bottom - cr.bottom)), fit: !!window.__enc.cardFit };
      }, [C[k].core]);
      rows.push({ view: vn, key: k, ...r });
      if (SHOTS.has(vn + ':' + k)) { await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/${vn}-${k}.png` }); }
    }
  }
  await ctx.close();
}
await b.close();
fs.writeFileSync(`${OUT}/rows.json`, JSON.stringify(rows));
const views = [...new Set(rows.map(r => r.view))];
console.log('chapter  ' + views.map(v => v.padEnd(13)).join(''));
for (const k of KEYS) console.log(k.padEnd(8), views.map(v => { const r = rows.find(q => q.view === v && q.key === k); return ((r.over > 1 ? 'over ' + r.over : 'fits') + (r.font < 20 || (v[0] === 'd' && r.font < 22.3) ? ' @' + r.font.toFixed(1) : '') + (r.btnCut ? ' cut' + r.btnCut : '')).padEnd(13); }).join(''));
