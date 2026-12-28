/* v32.0 (R79/R80, 16 Dec 2026, Chad: "Why does spirit vision seem broken in this chapter? Its sound effects is missing ...
   Does it affect all the previous chapters? Check through thoroughly"; "Make sure spirit vision in all of the older chapters
   is not broken or touched in any way"). SPIRIT VISION IN EVERY CHAPTER THAT HAS IT, measured in the game as a player meets
   it: a phone (390 x 844, two pixels a point, touch), the chapter booted into play, the sound unmuted, the eye opened and
   shut by real taps on its button. What is read, each from the thing itself:
     - the sounds that really started (every AudioBufferSourceNode.start, its buffer's length: the open and close sounds are
       2.04 s, the heart's beat 1.04 s, the bed and music their loops' lengths) between each tap and 1.6 s after it;
     - its bed's and music's loop volumes as the engine asks them (pack().loops), the heart's rate (pulse()), the wave's
       radius and the frames drawn through the vision (kit.vision()), the strain ring on the eye (its element);
     - one picture of the vision open, full size.
   Each chapter on its own page; a hard limit a chapter; a line of JSON a chapter as it comes (out.jsonl).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [CHS=e4c4,e4c5,...] [OUT=dir] node tools/probes/visionall.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/visionall'; fs.mkdirSync(OUT, { recursive: true });
const CHS = (process.env.CHS || 'e4c4,e4c5,e5c1,e5c2,e5c3,e5c4,e5c5').split(',').filter(Boolean);
/* (v33.0, R31 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026: "do every chapter have the proper and complete spirit vision with all of
   its effects?". Each chapter's own declaration read from its source: the bed, the music and the heart it names are checked
   as well as the two sounds, and a chapter that names none of the three is said to have none, never passed by silence) */
