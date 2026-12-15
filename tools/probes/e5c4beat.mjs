/* e5c4beat.mjs (v32.0, the tracker's M6b.5b; his R38 to R40) · EACH ENTRANCE OF THE WAY BACK FIRED ALONE AND PHOTOGRAPHED.
   The game's plan is switched off (no encounter of its own fires); he and the nine are put at the place each entrance is
   staged for; the entrance is fired by the chapter's own handle (dbg.rails.beat); then a picture every STEP seconds of
   the GAME'S OWN clock (dbg.rails.RG.t: it stands while a picture is taken) for its length, and the lens read every drawn frame (its turn, tilt and zoom: a move is measured as a
   move, v25.5). Nobody taps: what is photographed is what comes, from where, how far, and what the lens does for it.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> VIEW=phone|desk BEATS=farLamp,trunk STEP=0.5 sh tools/bslot.sh node tools/probes/e5c4beat.mjs
   VIEW=phone: 390 x 844 at two device pixels a point (780 x 1688); VIEW=desk: 1280 x 720 at 1.5; VIEW=sam: 384 x 650 at 2;
   VIEW=wide: 740 x 340 at 2 (a phone turned sideways).
   EYES=<name>:<from>:<to>[,..] holds EYES DOWN between those seconds of an entrance (the lady moves only then).
   Prints one JSON line a picture, and for each entrance: how far off it began, the sides it came from, the lens's
   greatest turn, tilt and zoom, and any step of the lens over 12 degrees in one drawn frame outside a whip.
   Exit 1 on a page error. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4beat'; fs.mkdirSync(OUT, { recursive: true });
const VIEW = process.env.VIEW || 'phone', STEP = +(process.env.STEP || 0.5);
/* where each is staged (the road's own metres), the stretch whose lamps it wants, and how long it is watched */
const AT = { farLamp: [284.2, 0, 7.5], trunk: [277.6, 0, 4], drain: [262, 1, 6.5], across: [260, 1, 9], crown: [260, 1, 9], crosser: [257, 1, 12], fake: [250, 1, 5], tail: [250, 1, 5.5],
             bundle: [250, 1, 8], flank: [232, 2, 7], parade: [236.2, 2, 11], sentry: [231, 2, 16], perch: [204.2, 3, 5.5], sea: [200, 3, 6.5], banana: [198, 3, 4.5], overhead: [196, 3, 5],
             ladyLamp: [176.5, 4, 14], limb: [155.5, 4, 8] };
