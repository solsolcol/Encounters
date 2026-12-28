/* v33.0 (R31 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026, Chad: "episode 5 chapter 4, the spirit vision is missing its music and
   sound effects again ... why did it break again? does it also break all other chapters that have spirit vision?").
   SPIRIT VISION AFTER ARRIVING FROM ANOTHER CHAPTER. visionall.mjs boots each chapter fresh (?ch=), which is not how a player
   arrives: he comes in from the chapter before, through the engine's own change of chapter (the selector's startChapter, and
   natural progression's setChapter, both run kitReset). Here each pair A>B is played that way: the game opened as a player
   who has reached every chapter, A started from the title as the selector starts it, played, then B started from A's play;
   in B the eye is opened by its key and what really sounds is read (every AudioBufferSourceNode.start, its buffer's length),
   with the loops the engine asks for (pack().loops) and the heart's rate, against B's OWN declaration read from its source.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PAIRS=e5c3>e5c4,...] [OUT=dir] sh tools/bslot.sh node tools/probes/visionadvance.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/visionadvance'; fs.mkdirSync(OUT, { recursive: true });
const PAIRS = (process.env.PAIRS || 'e5c3>e5c4,e4c4>e4c5,e4c5>e5c1,e5c1>e5c2,e5c2>e5c3,e5c4>e5c5').split(',').filter(Boolean).map(s => s.split('>'));
const PHASE = { e4c4: 'sight', e4c5: 'hunt', e5c4: 'in' };
const LIMIT = +(process.env.LIMIT || 2400) * 1000;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
/* each chapter's own declaration, read from its source */
function declOf(ch) {
  const f = ['src/chapters/' + ch + '.js', ...['e2', 'e3', 'e4', 'e5'].map(e => `src/chapters/${e}/${ch}.js`)].find(x => fs.existsSync(x));
  const t = f ? fs.readFileSync(f, 'utf8') : '', m = t.match(/\n\s*vision: \{[\s\S]*?\n\s*sound: \{([^}]*)\}/), h = t.match(/\n\s*vision: \{[\s\S]*?heart: \{([^}]*)\}[\s\S]*?\n\s*sound: \{/);
  const q = (src, key) => { const r = (src || '').match(new RegExp(key + ": \\[?'(\\w+)'")); return r ? r[1] : null; };
  return { on: q(m && m[1], 'on'), off: q(m && m[1], 'off'), bed: q(m && m[1], 'bed'), music: q(m && m[1], 'music'),
           heart: q(h && h[1], 'sound'), bpm: h ? +((h[1].match(/bpm: (\d+)/) || [])[1] || 0) : 0 };
}
const b = await chromium.launch({ ...LAUNCH, args: [...LAUNCH.args, '--autoplay-policy=no-user-gesture-required'] });
const outF = `${OUT}/out.jsonl`;
for (const [A, B] of PAIRS) {
  const t0 = Date.now(), row = { pair: A + '>' + B, declA: declOf(A), declB: declOf(B) };
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(() => {
    try { if (!localStorage.getItem('mz.encounters.progress')) localStorage.setItem('mz.encounters.progress', JSON.stringify({ reached: 'e5c5', t: Date.now() })); } catch (e) {}
    window.__srcLog = [];
    const st = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...a) { try { window.__srcLog.push({ t: performance.now(), dur: this.buffer ? +this.buffer.duration.toFixed(3) : null, loop: !!this.loop }); } catch (e) {} return st.apply(this, a); };
  });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  const inPlay = (ch) => p.waitForFunction((ch) => { try { const E = window.__enc, s = E.stage; return E.chapterKey && E.chapterKey() === ch && (!s.ready || s.ready()) && E.getState() === 'play'; } catch { return false; } }, ch, { timeout: 900000, polling: 300 });
  const go = async (ch) => {
    const ok = await p.evaluate((ch) => window.__enc.startChapter(ch), ch);
    if (!ok) throw new Error('startChapter refused ' + ch);
    await p.waitForFunction(() => { const s = window.__enc.getState(); return s === 'cine' || s === 'play' || s === 'chapter'; }, null, { timeout: 300000, polling: 300 });
    await toPlay(p, 1500000);
    await inPlay(ch);
    if (PHASE[ch]) { await p.evaluate((ph) => { const s = window.__enc.stage; if (s.setPhase) s.setPhase(ph); }, PHASE[ch]); await frames(8); }
  };
  const run = async () => {
    await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 });
    await p.waitForFunction(() => !!window.__enc && window.__enc.getState() === 'title', null, { timeout: 300000, polling: 300 });
    row.hasChapterKey = await p.evaluate(() => typeof window.__enc.chapterKey === 'function');
    await go(A); row.inA = true;
    await sleep(3000);
    await go(B); row.inB = true;
    await p.evaluate(() => { const E = window.__enc; E.setMuted(false); const a = E.actx && E.actx(); if (a && a.state !== 'running') a.resume(); });
    await p.waitForFunction(() => { const P = window.__enc.pack(); return P && P.loaded && P.decoded > 20; }, null, { timeout: 300000, polling: 500 }).catch(() => {});
    await sleep(4000);
    const read = () => p.evaluate(() => { const E = window.__enc, P = E.pack(), pu = E.pulse ? E.pulse() : null, v = E.kit.vision();
      return { v, loops: Object.fromEntries(Object.entries(P.loops || {}).filter(([k]) => /vis|heart/i.test(k))), bpm: pu ? pu.bpm : null,
               ch: E.chapterKey ? E.chapterKey() : null, state: E.getState() }; });
    row.before = await read();
    const m0 = await p.evaluate(() => performance.now());
    await p.keyboard.press('KeyV');
    await sleep(2400);
    row.open = await read();
    row.openSrc = await p.evaluate((m) => window.__srcLog.filter(s => s.t >= m).map(s => s.dur + (s.loop ? 'L' : '')), m0);
    await frames(2); await p.screenshot({ path: `${OUT}/${A}-${B}-open.png`, timeout: 240000 });
    const m1 = await p.evaluate(() => performance.now());
    await p.keyboard.press('KeyV');
    await sleep(2000);
    row.shutSrc = await p.evaluate((m) => window.__srcLog.filter(s => s.t >= m).map(s => s.dur + (s.loop ? 'L' : '')), m1);
  };
  try { await Promise.race([run(), new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in ' + LIMIT / 1000 + ' s')), LIMIT))]); }
  catch (e) { row.error = String(e.message || e).slice(0, 300); }
  row.errs = errs.slice(0, 6); row.secs = Math.round((Date.now() - t0) / 1000);
  const D = row.declB, L = (row.open && row.open.loops) || {}, has = (S, lo, hi) => (S || []).some(s => { const d = parseFloat(s); return d >= lo && d <= hi; });
  row.verdict = { inB: !!row.inB, opened: !!(row.open && row.open.v && row.open.v.on), openSound: has(row.openSrc, 1.9, 2.2), shutSound: has(row.shutSrc, 1.9, 2.2),
                  bed: D.bed ? (L[D.bed] || 0) > 0.05 : 'none declared', music: D.music ? (L[D.music] || 0) > 0.05 : 'none declared',
                  heart: D.heart ? !!(row.open && row.open.bpm >= D.bpm - 15) : 'none declared',
                  notA: Object.keys(L).filter(k => (L[k] || 0) > 0.05 && k !== D.bed && k !== D.music && /vis/.test(k)) };
  fs.appendFileSync(outF, JSON.stringify(row) + '\n');
  console.log(row.pair, JSON.stringify(row.verdict), row.error || '', '| open:', (row.openSrc || []).join(' '), '| shut:', (row.shutSrc || []).join(' '), '| loops', JSON.stringify(L), '| bpm', row.open && row.open.bpm);
  await ctx.close();
}
await Promise.race([b.close(), new Promise(r => setTimeout(r, 10000))]);
process.exit(0);
