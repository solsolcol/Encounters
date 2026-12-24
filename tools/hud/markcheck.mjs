/* markcheck — A MARK STANDS ON ITS THING, ON THE PAGE A PHONE REALLY SHOWS (docs/HUD-CODEREVIEW.md section 3c, L20; 24 Dec 2026).

   A quick moment (the timed kind's `ring`: "Catch her") draws a ring on the page over a thing in the 3D picture. The picture is
   drawn on the page that is SEEN; until this check the ring's height was written as a share of the stylesheet's `vh`, which on
   a phone whose browser keeps its bars is a share of a LARGER page (tools/hud/pagebars.mjs), so the ring stood under its thing by
   the bars' height times how far down it was: 25 px in Chrome, 36 in Safari, 47 in Samsung Internet with both its bars, for a
   thing at 0.45 of the page. On every lab page the two are the same, and every sweep and every picture was right.

   On each page, with the bars of the browser it stands for: the ring of a moment at a share of the screen, at a point in the
   world (its place worked out here from the game's own camera), and its answer's burst after the press: each one's middle
   within 1 px of where the thing is on the page seen.

     ENC_DIST=<build> CHROMIUM_PATH=... sh tools/bslot.sh node tools/hud/markcheck.mjs        [PAGES=384x650+104,390x664+81]
   Exit 1 on any miss, or if a page could not be read. */
import { chromium } from 'playwright';
import { LAUNCH } from '../../testlib.mjs';
import { openPlay, steady, run, until } from './states.mjs';
const PAGES = (process.env.PAGES || '384x650+104,390x664+81,384x704+56,740x304+56,390x844+0').split(',').map(q => { const m = /^(\d+)x(\d+)\+(\d+)$/.exec(q); if (!m) throw new Error('PAGES: ' + q); return { w: +m[1], h: +m[2], bars: +m[3] }; });
const AT = [['a share of the screen', '{ sx: 0.5, sy: 0.42 }'], ['a share low on it', '{ sx: 0.3, sy: 0.8 }'], ['a point in the world', null]];
const b = await chromium.launch(LAUNCH), errs = [];
let n = 0, bad = 0;
for (const { w, h, bars } of PAGES) {
  process.env.BARS = String(bars);
  const p = await openPlay(b, true, errs);
  await p.setViewportSize({ width: w, height: h });
  await steady(p);
  for (const [what, at] of AT) {
    /* (the point in the world: three metres before him and 0.8 m under his eye, so it falls low on the page) */
    const q = at || await run(p, `const c = E.camera; c.updateMatrixWorld(); const V = E.yaw.position.constructor, d = new V(0, 0, -1).transformDirection(c.matrixWorld), o = new V().setFromMatrixPosition(c.matrixWorld); return JSON.stringify({ x: o.x + d.x * 3, y: o.y + d.y * 3 - 0.8, z: o.z + d.z * 3 });`);
    await run(p, `window.__mk = K.event({ kind: 'timed', ring: true, at: ${q}, word: 'Catch her', open: 0, close: 900 });`);
    await until(p, `(E.kitDebug().event || {}).started && !document.getElementById('evQuick').classList.contains('hide')`);
    const read = (id) => p.evaluate(([id, q]) => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => {
      const E = window.__enc, A = (0, eval)('(' + q + ')'), r = document.querySelector('#' + id + ' .qdot').getBoundingClientRect(), W = innerWidth, H = innerHeight;
      let x = A.sx * W, y = A.sy * H;
      if (A.sx === undefined) { const c = E.camera; c.updateMatrixWorld(); const v = new E.yaw.position.constructor(A.x, A.y, A.z).project(c); x = (v.x * 0.5 + 0.5) * W; y = (-v.y * 0.5 + 0.5) * H; }
      res({ dx: +((r.left + r.right) / 2 - x).toFixed(1), dy: +((r.top + r.bottom) / 2 - y).toFixed(1), y: Math.round(y), H }); }))), [id, q]);
    const m = await read('evQuick');
    await run(p, `E.evPress(); E.evRelease();`);
    const f = await read('evQuickFx');
    for (const [name, z] of [['the ring', m], ['its answer', f]]) {
      n++; const ok = Math.abs(z.dx) <= 1 && Math.abs(z.dy) <= 1; if (!ok) bad++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${w}x${h}${bars ? ` (bars ${bars})` : ''} · ${what} (at ${z.y} of ${z.H}): ${name} ${ok ? 'on it' : `${z.dy} px down, ${z.dx} px across`}`);
    }
    await until(p, `!K.eventActive()`);
  }
  await p.context().close();
}
await b.close();
console.log(`marks on their things: ${n - bad} of ${n}; page errors: ${errs.length ? errs.slice(0, 3).join(' | ') : 'none'}`);
process.exit(bad || !n || errs.length ? 1 : 0);