const WANT = (process.env.BEATS || Object.keys(AT).join(',')).split(',').filter(n => AT[n]);
const EYES = {}; for (const q of (process.env.EYES || 'ladyLamp:3.5:4.3,ladyLamp:6:6.8,ladyLamp:8.5:9.3,ladyLamp:11:11.8').split(',').filter(Boolean)) { const [n, a, b] = q.split(':'); (EYES[n] = EYES[n] || []).push([+a, +b]); }
const b = await chromium.launch(LAUNCH);
/* (VIEW=sam: the page a Samsung phone's browser leaves with both its bars, 384 x 650; VIEW=wide: a phone turned sideways, 740 x 340: v30.0, R66 and R97) */
const PAGES = { desk: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 }, sam: { viewport: { width: 384, height: 650 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
                wide: { viewport: { width: 740, height: 340 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };
const ctx = await b.newContext(PAGES[VIEW] || PAGES.phone);
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error' || /e5c4|kit\.rails|has no take/.test(m.text())) { errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); console.log('CONSOLE', m.type(), m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const R = window.__enc.stage.dbg.rails.people(); return R.SOLDIERS.every(g => g.P.ready) && R.PONTI.P.ready && R.LADY.P.ready; }, null, { timeout: 600000, polling: 300 });
let stretch = -1;
const begin = async (k) => {
  await p.evaluate((k) => { const D = window.__enc.stage.dbg.rails; D.brief(false); D.seed(4242); D.only('none of them'); D.at(k, 0); window.__enc.stage.setPhase('back'); }, k);
  const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
  if (!live) { console.log('the rails never opened'); await b.close(); process.exit(1); }
  stretch = k; };
const cdp = await ctx.newCDPSession(p);
const hold = async (on) => { const h = await p.evaluate(() => window.__enc.rails().holdAt); if (!h) return;
  if (VIEW === 'desk') { if (on) await p.keyboard.down('Space'); else await p.keyboard.up('Space'); return; }
  const pt = { x: Math.round(h[0]), y: Math.round(h[1]), id: 7, radiusX: 8, radiusY: 8, force: 1 };
  await cdp.send('Input.dispatchTouchEvent', on ? { type: 'touchStart', touchPoints: [pt] } : { type: 'touchEnd', touchPoints: [] }); };
const snap = () => p.evaluate(() => { const E = window.__enc, g = E.stage.info().story.rails, D = E.stage.dbg.rails; return { t: D.RG.t, s: g.s, cam: D.cam(), down: g.down, hits: g.hits, through: g.through, nerve: g.nerve,
  ghosts: g.ghosts.map(q => ({ kind: q[0], st: q[1], gap: q[2], d: q[3], y: q[4], ring: q[7], id: q[9] })) }; });
const R = {};
for (const name of WANT) {
  const [s, k, secs] = AT[name];
  if (k !== stretch) await begin(k);
  /* (his Sanity whole again for each: nobody taps here, and what lands turns the next entrance's pictures red) */
  await p.evaluate((s) => { const D = window.__enc.stage.dbg.rails; D.clear(); D.go(s); window.__enc.stats.sanity = 100; D.RG.nerve = 1; D.RG.broken = 0; }, s);
  /* (two drawn frames with him there before it is fired; the lens sampled every drawn frame from here) */
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await p.evaluate((name) => { const E = window.__enc, D = E.stage.dbg.rails; window.__lens = []; window.__lensOn = true;
    const f = () => { if (!window.__lensOn) return; if (!D.RG.frozen) { const c = D.cam(); window.__lens.push([+D.RG.t.toFixed(3), c[0], c[1], c[2], +(D.RG.smK || 0)]); } requestAnimationFrame(f); }; requestAnimationFrame(f);
    window.__t0 = D.RG.t; D.beat(name); }, name);
  const t0 = await p.evaluate(() => window.__t0); let next = 0.25, n = 0, first = null, holding = false; const sides = new Set(), far = [];
  for (let guard = 0; guard < 4000; guard++) {
    const S = await snap(), t = S.t - t0;
    for (const g of S.ghosts) { if (first == null && g.gap > 0) first = g.gap; far.push(g.gap); sides.add(g.y > 2.5 ? 'above' : g.d > 1.6 ? 'road' : g.d < -1.6 ? 'bank' : 'path'); }
    const want = (EYES[name] || []).some(([a, c]) => t >= a && t < c);
    if (want !== holding) { await hold(want); holding = want; }
    if (t >= next) { const f = `${name}-${String(n++).padStart(2, '0')}`;
      /* (the game's clock held for the picture: it is of this instant, not of the one a slow box reaches while it is taken) */
      await p.evaluate(() => { window.__enc.stage.dbg.rails.freeze(true); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); });
      /* (read again now that it is held: on a slow box the game ran on between the first read and the hold, and a diving thing was metres nearer in its picture than in its line) */
      const S1 = await snap();
      await p.screenshot({ path: `${OUT}/${f}.png` }); await p.evaluate(() => window.__enc.stage.dbg.rails.freeze(false)); say({ shot: f, t: +(S1.t - t0).toFixed(2), s: S1.s, cam: S1.cam, ghosts: S1.ghosts.map(g => `${g.kind}:${g.st}:${g.gap}@${g.d}/${g.y}${g.ring > 0 ? ' RING ' + g.ring : ''}`) }); next += STEP; }
    if (t >= secs) break;
    await p.waitForTimeout(60);
  }
  if (holding) await hold(false);
  const lens = await p.evaluate(() => { window.__lensOn = false; return window.__lens; });
  /* the lens as a move: its greatest turn, tilt and zoom, and its greatest change of direction in one drawn frame */
  let maxYaw = 0, maxPitch = -9, minPitch = 9, maxZoom = 0, step = 0, stepAt = 0, back = 0, blurMax = 0, blurN = 0, blurStill = 0;
  for (let i = 0; i < lens.length; i++) { const [t, y, pt, z, sm] = lens[i]; if (sm > 0.02) blurN++; blurMax = Math.max(blurMax, sm || 0);
    /* (R42: the blur is for the fast moments: what of it is on while the lens is all but still, over a quarter of a second) */
    if (i > 3 && sm > 0.05) { let mv = 0; for (let j = i - 3; j <= i; j++) { let d = lens[j][1] - lens[j - 1][1]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; mv += Math.hypot(d, lens[j][2] - lens[j - 1][2]); } if (mv < 0.01) blurStill++; }
    maxYaw = Math.max(maxYaw, Math.abs(y)); maxPitch = Math.max(maxPitch, pt); minPitch = Math.min(minPitch, pt); maxZoom = Math.max(maxZoom, z);
    if (i) { let dy = y - lens[i - 1][1]; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; const a = Math.hypot(dy, pt - lens[i - 1][2]) * 180 / Math.PI; if (a > step) { step = a; stepAt = t - t0; }
      if (i > 1) { let d0 = lens[i - 1][1] - lens[i - 2][1]; while (d0 > Math.PI) d0 -= 2 * Math.PI; while (d0 < -Math.PI) d0 += 2 * Math.PI; if (dy * d0 < -1e-5 && Math.abs(dy) > 0.004 && Math.abs(d0) > 0.004) back++; } } }
  R[name] = { firstSeenAt: first, nearest: far.length ? Math.min(...far) : null, furthest: far.length ? Math.max(...far) : null, from: [...sides], frames: lens.length,
              blur: { greatest: +blurMax.toFixed(2), frames: blurN, ofFrames: lens.length, whileStill: blurStill },
              lens: { turn: +(maxYaw * 180 / Math.PI).toFixed(0), up: +(maxPitch * 180 / Math.PI).toFixed(0), down: +(minPitch * 180 / Math.PI).toFixed(0), zoom: +maxZoom.toFixed(2), greatestStep: +step.toFixed(1), at: +stepAt.toFixed(2), reversals: back } };
  say({ beat: name, ...R[name] });
  fs.writeFileSync(`${OUT}/${name}-lens.json`, JSON.stringify(lens));
}
fs.writeFileSync(`${OUT}/beats-${VIEW}.json`, JSON.stringify(R, null, 1));
console.log('ERRORS', errs.length, errs.slice(0, 8));
await b.close(); process.exit(errs.length ? 1 : 0);
