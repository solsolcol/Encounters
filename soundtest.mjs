/* The music, the sound button, and the credits panel.

   Launched without any autoplay override, so what is measured is what a real
   visitor gets: nothing may make a sound until the page has been touched.   */
import { chromium, devices } from 'playwright';
import { LAUNCH, PAGE, toPlay } from './testlib.mjs';
const b = await chromium.launch(LAUNCH);

for (const [label, opts] of [['desktop', { viewport: { width: 520, height: 380 } }],
                             ['phone', devices['iPhone 13']]]) {
const ctx = await b.newContext(opts); const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
// the page is 4.5 MB and two of these run at once on a two-core box;
// the default 30 s navigation timeout is not enough for that
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(60000);
await p.goto(PAGE); await p.waitForTimeout(5000);
const out = {};
const audio = () => p.evaluate(() => window.__enc.audio());
const shown = id => p.$eval('#' + id, e => !e.classList.contains('hide'));

// how it starts, before anyone has touched anything
const a0 = await audio();
out.startsMuted = a0.muted;
out.trackDecoded = a0.decoded && a0.seconds > 100;
out.buttonShowsMuted = await p.$eval('#mute', e => e.classList.contains('muted'));
out.mutedMatchesButton = out.startsMuted === out.buttonShowsMuted;

// the button toggles, and the gain follows
await p.click('#mute'); await p.waitForTimeout(900);
const a1 = await audio();
out.afterOneTap = { muted: a1.muted, gain: a1.gain, playing: a1.playing };
await p.click('#mute'); await p.waitForTimeout(900);
const a2 = await audio();
out.afterTwoTaps = { muted: a2.muted, gain: a2.gain };
out.gainFollowsMute = (a1.muted ? a1.gain < 0.02 : a1.gain > 0.2)
                   && (a2.muted ? a2.gain < 0.02 : a2.gain > 0.2);

// and the choice survives a reload
const wanted = !a0.muted;                       // we toggled twice: back to start
await p.click('#mute'); await p.waitForTimeout(500);
await p.reload(); await p.waitForTimeout(5000);
out.remembersAcrossReload = (await audio()).muted === wanted;

// the button is reachable on every screen
out.buttonOnTitle = await p.isVisible('#mute');
await p.click('#startBtn');
await p.waitForTimeout(1200);
out.buttonOnChapterCard = await p.isVisible('#mute');
await toPlay(p);                 // v6.4: through the film, the card, into play
out.buttonInPlay = await p.isVisible('#mute');
// his own line, three seconds after the world is his: heard when the sound is
// on, suppressed entirely when it is muted. (By this point the mute state is
// the OPPOSITE of the device default — the reload test above flipped it — so
// the desktop leg checks the line plays and the phone leg checks it doesn't.)
await p.waitForTimeout(5200);
const v = await p.evaluate(() => window.__enc.voice());
out.voice = v;
out.voiceDecoded = v.decoded && v.dur > 3.5 && v.dur < 5.5;   // the James line
out.voiceObeysMute = (await audio()).muted ? !v.played : v.played;
// the v2.3 sound pack: loaded in both builds, lazily decoded, loops driven
const pk = await p.evaluate(() => window.__enc.pack());
out.packLoaded = pk.loaded && pk.names >= 30;
// v4.2: the pack is split, and a chapter-1 player must be carrying only the
// shared pack and chapter 1's own — pulling ch2's or ch3's here would mean
// the split silently stopped splitting, which costs a download and nothing
// else, so nothing louder than this would ever notice.
out.packFormat = pk.format;
out.packFormatKnown = pk.format === 'opus' || pk.format === 'mp3';
out.packScopedToThisChapter = Array.isArray(pk.packs) && pk.packs.length <= 2
  && !pk.packs.some(k => /_ch[23]$/.test(k));
for (const k of ['packFormatKnown', 'packScopedToThisChapter'])
  if (out[k] !== true) errs.push(`ERR sound promise broken: ${k}`);
out.packLoopsDriven = pk.loops && typeof pk.loops.amb === 'number' && pk.loops.amb > 0;
/* v34.0 (24 Dec 2026, found by the exam in every older chapter it played): A SHORT SOUND ASKED FOR BEFORE IT IS UNPACKED.
   Asked for once, it is heard once, a moment late and never later than 350 ms; where a synthetic one answers for it, only
   that is heard; asked again by the clock, every tenth of a second, until it is there, it is heard once. The world's own
   frames stand still while this is asked (on a machine with no graphics chip one frame is longer than the moment meant);
   what is counted is what really began, by its length. Only the leg whose sound is on can be asked */
if (!(await audio()).muted) {
  const r = out.late = await p.evaluate(async () => {
    const E = window.__enc, wait = (ms) => new Promise(r => setTimeout(r, ms)), raf0 = window.requestAnimationFrame, seen = new Map(), kept = [];
    let still = false;
    window.requestAnimationFrame = (f) => { const n = (seen.get(f) || 0) + 1; seen.set(f, n);
      if (!still) return raf0.call(window, f);
      if (n > 2) { kept.push(f); return 0; }                          // a loop's own next frame: kept for afterwards
      return setTimeout(() => f(performance.now()), 16); };
    for (let i = 0; i < 300 && ![...seen.values()].some(n => n > 2); i++) await wait(200);
    still = true; await wait(400);
    const B = [], S = AudioBufferSourceNode.prototype, O = OscillatorNode.prototype, s0 = S.start, o0 = O.start; let osc = 0;
    S.start = function (...a) { B.push([performance.now(), this.buffer ? this.buffer.duration : 0, this.playbackRate ? this.playbackRate.value : 1]); return s0.apply(this, a); };
    O.start = function (...a) { osc++; return o0.apply(this, a); };
    const cold = (L) => L.find(n => !E.sndHas(n)), long = (n) => { const s = E.snd(n, 0.0001), d = s ? s.buffer.duration : -1; if (s) s.stop(); return d; };
    const began = (n, t, to) => { const L = B.filter(q => q[0] >= t && q[0] <= to), d = long(n); return L.filter(q => Math.abs(q[1] - d) < 1e-6).map(q => Math.round(q[0] - t)); };
    const r = {};
    { const n = cold(['beattick', 'beatmiss', 'matchbad', 'beathit']), t = performance.now(), at = !!E.snd(n, 0.01); await wait(900); r.once = { n, at, began: began(n, t, performance.now()) }; }
    { const k = cold(['clang', 'whoosh', 'chime']), t = performance.now(), o = osc, b = B.length; E.sting(k, 0.01); await wait(900); const other = osc - o + B.length - b; r.synthetic = { n: k, began: began(k, t, performance.now()), other }; }
    { const n = cold(['matchok', 'matchdone', 'beatperfect']), t = performance.now(); let asks = 0, s = null; while (asks < 9 && !s) { asks++; s = E.snd(n, 0.01); if (!s) await wait(100); } await wait(700); r.again = { n, asks, began: began(n, t, performance.now()) }; }
    /* A LINE, ASKED AS EVERY CHAPTER ASKS FOR ONE (sayLine: once, and again on the first frame 0.2 s later by its own clock), is said once; a sound that is no voice, asked again that much later, is another blow, and sounds */
    const frame = () => new Promise(q => setTimeout(q, 16));
    { const n = cold(['vscare1', 'vscare2', 'vscare3', 'vscare4', 'vgasp', 'vghost', 'vscoff', 'vpant']), t = performance.now(); let at = E.snd(n, 0.01) ? 0 : null, next = 200; while (at === null && performance.now() - t < 4000) { await frame(); if (performance.now() - t >= next) { if (E.snd(n, 0.01)) at = Math.round(performance.now() - t); else next = performance.now() - t + 200; } } await wait(700); r.line = { n, at, began: began(n, t, performance.now()) }; }
    { const n = cold(['paper', 'matchbad', 'beathit', 'beatmiss', 'matchdone']), t = performance.now(), mine = q => q[0] >= t && Math.abs(q[2] - 1.003) < 1e-4; let at = !!E.snd(n, 0.01, 1.003), first = []; while (!at && !first.length && performance.now() - t < 900) { await frame(); first = B.filter(mine); }      /* (known by a pace of its own: another sound that began in the same moment was taken for it, 28 Dec 2026, and the second blow came a tenth of a second after the first, which is no second blow) */ const t1 = first.length ? first[0][0] : t; while (performance.now() < Math.max(t + 200, t1 + 180)) await frame(); const two = !!E.snd(n, 0.01, 1.003); await wait(500); r.blows = { n, at, two, began: began(n, t, performance.now()), t1: Math.round(t1 - t) }; }
    S.start = s0; O.start = o0; still = false; window.requestAnimationFrame = raf0; for (const f of kept) raf0.call(window, f);
    return r;
  });
  if (!(r.once.n && !r.once.at && r.once.began.length === 1 && r.once.began[0] <= 350)) errs.push('ERR a sound asked for before it was unpacked was not heard once, within 350 ms: ' + JSON.stringify(r.once));
  if (!(r.synthetic.n && r.synthetic.began.length === 0 && r.synthetic.other > 0)) errs.push('ERR a sound a synthetic one answers for was heard as well: ' + JSON.stringify(r.synthetic));
  if (!(r.again.n && r.again.began.length === 1)) errs.push('ERR a sound asked for again until it was there was not heard once: ' + JSON.stringify(r.again));
  if (!(r.line.n && r.line.began.length === 1)) errs.push('ERR a line asked for as a chapter asks, once and again after 0.2 s, was not said once: ' + JSON.stringify(r.line));
  if (!(r.blows.n && r.blows.began.length === 2)) errs.push('ERR a sound that is no voice, asked for twice a fifth of a second apart, was not heard twice: ' + JSON.stringify(r.blows));
}
await p.evaluate(() => { const e = window.__enc;
  e.yaw.position.set(-1, 1.62, -3.6);
  e.yaw.rotation.y = Math.atan2(-(e.PILE_POS.x + 1), -(e.PILE_POS.z + 3.6));
  e.yaw.updateMatrixWorld(true); });
await p.waitForTimeout(2500);
await p.evaluate(() => window.__enc.interactPile()); await p.waitForTimeout(1500);
out.decisionOpen = await shown('decide');
// clickable, not merely present: the panel must not be sitting on top of it
await p.click('#mute', { timeout: 8000 }).then(() => out.buttonClickableOverPanel = true)
                                        .catch(() => out.buttonClickableOverPanel = false);
// and Step back is still reachable underneath it
await p.click('#stepBack', { timeout: 8000 }).then(() => out.stepBackStillReachable = true)
                                             .catch(() => out.stepBackStillReachable = false);

// credits
await p.reload(); await p.waitForTimeout(5000);
out.creditsClosedAtFirst = !(await shown('credits'));
await p.click('#creditsLink'); await p.waitForTimeout(600);
out.creditsOpen = await shown('credits');
out.attributions = await p.$$eval('#credits .credList li', els => els.map(e => ({
  what: e.querySelector('.credWhat').textContent.trim(),
  href: e.querySelector('a').getAttribute('href') })));
await p.click('#credClose'); await p.waitForTimeout(600);
out.closesOnX = !(await shown('credits'));
await p.click('#creditsLink'); await p.waitForTimeout(600);
await p.mouse.click(6, 6);                       // the backdrop, clear of the card
await p.waitForTimeout(600);
out.closesOnBackdrop = !(await shown('credits'));

console.log(label.padEnd(8), JSON.stringify(out));
console.log('   errors:', errs.length ? errs : 'none');
await ctx.close();
}
await b.close();
