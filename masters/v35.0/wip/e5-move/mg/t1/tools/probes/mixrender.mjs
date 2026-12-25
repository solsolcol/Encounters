// v31.0 (R58: "The background music is all too soft") · THE MIX OF A CHAPTER'S FILMS, RENDERED AS THE GAME PLAYS IT.
// What it answers: is the music heard (its level with nobody speaking), does every line stay clear of it ("speech keeps
// 10-15 dB over the mix through the duck", CLAUDE.md's Sound), and does anything clip (v23.1: "keep summed peaks under
// full scale"). How: voicescan.mjs walks each film with a stub language and lists every sfx cue (at, kind, vol) and every
// sfxFade; here each cue is played into an OfflineAudioContext as main.js plays it: the kind's STING_SAMPLE row (its
// sample, its volume times the cue's), the voice by its bus (outFor: Zavier's and the boy's through the boost, the
// compressor and the limiter of voiceBus; the cast at 1; the whispers at WHISPER_GAIN), everything else through the
// background bus, which dips to BG_DUCK while any voice sounds (120 ms down, 450 ms back: duckSync), and each sfxFade
// ramps that kind's sources to silence. Two renders a film (the voices, the background), read in 100 ms windows through a
// phone's band (two 150 Hz high-passes: a phone speaker plays almost nothing under it, v10.4).
// Printed per film: the background with nobody speaking (median, loudest tenth), the voices over the background while
// one speaks (median, the worst tenth, the share of speaking windows under 10 dB), the peak of the sum and any sample
// over full scale.
// ITS BLIND SPOTS: a chapter's beds under a film that its own frame sets (not cues) are not in the render; a voice's 6 ms
// edges (voiceEdges) are a constant gain here; Chromium's compressor is the same code the game runs, so the bus is exact.
//   CH=e5c3 [FILM=ending D] [GAIN=u53mendD=+6,u53dread=+4] node tools/probes/mixrender.mjs
//   (GAIN: dB added to a cue kind's volume, to try levels before making them; CHFILE as voicescan's)
import { readFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { DIR } from '../../testlib.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const CH = process.env.CH || 'e5c3';
/* (v33.0, CP8.4) CUES=<file>: a cue list written by hand in voicescan's shape ({ label: { cues: [{ at, kind, vol }], fades: [], dur } }),
   for what voicescan cannot list: a chapter's beds that its own frame sets under a film (e5c5's exchange: bedsFilm), and a line
   a film plays without a caption (e5c5's Thevada, the stage's tv) */
const tmp = mkdtempSync(join(tmpdir(), 'mixr_')), cuesFile = process.env.CUES || join(tmp, 'cues.json');
if (!process.env.CUES) {
  try { execFileSync('node', [join(DIR, 'tools', 'probes', 'voicescan.mjs')], { env: { ...process.env, CH, OUT: cuesFile }, stdio: 'ignore' }); }
  catch { /* (an overlap exits 1: the list is written all the same) */ }
}
const films = JSON.parse(readFileSync(cuesFile, 'utf8'));
const mainJs = readFileSync(join(DIR, 'src', 'main.js'), 'utf8');
const rowOf = k => { const m = mainJs.match(new RegExp('\\b' + k + ":\\s*\\['([a-zA-Z0-9_]+)',\\s*([0-9.]+)\\]")); return m ? [m[1], +m[2]] : [k, 1]; };
const setOf = n => { const i = mainJs.indexOf('const ' + n + ' = new Set(['); if (i < 0) throw new Error('no set ' + n); const j = mainJs.indexOf(']);', i); return new Set((mainJs.slice(i, j).match(/'[A-Za-z0-9_]+'/g) || []).map(s => s.slice(1, -1))); };
const ADULT = new Set([...setOf('ADULT_TAKES'), ...setOf('JAMES_TAKES'), ...setOf('TEEN_TAKES')]), CAST = setOf('CAST_TAKES'), WHISP = setOf('WHISPER_TAKES');
const num = re => { const m = mainJs.match(re); if (!m) throw new Error('main.js moved: ' + re); return +m[1]; };
const BG_DUCK = num(/const BG_DUCK = ([0-9.]+)/), BOOST = num(/const VOICE_BOOST = ([0-9.]+)/), WG = num(/const WHISPER_GAIN = ([0-9.]+)/);
const VOICES = new Set([...readFileSync(join(DIR, 'src', 'voicelines.js'), 'utf8').matchAll(/\bid:\s*"([^"]+)"/g)].map(m => m[1]));
const isVoice = k => VOICES.has(k) || (/tel$/.test(k) && VOICES.has(k.slice(0, -3)));
const busOf = s => WHISP.has(s) ? 'whisper' : ADULT.has(s) ? 'adult' : CAST.has(s) ? 'cast' : 'bg';
/* a row's kind, from its comment (`// music, 60.01 s`, `// mbed`, `// bed`, `// fx`, `// copy`, `// loop`): the effects
   (fx, copy, loop) are each held against the music (music, mbed) sounding when they are loudest */
const rowKind = smp => { const m = mainJs.match(new RegExp('^  ' + smp + ":\\s*\\['[a-zA-Z0-9_]+',\\s*[0-9.]+\\],\\s*//\\s*([a-z]+)", 'm')); return m ? m[1] : 'fx'; };
const GAIN = {}; for (const kv of (process.env.GAIN || '').split(',').filter(Boolean)) { const [k, v] = kv.split('='); GAIN[k] = +v; }
/* (v31.0, the 87th seam) the chapter's own mix, read from the chapter as voicescan reads it: its duck under a voice and its
   limiter on the master (DUCK= and LIMIT=0/1 try others) */
const ep = CH.match(/^e(\d+)c/), chFile = process.env.CHFILE || (ep ? join(DIR, 'src', 'chapters', 'e' + ep[1], CH + '.js') : join(DIR, 'src', 'chapters', CH + '.js'));
globalThis.window = { __CHAPTERS__: undefined }; try { (0, eval)(readFileSync(chFile, 'utf8')); } catch {}
const chMix = ((globalThis.window.__CHAPTERS__ || {})[CH] || {}).mix || {};
const DUCK = process.env.DUCK ? +process.env.DUCK : Number.isFinite(chMix.duck) ? chMix.duck : BG_DUCK;
const LIMIT = process.env.LIMIT ? process.env.LIMIT === '1' : !!chMix.limit;
const LIM = { pre: num(/const MIX_LIM_PRE = ([0-9.]+)/) };
console.log(`${CH}: the duck under a voice ${DUCK} (${(20 * Math.log10(DUCK)).toFixed(1)} dB), ${LIMIT ? 'a limiter on the master' : 'no limiter'}${Object.keys(GAIN).length ? ', tried: ' + process.env.GAIN : ''}`);
const pick = process.env.FILM ? new Set(process.env.FILM.split(',')) : null;
const BEDTRACK = process.env.BEDS ? JSON.parse(readFileSync(process.env.BEDS, 'utf8')) : null;
const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const p = await b.newPage(); await p.setContent('<html><body></body></html>');
await p.evaluate(() => { window.__bufs = {}; });
const loaded = new Set();
let worst = 0, clips = 0;
for (const [label, f] of Object.entries(films)) {
  if (pick && !pick.has(label)) continue;
  const cues = [];
  for (const q of f.cues) {
    const [smp, rv] = rowOf(q.kind), g = q.vol * rv * Math.pow(10, (GAIN[q.kind] || GAIN[smp] || 0) / 20);
    cues.push({ at: q.at, kind: q.kind, smp, vol: g, voice: isVoice(smp), bus: busOf(smp), rk: rowKind(smp) });
    if (!loaded.has(smp)) {
      loaded.add(smp);
      let b64 = null; try { b64 = readFileSync(join(DIR, 'assets', 'audio-opus', smp + '.ogg')).toString('base64'); } catch {}
      if (b64) await p.evaluate(async ({ smp, b64 }) => {
        const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer;
        window.__bufs[smp] = await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(bytes);
      }, { smp, b64 });
    }
  }
  /* (v33.0, CP8.4) BEDS=<file>: what a chapter's own frame sets under a film (e5c5's bedsFilm), as tools/probes/bedtrack.mjs
     read it from the film's clock: { label: { sample: [[t, gain], ...] } }. Each is looped from the film's start on the
     background bus (so it takes the duck) with its gain moved from point to point, as the chapter's frame moves it */
  const bedsIn = BEDTRACK && BEDTRACK[label] ? Object.entries(BEDTRACK[label]).map(([smp, pts]) => ({ smp, pts, rk: rowKind(smp) })) : [];
  for (const bd of bedsIn) if (!loaded.has(bd.smp)) {
    loaded.add(bd.smp);
    let b64 = null; try { b64 = readFileSync(join(DIR, 'assets', 'audio-opus', bd.smp + '.ogg')).toString('base64'); } catch {}
    if (b64) await p.evaluate(async ({ smp, b64 }) => {
      const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer;
      window.__bufs[smp] = await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(bytes);
    }, { smp: bd.smp, b64 });
  }
  const r = await p.evaluate(async ({ cues, fades, dur, BG_DUCK, BOOST, WG, LIMIT, PRE, beds }) => {
    const SR = 48000, N = Math.ceil((dur + 1) * SR);
    const lenOf = q => (window.__bufs[q.smp] ? window.__bufs[q.smp].duration : 0);
    /* the duck: the voices' spans, merged; 0.40 within 120 ms of the first, back to 1 over 450 ms after the last */
    const spans = cues.filter(q => q.voice && window.__bufs[q.smp]).map(q => [Math.max(0, q.at), Math.max(0, q.at) + lenOf(q)]).sort((a, c) => a[0] - c[0]);
    const merged = []; for (const s of spans) { if (merged.length && s[0] <= merged[merged.length - 1][1]) merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], s[1]); else merged.push(s.slice()); }
    /* the duck as duckSync makes it, sampled every millisecond: at each change of "anyone speaking" the gain ramps from
       wherever it is to the floor in 120 ms or back to 1 in 450 ms (cancelScheduledValues first: a ramp under way is
       taken from where it has got to, never jumped) */
    const duckCurve = new Float32Array(Math.ceil((dur + 1) * 1000));
    { const ev = []; for (const [a, e] of merged) { ev.push([a, BG_DUCK, 0.12]); ev.push([e, 1, 0.45]); }
      let ts = 0, v0 = 1, tgt = 1, d = 0.001, k = 0;
      const val = t => (t >= ts + d ? tgt : v0 + (tgt - v0) * (t - ts) / d);
      for (let i = 0; i < duckCurve.length; i++) {
        const t = i / 1000;
        while (k < ev.length && ev[k][0] <= t) { const nv = val(ev[k][0]); ts = ev[k][0]; v0 = nv; tgt = ev[k][1]; d = ev[k][2]; k++; }
        duckCurve[i] = val(t);
      } }
    async function render(which) {
      const ctx = new OfflineAudioContext(2, N, SR);
      /* the master: everything into one sum, through the chapter's limiter where it declares one (main.js mixSync) */
      let dest = ctx.destination;
      if (which === 'all') {
        dest = ctx.createGain();
        if (LIMIT) {
          const pre = ctx.createGain(); pre.gain.value = PRE;
          const c = ctx.createDynamicsCompressor(); c.threshold.value = -2; c.knee.value = 0; c.ratio.value = 20; c.attack.value = 0.001; c.release.value = 0.1;
          dest.connect(pre); pre.connect(c); c.connect(ctx.destination);
        } else dest.connect(ctx.destination);
      }
      const bg = ctx.createGain(); bg.connect(dest);
      if (which !== 'music') bg.gain.setValueCurveAtTime(duckCurve, 0, duckCurve.length / 1000); else bg.gain.value = 1;
      let vb = null;
      const voiceIn = bus => {
        if (bus === 'adult') {
          if (!vb) {
            vb = ctx.createGain(); vb.gain.value = BOOST;
            const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.25;
            const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.05;
            vb.connect(comp); comp.connect(lim); lim.connect(dest);
          }
          return vb;
        }
        if (bus === 'whisper') { const w = ctx.createGain(); w.gain.value = WG; w.connect(dest); return w; }
        return dest;
      };
      for (const q of cues) {
        const buf = window.__bufs[q.smp]; if (!buf) continue;
        const toVoice = q.bus !== 'bg';
        if (which === 'music' ? !(q.rk === 'music' || q.rk === 'mbed') : which !== 'all' && (which === 'voice') !== toVoice) continue;
        const s = ctx.createBufferSource(); s.buffer = buf; const g = ctx.createGain(); g.gain.setValueAtTime(q.vol, 0);
        const fd = fades.filter(x => x.kind === q.kind && x.t0 >= q.at - 1e-6).sort((x, y) => x.t0 - y.t0)[0];
        if (fd) { g.gain.setValueAtTime(q.vol, fd.t0); g.gain.linearRampToValueAtTime(0.0001, fd.t0 + Math.max(0.05, fd.t1 - fd.t0)); }
        s.connect(g); g.connect(toVoice ? voiceIn(q.bus) : bg); s.start(Math.max(0, q.at));   // (a cue before the film's start sounds at once)
      }
      if (which !== 'voice') for (const bd of beds) {
        const buf = window.__bufs[bd.smp]; if (!buf || !bd.pts.length) continue;
        if (which === 'music' && !(bd.rk === 'music' || bd.rk === 'mbed' || bd.rk === 'stem')) continue;
        const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const g = ctx.createGain();
        g.gain.setValueAtTime(bd.pts[0][1], 0);
        for (const [t, v] of bd.pts) g.gain.linearRampToValueAtTime(Math.max(0, v), Math.max(0, t));
        s.connect(g); g.connect(bg); s.start(0);
      }
      return ctx.startRendering();
    }
    const V = await render('voice'), B = await render('bg'), M = await render('music'), ALL = await render('all');
    /* a phone's band: two RBJ high-passes at 150 Hz, Q 0.7071, run on each channel */
    function hp(x) {
      const w0 = 2 * Math.PI * 150 / SR, al = Math.sin(w0) / (2 * 0.7071), c = Math.cos(w0), a0 = 1 + al;
      const b0 = (1 + c) / 2 / a0, b1 = -(1 + c) / a0, b2 = b0, a1 = -2 * c / a0, a2 = (1 - al) / a0;
      let y = x;
      for (let k = 0; k < 2; k++) { const o = new Float32Array(y.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < y.length; i++) { const v = y[i]; const r = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = r; o[i] = r; } y = o; }
      return y;
    }
    const vl = hp(V.getChannelData(0)), vr = hp(V.getChannelData(1)), bl = hp(B.getChannelData(0)), br = hp(B.getChannelData(1));
    const W = 4800, n = Math.floor(N / W), db = x => 10 * Math.log10(x + 1e-12);
    const sb = [], quiet = [], vw = new Float64Array(n), bw = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      let sv = 0, sbg = 0; for (let j = i * W; j < (i + 1) * W; j++) { sv += (vl[j] * vl[j] + vr[j] * vr[j]) / 2; sbg += (bl[j] * bl[j] + br[j] * br[j]) / 2; }
      const vd = db(sv / W), bd = db(sbg / W); vw[i] = sv / W; bw[i] = sbg / W;
      if (vd > -35) sb.push([vd - bd, i * 0.1]); else if (vd < -60 && i * 0.1 < dur) quiet.push(bd);
    }
    /* EACH LINE against what sounds under it (the measure a mixer uses): the line's level, the power mean of its 100 ms
       windows within 20 dB of its loudest (its words, not its tails), beside the background's over the same windows */
    const lines = [];
    for (const q of cues) {
      if (!q.voice || !window.__bufs[q.smp]) continue;
      const a = Math.max(0, Math.floor(Math.max(0, q.at) / 0.1)), e = Math.min(n, Math.ceil((Math.max(0, q.at) + lenOf(q)) / 0.1));
      let top = 0; for (let i = a; i < e; i++) top = Math.max(top, vw[i]);
      let sv = 0, sbg = 0, k = 0; for (let i = a; i < e; i++) if (vw[i] > top / 100) { sv += vw[i]; sbg += bw[i]; k++; }
      if (!k) continue;
      const L = { kind: q.kind, at: +q.at.toFixed(2), v: db(sv / k), b: db(sbg / k), d: db(sv / k) - db(sbg / k), under: [] };
      /* a line under 10 dB: what is under it, each background cue's own level over the line's words (phone band, its
         cue's volume, the duck), loudest first */
      if (L.d < 10) {
        const t0 = Math.max(0, q.at), t1 = t0 + lenOf(q);
        for (const o of cues) {
          if (o.bus !== 'bg' || !window.__bufs[o.smp]) continue;
          const a0 = Math.max(0, o.at), a1 = a0 + lenOf(o); if (a1 <= t0 || a0 >= t1) continue;
          const bf = window.__bufs[o.smp], x0 = hp(bf.getChannelData(0)), x1 = bf.numberOfChannels > 1 ? hp(bf.getChannelData(1)) : x0;
          const i0 = Math.max(0, Math.floor((t0 - a0) * SR)), i1 = Math.min(x0.length, Math.floor((t1 - a0) * SR));
          let sm = 0; for (let i = i0; i < i1; i++) sm += (x0[i] * x0[i] + x1[i] * x1[i]) / 2;
          L.under.push({ kind: o.kind, db: +(db(sm / Math.max(1, i1 - i0)) + 20 * Math.log10(o.vol * BG_DUCK + 1e-12)).toFixed(1) });
        }
        L.under.sort((x, y) => y.db - x.db); L.under = L.under.slice(0, 4);
      }
      lines.push(L);
    }
    /* the sum's peak, full band */
    const AL = ALL.getChannelData(0), AR = ALL.getChannelData(1);
    let pk = 0, over = 0, overAt = -1;
    for (let i = 0; i < N; i++) { const a = Math.abs(AL[i]), c = Math.abs(AR[i]), m = a > c ? a : c; if (m > pk) pk = m; if (m > 1) { over++; if (overAt < 0) overAt = i / SR; } }
    /* every effect against the music: its loudest 50 ms through a phone's band at its cue's volume, beside the music's
       level over the second around that moment (both under the same duck, so the duck leaves their distance as it is) */
    const ml = hp(M.getChannelData(0)), mr = hp(M.getChannelData(1)), fxs = [], seen = {};
    for (const q of cues) {
      if (!(q.rk === 'fx' || q.rk === 'copy' || q.rk === 'loop') || q.voice) continue;
      const buf = window.__bufs[q.smp]; if (!buf) continue;
      if (!seen[q.smp]) {
        const a = hp(buf.getChannelData(0)), c = buf.numberOfChannels > 1 ? hp(buf.getChannelData(1)) : a, h = 2400;
        const cs = new Float64Array(a.length + 1); for (let i = 0; i < a.length; i++) cs[i + 1] = cs[i] + (a[i] * a[i] + c[i] * c[i]) / 2;
        let best = 0, at = 0; for (let i = 0; i + h <= a.length; i += 240) { const v = (cs[i + h] - cs[i]) / h; if (v > best) { best = v; at = i; } }
        if (a.length < h) { best = cs[a.length] / Math.max(1, a.length); at = 0; }
        seen[q.smp] = { lv: db(best), off: (at + h / 2) / SR };
      }
      const e = seen[q.smp], t = Math.max(0, q.at) + e.off, i0 = Math.max(0, Math.floor((t - 0.5) * SR)), i1 = Math.min(N, Math.floor((t + 0.5) * SR));
      let sm = 0; for (let i = i0; i < i1; i++) sm += (ml[i] * ml[i] + mr[i] * mr[i]) / 2;
      const md = db(sm / Math.max(1, i1 - i0)), ed = e.lv + 20 * Math.log10(q.vol + 1e-12);
      fxs.push({ kind: q.kind, at: +q.at.toFixed(2), fx: +ed.toFixed(1), music: +md.toFixed(1), d: +(ed - md).toFixed(1) });
    }
    const pct = (arr, q) => { if (!arr.length) return NaN; const s = arr.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
    const sbs = sb.map(x => x[0]);
    const low = sb.filter(x => x[0] < 10).map(x => +x[1].toFixed(1));
    const ld = lines.map(x => x.d);
    /* (v33.0, PROFILE=1) the background, second by second (dBFS through a phone's band, its 100 ms windows averaged): where a
       film's music is quiet, not only how quiet its median is */
    const prof = []; for (let i = 0; i + 10 <= n; i += 10) { let a = 0; for (let j = i; j < i + 10; j++) a += bw[j]; prof.push(+db(a / 10).toFixed(1)); }
    /* (PROFILE=free) only the 100 ms windows with nobody speaking, second by second ('-' where someone speaks the whole second):
       the music as the player hears it between the lines, the measure the -19 to -21 band is about */
    const free = []; for (let i = 0; i + 10 <= n; i += 10) { let a = 0, m = 0; for (let j = i; j < i + 10; j++) if (db(vw[j]) < -60) { a += bw[j]; m++; } free.push(m ? +db(a / m).toFixed(1) : '-'); }
    return { prof, free, lines, lineMin: ld.length ? Math.min(...ld) : NaN, lineMed: pct(ld, 0.5), quietMed: pct(quiet, 0.5), quietP90: pct(quiet, 0.9), sbMed: pct(sbs, 0.5), sbP10: pct(sbs, 0.1), under10: sb.length ? low.length / sb.length : 0,
             lowAt: low.slice(0, 12), peak: 20 * Math.log10(pk + 1e-12), over, overAt, speaking: sb.length, fxs };
  }, { cues, fades: f.fades || [], dur: f.dur, BG_DUCK: DUCK, BOOST, WG, LIMIT, PRE: LIM.pre, beds: bedsIn });
  const f1 = x => (Number.isFinite(x) ? x.toFixed(1) : ' -- ').padStart(6);
  const lowL = r.lines.filter(x => x.d < 10);
  const why = lowL.map(x => `      ${x.kind} at ${x.at} s, ${x.v.toFixed(1)} dBFS over ${x.b.toFixed(1)}: ${x.under.map(u => u.kind + ' ' + u.db).join(', ')}`);
  console.log(`${label.padEnd(14)} ${f.dur.toFixed(1).padStart(5)} s  background with nobody speaking: median ${f1(r.quietMed)}, loud ${f1(r.quietP90)} dBFS | each line over what is under it: median ${f1(r.lineMed)}, least ${f1(r.lineMin)} dB${lowL.length ? ', under 10 dB: ' + lowL.map(x => `${x.kind} ${x.at} s (${x.d.toFixed(1)})`).join(', ') : ''} | peak ${f1(r.peak)} dBFS${r.over ? `  CLIPS ${r.over} samples from ${r.overAt.toFixed(2)} s` : ''}`);
  if (why.length) console.log(why.join('\n'));
  const buried = r.fxs.filter(x => x.music > -60 && x.d < -6);
  if (process.env.FX) for (const x of r.fxs) console.log(`    ${x.d < -6 && x.music > -60 ? 'BURIED' : '      '} ${x.kind.padEnd(12)} at ${String(x.at).padStart(6)} s: its loudest 50 ms ${String(x.fx).padStart(6)}, the music then ${String(x.music).padStart(6)} (${x.d >= 0 ? '+' : ''}${x.d} dB)`);
  else if (buried.length) console.log(`    buried under the music (over 6 dB under it): ${buried.map(x => `${x.kind} ${x.at} s (${x.d} dB)`).join(', ')}`);
  if (process.env.PROFILE === 'free') console.log('    the music between the lines, second by second: ' + r.free.map((v, i) => `${i}:${v}`).join(' '));
  else if (process.env.PROFILE) console.log('    the background second by second: ' + r.prof.map((v, i) => `${i}:${v}`).join(' '));
  worst = Math.max(worst, r.peak); clips += r.over;
}
await b.close();
console.log(`\nloudest sum ${worst.toFixed(1)} dBFS${clips ? ', ' + clips + ' samples over full scale' : ', nothing over full scale'}`);
process.exit(clips ? 1 : 0);
