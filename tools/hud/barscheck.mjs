/* barscheck — THE COMPACT STAT ROWS' THREE BARS START AND END ON ONE LINE, whatever stands after them (docs/HUD-LAYOUT-PLAN.md
   section 6.1; v30.0, build 41). On a phone each stat is one line: mark, name, bar, number. A worn amulet's protection
   is written beside sanity's number ("+15"); from build 39 to 40 it was written INSIDE the row's last column, which
   made that column wider than the other two and its bar begin and end 17 to 28 px to the left of theirs. No check
   of what lies over what could see it: nothing lay over anything. This is the check for it: on each page, with no
   number, "+30" and "+100" beside sanity's, the three bars' left edges and right edges are read; they must agree
   within 0.6 px and be as long as with no number, the last column must stay inside the stats' box, and the number
   itself must be drawn beside sanity's, on the page. Then the number is taken away BY THE GAME (any stat changing
   repaints the bars, and no amulet is worn): its piece must be empty and the bars as they were.
     node tools/hud/barscheck.mjs            SIZES=320x553,384x650 OUT=<dir for pictures>
   Exit 1 on any failure. */
import { chromium } from 'playwright';
import { LAUNCH } from '../../testlib.mjs';
import { openPlay, steady } from './states.mjs';
import fs from 'node:fs';
const OUT = process.env.OUT || '';
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const SIZES = (process.env.SIZES || '320x553,384x650,390x844,740x340').split(',').map((s) => s.split('x').map(Number));
const read = () => {
  const s = document.getElementById('stats'), q = s.getBoundingClientRect();
  const rows = [...s.querySelectorAll('.stat')].map((r) => { const t = r.querySelector('.track').getBoundingClientRect(), n = r.querySelector('.v').getBoundingClientRect(); return [t.left, t.right, n.left, n.right]; });
  const d = (i) => Math.max(...rows.map((x) => x[i])) - Math.min(...rows.map((x) => x[i]));
  const vA = document.getElementById('vArm'), qa = vA && vA.getBoundingClientRect(), n0 = s.querySelector('.stat .v').getBoundingClientRect();
  /* (the amulet's number, where the short form draws it in a piece of its own: on the page, and beside sanity's number, not over it) */
  const arm = qa && qa.width > 0 ? { l: +qa.left.toFixed(1), r: +qa.right.toFixed(1), overNumber: +(Math.min(qa.right, n0.right) - Math.max(qa.left, n0.left)).toFixed(1), page: window.innerWidth } : null;
  return { tight: s.classList.contains('tight'), left: +d(0).toFixed(2), right: +d(1).toFixed(2), out: +(Math.max(...rows.map((x) => x[3])) - q.right).toFixed(2), bar: +(rows[0][1] - rows[0][0]).toFixed(1), box: +q.width.toFixed(1), arm, gone: !vA || !vA.textContent };
};
const b = await chromium.launch(LAUNCH);
const p = await openPlay(b, true, [], 3);
await steady(p);
let bad = 0, n = 0;
const say = (ok, what) => { n++; if (!ok) { bad++; console.log('FAIL ' + what); } };
for (const [w, h] of SIZES) {
  await p.setViewportSize({ width: w, height: h });
  await p.waitForFunction(() => window.innerWidth > 0, null, { timeout: 5000 });
  let full = null;
  for (const arm of ['', '+30', '+100']) {
    await p.evaluate(([arm]) => {
      const v = document.getElementById('vSan'), bA = document.getElementById('bArm'), vA = document.getElementById('vArm');
      if (arm) { v.dataset.arm = arm; if (vA) vA.textContent = arm; if (bA) { bA.classList.add('on'); bA.style.left = '70%'; bA.style.width = '30%'; } }
      else { delete v.dataset.arm; if (vA) vA.textContent = ''; if (bA) bA.classList.remove('on'); }
      /* (as a turn of the page asks it: the short form's measure is taken again at the HUD's next reading) */
      window.dispatchEvent(new Event('resize'));
      window.__enc.hudFit(true);
    }, [arm]);
    await p.evaluate(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res))));
    const r = await p.evaluate(read);
    if (!arm) full = r.bar;
    const tag = `${w}x${h} ${arm || 'no number'}`;
    say(r.tight, `${tag}: the short form is not on`);
    say(r.left <= 0.6 && r.right <= 0.6, `${tag}: the bars are not on one line (left edges ${r.left} px apart, right edges ${r.right})`);
    say(r.out <= 0.6, `${tag}: the last column stands ${r.out} px out of the stats' box`);
    say(r.bar >= 0.2 * r.box - 0.6, `${tag}: a bar of ${r.bar} px in a box of ${r.box}`);
    say(Math.abs(r.bar - full) <= 0.6, `${tag}: the bars are ${r.bar} px where they are ${full} with no number`);
    if (arm) say(!!r.arm && r.arm.overNumber <= 0.5 && r.arm.r <= r.arm.page - 1, `${tag}: the amulet's number is not drawn beside sanity's (${JSON.stringify(r.arm)})`);
    console.log(`${tag}: left ${r.left} right ${r.right} bar ${r.bar} of ${r.box}${r.arm ? ' (the number at ' + r.arm.l + '..' + r.arm.r + ')' : ''}`);
    if (OUT) await p.screenshot({ path: `${OUT}/bars_${w}x${h}_${arm ? arm.replace('+', 'p') : 'none'}.png`, clip: { x: 0, y: 0, width: Math.min(w, 330), height: Math.min(h, 120) } });
  }
  /* (the number taken away by the game itself: a stat changes, the bars are repainted, no amulet is worn) */
  await p.evaluate(() => { const K = window.__enc.kit; K.award('awareness', 1); K.award('awareness', -1); });
  await p.waitForFunction(() => !document.getElementById('vSan').dataset.arm && !document.getElementById('vArm').textContent, null, { timeout: 5000 }).catch(() => {});
  await p.evaluate(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res))));
  const r = await p.evaluate(read);
  say(r.gone && !r.arm && Math.abs(r.bar - full) <= 0.6 && r.left <= 0.6 && r.right <= 0.6, `${w}x${h}: with the number taken away by the game the bars are ${r.bar} px (were ${full}), edges ${r.left} / ${r.right} apart, the number's piece ${r.gone ? 'empty' : 'still written'}`);
}
await b.close();
console.log(`bars: ${n - bad} of ${n} checks true on ${SIZES.length} page(s)`);
process.exit(bad ? 1 : 0);
