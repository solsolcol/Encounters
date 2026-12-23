/* v33.0 · THE PHONE TURNED IN THE MIDDLE OF A FILM (23 Dec 2026: a helper's page, resized by hand under the finale's opening, filled its console with copies that failed; no check had ever turned a phone
   while a film's picture passes were on). The engine copies the drawn picture for four of them (the look, the soft focus, the pressure, the after-image), each into a picture of the page's own size: turned,
   each must be made again at the new size, on the frame it is needed. A film of the fixture's is held at one moment with all four on, and the page is turned and squeezed as a phone in a browser does it;
   after each turn: no graphics error, no pass switched off for the session, the picture not black, and the same place in it as with every pass off (a pass drawing an old copy shows the old page).
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=<dir> node tools/probes/turnphone.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import sharp from 'sharp';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/turnphone', CH = process.env.CH || 'chtest', FILM = process.env.FILM || 'titles', AT = +(process.env.AT || 1.2);
fs.mkdirSync(OUT, { recursive: true });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); let gl = 0, errs = 0; const said = [];
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message.slice(0, 200)); });
p.on('console', m => { const t = m.text(); if (/GL_|WebGL|INVALID_|cannot be copied/.test(t) && !/Performance/.test(t)) { gl++; if (said.length < 8) { said.push(t.slice(0, 160)); log('GL', t.slice(0, 160)); } } });
await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 240000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 240000 });
await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
await toPlay(p);
if (CH === 'chtest') await p.evaluate(() => { const C = window.__CHAPTERS__.chtest; C.render = Object.assign({}, C.render || {}, { grade: { grain: 0, sat: 1 } }); window.__enc.kitReset(); });      // (the fixture declares no look: given one for this run)
log('in play');
const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const on = (v) => p.evaluate((v) => { const K = window.__enc.kit;
  K.grade(v ? { grain: 0, contrast: 1.12, glow: 0.3 } : { grain: 0, contrast: 1, glow: 0, sat: 1, vig: 0 }, { secs: 0 });
  K.smear(v ? 0.7 : 0, v ? { secs: 0, cine: true, trail: 0.2 } : { secs: 0 }); K.press(v ? 0.5 : 0, v ? { secs: 0, cine: true } : { secs: 0 }); K.focus(v ? { dist: 2.5, range: 0.4, blur: 5 } : null, { secs: 0 }); }, v);
const st = () => p.evaluate(() => { const E = window.__enc, c = E.renderer.domElement, g = E.grade(), f = E.focus(); return { page: innerWidth + 'x' + innerHeight, buffer: c.width + 'x' + c.height, grade: { ok: g.ok !== false, live: g.live, err: g.err || 0 },
  smear: E.cold().smear, press: E.pressed ? E.pressed() : null, focus: { live: f.live, err: f.err || 0 }, state: E.getState() }; });
const shot = async (name) => { const buf = await p.screenshot(); fs.writeFileSync(OUT + '/' + name + '.png', buf); const { data, info } = await sharp(buf).removeAlpha().greyscale().resize(96, 96, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true }); return data; };
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const alike = (a, b2) => { const ma = mean(a), mb = mean(b2); let ab = 0, aa = 0, bb = 0; for (let i = 0; i < a.length; i++) { const x = a[i] - ma, y = b2[i] - mb; ab += x * y; aa += x * x; bb += y * y; } return ab / Math.sqrt(aa * bb + 1e-9); };
const started = await p.evaluate((n) => window.__enc.kit.film(n), FILM);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000 });
await p.evaluate((t) => window.__enc.cine.seek(t), AT); await fr(3);
log('film', FILM, started, 'held at', AT);
const PAGES = [[390, 844], [844, 390], [390, 650], [780, 360], [390, 844], [384, 650], [844, 390], [390, 844]]; let ok = true; const rows = [];
for (let i = 0; i < PAGES.length; i++) { const [w, h] = PAGES[i];
  await on(true); await fr(2); const g0 = gl;
  await p.setViewportSize({ width: w, height: h }); await fr(8);
  const s = await st(), A = await shot(i + '-' + w + 'x' + h + '-on'); await on(false); await fr(3); const B = await shot(i + '-' + w + 'x' + h + '-off'); const r = alike(A, B), m = mean(A);
  const good = gl === g0 && s.grade.ok && s.smear.ok && s.focus.err === 0 && m > 1.5 && r > 0.6 && s.state === 'cine'; if (!good) ok = false;
  rows.push({ page: w + 'x' + h, good, glErrors: gl - g0, bright: +m.toFixed(1), alike: +r.toFixed(3), s }); log(good ? 'ok  ' : 'FAIL', w + 'x' + h, 'buffer', s.buffer, 'GL errors', gl - g0, 'bright', m.toFixed(1), 'like the picture with no pass', r.toFixed(3), 'smear', JSON.stringify({ ok: s.smear.ok, copied: s.smear.copied, drawn: s.smear.drawn }), 'grade', JSON.stringify(s.grade), 'focus', JSON.stringify(s.focus)); }
fs.writeFileSync(OUT + '/turnphone.json', JSON.stringify(rows, null, 1)); await b.close();
log(ok && !errs ? 'PASS: a phone turned in a film draws every pass at its new size' : 'FAIL', 'page errors', errs, 'GL errors', gl); process.exit(ok && !errs ? 0 : 1);