const DECL = {};
for (const ch of CHS) {
  const f = ['src/chapters/' + ch + '.js', ...['e2', 'e3', 'e4', 'e5'].map(e => `src/chapters/${e}/${ch}.js`)].find(x => fs.existsSync(x));
  const t = f ? fs.readFileSync(f, 'utf8') : '', m = t.match(/\n\s*vision: \{[\s\S]*?\n\s*sound: \{([^}]*)\}/), h = t.match(/\n\s*vision: \{[\s\S]*?heart: \{([^}]*)\}[\s\S]*?\n\s*sound: \{/);
  const q = (src, key) => { const r = (src || '').match(new RegExp(key + ": \\[?'(\\w+)'")); return r ? r[1] : null; };
  DECL[ch] = { on: q(m && m[1], 'on'), off: q(m && m[1], 'off'), bed: q(m && m[1], 'bed'), music: q(m && m[1], 'music'),
               heart: q(h && h[1], 'sound'), bpm: h ? +((h[1].match(/bpm: (\d+)/) || [])[1] || 0) : 0 };
}
console.log('declared:', JSON.stringify(DECL));
/* the phase each chapter's eye is first his in (a chapter booted fresh lands in its first: where that holds the eye, a later one) */
const PHASE = { e4c4: 'sight', e4c5: 'hunt', e5c4: 'in' };
const LIMIT = +(process.env.LIMIT || 1500) * 1000;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const b = await chromium.launch({ ...LAUNCH, args: [...LAUNCH.args, '--autoplay-policy=no-user-gesture-required'] });
const outF = `${OUT}/out.jsonl`;
for (const ch of CHS) {
  const t0 = Date.now(); const row = { ch };
  /* (INPUT=key: a desktop pressing V. On this box's frame or two a second, a phone's tap on the eye is pressed as the finger
     comes down and its click, arriving past the engine's 900 ms guard (timed when the handler ran, not by the event's own
     stamp), presses it again: the eye opened and shut in one tap in five chapters of the first run. Measured and listed) */
  const KEY = process.env.INPUT === 'key';
  const ctx = await b.newContext(KEY ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await ctx.addInitScript(() => {
    window.__srcLog = [];
    const st = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...a) { try { window.__srcLog.push({ t: performance.now(), dur: this.buffer ? +this.buffer.duration.toFixed(3) : null, loop: !!this.loop }); } catch (e) {} return st.apply(this, a); };
  });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  const run = async () => {
    await p.goto(PAGE + '?ch=' + ch, { waitUntil: 'load', timeout: 300000 });
    await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
    await p.evaluate(() => document.getElementById('startBtn').click());
    await toPlay(p, 1500000);
    await p.waitForFunction(() => { try { const s = window.__enc.stage; return (!s.ready || s.ready()) && window.__enc.getState() === 'play'; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
    if (PHASE[ch]) { await p.evaluate((ph) => { const s = window.__enc.stage; if (s.setPhase) s.setPhase(ph); }, PHASE[ch]); await frames(8); }
    await p.evaluate(() => { const E = window.__enc; E.setMuted(false); const a = E.actx && E.actx(); if (a && a.state !== 'running') a.resume(); });
    /* the chapter's own sounds decoded before the eye is touched (a first play is tested on a fresh load: v10.2) */
    await p.waitForFunction(() => { const P = window.__enc.pack(); return P && P.loaded && P.decoded > 20; }, null, { timeout: 300000, polling: 500 }).catch(() => {});
    await sleep(4000);
    const eye = async () => { if (KEY) { await p.keyboard.press('KeyV'); return true; }
      const r = await p.evaluate(() => { const e = document.getElementById('visionBtn'); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : null; });
      if (!r) return false; await p.touchscreen.tap(r.x, r.y); return true; };
    const read = () => p.evaluate(() => { const E = window.__enc, v = E.vision ? E.vision() : E.kit.vision(), P = E.pack(), pu = E.pulse ? E.pulse() : null;
      const vb = document.getElementById('visionBtn'), fill = vb && vb.querySelector('.strainRing .srFill'), ring = vb && vb.classList.contains('strain') ? { hot: vb.classList.contains('strainHot'), off: fill ? getComputedStyle(fill).strokeDashoffset : null } : null;
      return { v, loops: Object.fromEntries(Object.entries(P.loops || {}).filter(([k]) => /vis|heart/i.test(k))), bpm: pu ? pu.bpm : null,
               audio: E.audio().ctxState, muted: E.audio().muted, eyeShown: !!document.getElementById('visionBtn')?.offsetWidth,
               ring, state: E.getState(), phase: E.stage.info ? E.stage.info().phase : null }; });
    row.before = await read();
    const mark0 = await p.evaluate(() => performance.now());
    row.tapOpen = await eye();
    await sleep(1600);
    row.open = await read();
    row.openSrc = await p.evaluate((m) => window.__srcLog.filter(s => s.t >= m).map(s => s.dur + (s.loop ? 'L' : '')), mark0);
    await sleep(2400);
    row.held = await read();
    await frames(2); const f = `${OUT}/${ch}-vision-open.png`; await p.screenshot({ path: f, timeout: 240000 }); row.pic = f;
    const mark1 = await p.evaluate(() => performance.now());
    row.tapShut = await eye();
    await sleep(1600);
    row.shut = await read();
    row.shutSrc = await p.evaluate((m) => window.__srcLog.filter(s => s.t >= m).map(s => s.dur + (s.loop ? 'L' : '')), mark1);
  };
  try { await Promise.race([run(), new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in ' + LIMIT / 1000 + ' s')), LIMIT))]); }
  catch (e) { row.error = String(e.message || e).slice(0, 300); }
  row.errs = errs.slice(0, 6); row.secs = Math.round((Date.now() - t0) / 1000);
  /* the verdict, from what was measured: an open and a close sound each started (a 2.0 to 2.1 s buffer), the wave out and
     home, frames drawn through the vision */
  const has = (L, lo, hi) => (L || []).some(s => { const d = parseFloat(s); return d >= lo && d <= hi; });
  const D = DECL[ch] || {}, L = (row.held && row.held.loops) || {};
  row.decl = D;
  row.verdict = { openSound: has(row.openSrc, 2.0, 2.1), shutSound: has(row.shutSrc, 2.0, 2.1),
                  bed: D.bed ? (L[D.bed] || 0) > 0.05 : 'NONE DECLARED', music: D.music ? (L[D.music] || 0) > 0.05 : 'NONE DECLARED',
                  heart: D.heart ? !!(row.held && row.held.bpm >= D.bpm - 15) : 'NONE DECLARED',
                  bedOffAfter: D.bed ? (((row.shut && row.shut.loops) || {})[D.bed] || 0) < ((L[D.bed] || 0)) : 'NONE DECLARED',
                  opened: !!(row.open && row.open.v && row.open.v.on), wave: !!(row.held && row.held.v && row.open && row.open.v && row.held.v.r > row.open.v.r),
                  drawn: !!(row.held && row.held.v && row.open && row.open.v && row.held.v.drawn > row.open.v.drawn),
                  closed: !!(row.shut && row.shut.v && !row.shut.v.on) };
  fs.appendFileSync(outF, JSON.stringify(row) + '\n');
  console.log(ch, JSON.stringify(row.verdict), row.error || '', 'open:', (row.openSrc || []).join(' '), '| shut:', (row.shutSrc || []).join(' '), '| bpm', row.held && row.held.bpm, '| loops', JSON.stringify(row.held && row.held.loops));
  await ctx.close();
}
await Promise.race([b.close(), new Promise(r => setTimeout(r, 10000))]);
process.exit(0);
