// ours.mjs: OUR three faces as the finale plays them, computed from the chapter's own code (src/chapters/e5/e5c5.js, build 170's), no browser: every film's clock, every line, every shape 30 times a second.
// What needs the 3D scene (whom they look at, their heads) is not here: the eyes' own rule is measured apart (tools/filmcheck reads it in the films).
import fs from 'fs'; import vm from 'vm';
const R = '/home/user/Encounters/', P = R + 'masters/v33.0/parts/'; const zf = fs.readFileSync(P + 'c_zface.js', 'utf8'), hd = fs.readFileSync(P + 'a_head.js', 'utf8'), zt = fs.readFileSync(P + 'z_tail.js', 'utf8'), ye = fs.readFileSync(P + 'y_endings.js', 'utf8'), talk = fs.readFileSync(P + 'a_talk.js', 'utf8'), whole = fs.readFileSync(R + 'src/chapters/e5/e5c5.js', 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a); if (i < 0) throw new Error('no ' + a.slice(0, 50)); const j = b === undefined ? s.length : s.indexOf(b, i); if (j < 0) throw new Error('no end ' + b.slice(0, 50)); return s.slice(i, j); };
const obj = (s, a) => { const i = s.indexOf(a); if (i < 0) throw new Error('no ' + a); let k = s.indexOf('{', i), d = 0, j = k; for (; j < s.length; j++) { const c = s[j]; if (c === '{') d++; else if (c === '}') { d--; if (!d) break; } else if (c === "'" || c === '"') { const q = c; j++; while (s[j] !== q) { if (s[j] === '\\') j++; j++; } } else if (c === '/' && s[j + 1] === '/') { while (s[j] !== '\n') j++; } else if (c === '/' && s[j + 1] === '*') { j = s.indexOf('*/', j) + 1; } } return s.slice(k, j + 1); };
const fn = (s, a) => { const i = s.indexOf(a); if (i < 0) throw new Error('no ' + a); const p = s.indexOf(')', i); return s.slice(i, p + 1) + ' ' + obj(s.slice(p), ')'); };
const iife = (s, a) => { const i = s.indexOf(a); if (i < 0) throw new Error('no ' + a); return '() => ' + obj(s.slice(i), '=> '); };
const code = `
const smo = (x) => x * x * (3 - 2 * x), c01 = (x) => Math.max(0, Math.min(1, x));
const SECS = ${obj(whole, 'const SECS = {')}; const LIP55 = ${obj(whole, 'const LIP55 = {')};
const VOICED = new Set(Object.keys(SECS)); const POOLS = ${obj(whole, 'const POOLS = {')};
${cut(hd, '  function tl(start, list) {', '  const DATA = {')}
const TITLES55 = 4.6;
const OP55 = (${iife(zt, 'const OP55 = (() => ')})();
${fn(zt, 'function knockClock(')}
${fn(zt, 'function knockClockB(')}
const MR55 = (${iife(zt, 'const MR55 = (() => ')})();
${fn(zt, 'function mirrorClockB(')}
const has = (L, c) => L.has(c); const EXCH = ${obj(ye, 'const EXCH = {')};
${cut(ye, '  const TV_FROM', '  function endClock(k, L)')}
${fn(ye, 'function endClock(')}
${cut(zf, '    const FM = {', '    const _fcV = ')}
const hash1 = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
${cut(zf, '    function lipsAt(key, u, out)', '    /* WHERE THE EYES ARE')}
${cut(zf, '    const feelW = ', "    /* a film's own, for the one or the other")}
${cut(zf, '    const MUTE55 = ', '    function faceFilm(')}
globalThis.X = { SECS, LIP55, OP55, knockClock, knockClockB, MR55, mirrorClockB, endClock, FEEL55, MOOD55, MOODZ55, TAKEN55, FM, lipsAt, blinkAt, feelW, WHO55, smo, c01 };`;
const ctx = { Math, Number, console, Set, Object, String, parseInt, isFinite }; ctx.globalThis = ctx; vm.createContext(ctx);
try { vm.runInContext(code, ctx, { filename: 'ours-cut.js' }); } catch (e) { fs.writeFileSync('ours-cut.js', code); console.log('ERR', e.stack.split('\n').slice(0, 6).join('\n')); process.exit(1); }
const X = ctx.X, S = (...a) => new Set(a);
const films = { open: X.OP55, knock: X.knockClock(S()), knockB: X.knockClockB(S('P')), knockB2: X.knockClockB(S()), mirror: X.MR55, mirrorB: X.mirrorClockB(S()), mirrorBX: X.mirrorClockB(S('X')), A: X.endClock('A', S()), B: X.endClock('B', S()), C: X.endClock('C', S()), D: X.endClock('D', S()) };
const FPS = 30, out = { fps: FPS, films: {} }, NM = Object.keys(X.FM);
/* what faceFilm and faceLay do with no scene: the same arithmetic, the eyes left out */
for (const [fn, T] of Object.entries(films)) { const name = fn.replace(/2$|X$/, ''); const end = T.end; out.films[fn] = { end, who: {} };
  for (const who of ['cheryl', 'zavier', 'clerk']) { const W = X.WHO55[who]; const keys = Object.keys(T).filter(n => n.charCodeAt(0) === W.c && W.re.test(n) && !W.mute.test(n) && X.LIP55[n] && Number.isFinite(T[n])); if (!keys.length && who === 'clerk') continue;
    const N = Math.floor(end * FPS), V = [], TALK = [], seed = 7 + who.length; const buf = [0, 0, 0, 0];
    for (let i = 0; i <= N; i++) { const t = i / FPS; let L = null, sum = 0, taken = 0; const S0 = { s: 0, w: 0, b: 0, l: 0, e: 0 };
      for (const n of keys) { const st = T[n], len = X.SECS[n] || 2.5; if (t >= st && t < st + len + 0.25) L = { key: n, u: t - st }; const Vo = /^zv55v/.test(n), G = Vo ? X.TAKEN55 : X.FEEL55[n] || {}, w = X.feelW(t, st, len, 0); sum += w; if (Vo) taken = Math.max(taken, w);
        for (const c in S0) S0[c] += X.feelW(t, st, len, c === 'b' || c === 'l' ? 0.14 : c === 's' ? -0.12 : 0) * (G[c] || 0); }
      const M = W.mood[name] || {}, r = Math.max(0, 1 - sum), q = Math.max(1, sum), F = {}; for (const c in S0) F[c] = S0[c] / q + (M[c] || 0) * r;
      const lp = L ? X.lipsAt(L.key, L.u, buf) : (buf.fill(0), buf), br = Math.sin(t * 1.35) * 0.5 + 0.5, v = new Array(11).fill(0), free = 1 - 0.85 * lp[3];
      v[4] = lp[3] * 0.95; v[1] = (lp[0] * 0.80 + 0.035 * br) * free; v[2] = lp[1] * 0.75 * free; v[3] = lp[2] * 0.85 * free; v[5] = F.s * (1 - 0.45 * lp[2]); v[7] = F.w; v[6] = F.b + 0.22 * lp[0] * lp[0]; v[10] = F.l;
      const bl = Math.max(X.blinkAt(t, seed) * (1 - taken), F.e); v[0] = Math.min(1, bl); v[10] = Math.min(1, v[10]) * (1 - v[0]); V.push(v.map(q => +q.toFixed(4))); TALK.push(L && t < T[L.key] + (X.SECS[L.key] || 2.5) ? 1 : 0); }
    out.films[fn].who[who] = { V, TALK, lines: keys.map(n => [n, T[n], X.SECS[n]]) }; } }
out.names = NM; fs.writeFileSync('ours.json', JSON.stringify(out)); for (const [f, q] of Object.entries(out.films)) console.log(f, q.end.toFixed(1) + ' s', Object.entries(q.who).map(([w, z]) => w + ' ' + z.lines.length + ' lines, ' + (z.TALK.reduce((a, b) => a + b, 0) / FPS).toFixed(1) + ' s talking').join(' | '));
