// note.mjs (FACE-MIND's proof, not the game): a director's note in plain words -> a face as a PURE FUNCTION OF TIME.  parse() refuses a word it does not know and offers the nearest; compile() lays
// every moment on the line's own words; faceAt(p, t) answers the muscles (0..1), the eyes' aim, the head's degrees and the lids at any t, in any order, the same every time (a seek, a skip, a slow phone).
import fs from 'fs';
const HERE = new URL('.', import.meta.url).pathname, F = JSON.parse(fs.readFileSync(HERE + 'feelings.json', 'utf8')); delete F._;
const c01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x, ease = (x) => { x = c01(x); return x * x * x * (x * (6 * x - 15) + 10); };      // (its speed and its change of speed are both nought at either end)
const UPPER = new Set(['1', '2', '4', '5', '6', '7', '43']);
export const MUCH = { 'a trace': 0.25, 'a little': 0.5, 'clearly': 1, 'strongly': 1.35, 'fully': 1.8 }, HIDE = { 'none of it': 1, 'some of it': 0.7, 'most of it': 0.35, 'all of it': 0.12 };
export const WORDS = { frightened: 'fear', scared: 'fear', afraid: 'fear', terrified: 'terror', dread: 'dread', uneasy: 'dread', relieved: 'relief', polite: 'polite', warm: 'polite', amused: 'smile', smiling: 'smile', concerned: 'concern', worried: 'concern', doubtful: 'doubt', puzzled: 'doubt',
  ashamed: 'shame', guilty: 'shame', sorry: 'shame', 'near tears': 'grief', sad: 'grief', hurt: 'grief', tired: 'tired', reverent: 'reverence', calm: 'authority', sure: 'authority', angry: 'anger', disbelieving: 'disbelief', possessed: 'possessed' };
const ACTS = ['nods', 'shakes her head', 'shakes his head', 'lifts her brows', 'lifts his brows', 'frowns', 'blinks', 'breathes in', 'breathes out', 'swallows', 'presses her lips', 'presses his lips', 'goes still', 'flash', 'the smile goes', 'the smile comes'];
const near = (w, L) => { const d = (a, b) => { const m = [...Array(a.length + 1)].map((_, i) => [i]); for (let j = 1; j <= b.length; j++) m[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }; return [...L].sort((a, b) => d(w, a) - d(w, b))[0]; };
export function parse(text) {
  const n = { feels: [], hides: 1, behind: null, on: [], looks: [], after: null, listening: [] }, bad = [];
  const feel = (s) => { const m = Object.keys(MUCH).find(k => s.includes(k)), w = Object.keys(WORDS).filter(k => new RegExp('\\b' + k + '\\b').test(s)); if (!w.length) bad.push(`"${s.trim()}": no feeling I know; did you mean "${near(s.trim().split(/[ ,]/)[0], Object.keys(WORDS))}"?`); return w.map(k => ({ f: WORDS[k], k: MUCH[m || 'clearly'] })); };
  const word = (s) => { const m = s.match(/"([^"]+)"(?:\s*\((\d+)\))?/); return m ? { w: m[1].toLowerCase(), nth: +(m[2] || 1) } : null; };
  for (const raw of text.split('\n')) { const l = raw.trim(); if (!l) continue; const m = l.match(/^(Feels|Hides|On|Looks|After|Then|Listening)\b:?\s*(.*?)\.?$/i); if (!m) { bad.push(`"${l}": a note begins with Feels, Hides, On, Looks, Then, After or Listening`); continue; } const k = m[1].toLowerCase(), v = m[2];
    if (k === 'feels') n.feels.push(...feel(v).map(x => ({ ...x, at: null })));
    else if (k === 'then') n.feels.push(...feel(v).map(x => ({ ...x, at: word(v) })));
    else if (k === 'hides') { const h = Object.keys(HIDE).find(q => v.includes(q)); if (!h) bad.push(`"${v}": how much? ${Object.keys(HIDE).join(', ')}`); n.hides = HIDE[h] ?? 1; const b = v.match(/behind (.*)/); if (b) n.behind = /smile/.test(b[1]) ? 'polite' : 'authority'; }
    else if (k === 'on') { const w = word(v), act = ACTS.find(a => v.includes(a)); if (!w || !act) bad.push(`"${v}": a word in quotes and one of: ${ACTS.join(', ')}`); else n.on.push({ ...w, act }); }
    else if (k === 'looks') for (const part of v.split(';')) { const w = word(part), at = part.replace(/(from|on|until) "[^"]*"(\s*\(\d+\))?/, '').replace(/^\s*(at|to)\s+/, '').replace(/,\s*$/, '').trim(); n.looks.push({ at, from: w }); }
    else if (k === 'after') n.after = { secs: +(v.match(/([\d.]+) seconds?/) || [0, 0])[1], act: ACTS.find(a => v.includes(a)) || null };
    else if (k === 'listening') { const q = v.match(/^(\w+)[:,]\s*(.*)$/); if (q) n.listening.push({ who: q[1].toLowerCase(), feels: feel(q[2]), from: word(q[2]) }); } }
  n.bad = bad; return n;
}
const wordAt = (W, q, key) => { let k = 0; const clean = (s) => s.toLowerCase().replace(/[^a-z' ]/g, ''); const parts = clean(q.w).split(' '); for (let i = 0; i < W.length; i++) if (parts.every((p, j) => W[i + j] && clean(W[i + j][0]) === p) && ++k === q.nth) return { t0: W[i][1], t1: W[i + parts.length - 1][2], i }; throw new Error(`${key}: the line has no "${q.w}" (${q.nth})`); };
const hash = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
// a real blink's own shape, fitted to the mean of the 270 measured (fitlid.py, error a hundredth): down in 0.060 s, shut 0.062, then 38 parts in a hundred of the way over 0.159 s and 62 on a tail of 0.135 s
export const lid = (d, shut = 1) => { if (d < 0) return 0; if (d < 0.060) return ease(d / 0.060); d -= 0.060 + 0.062 * shut; if (d < 0) return 1; const w = Math.sqrt(shut), k = 0.38 * (1 - ease(d / (0.159 * w))) + 0.62 * Math.exp(-d / (0.135 * w)); return k < 0.004 ? 0 : k; };
export function compile(key, note, W, secs, seed, places) {
  const E = [], G = [], H = [], B = [], sp = { t0: W[0][1], t1: W[W.length - 1][2] }, slow = note.feels.some(f => f.f === 'tired') ? 1.25 : 1; if (note.bad && note.bad.length) throw new Error(note.bad.join('\n'));
  const firsts = note.feels.filter(f => !f.at), thens = note.feels.filter(f => f.at).map(f => ({ ...f, t: wordAt(W, f.at, key).t0 })).sort((a, b) => a.t - b.t), stay = note.after ? note.after.secs : 0.6;
  const end = secs + stay, hide = note.hides;
  const put = (f, k, t0, t1, part) => { const D = F[f]; for (const [a, s] of Object.entries(D.au)) { if (part === 'upper' && !UPPER.has(a)) continue; if (part === 'lower' && UPPER.has(a)) continue; E.push({ a, k: Math.min(1, s * k), t0: t0 + (D.after[a] || 0) * slow, rise: D.rise * slow * (a === '43' ? 1.3 : 1), t1, fall: D.fall * slow, settle: D.settle, waves: D.waves, f }); } };
  firsts.forEach((f) => { const D = F[f.f], t0 = sp.t0 - 0.35 - D.rise * 0.6 * slow, t1 = thens.length && f.f !== 'tired' ? thens[0].t : end; put(f.f, f.k * hide, t0, t1); if (note.behind) put(note.behind, 0.9, t0, t1, 'lower'); });
  thens.forEach((f, i) => put(f.f, f.k * hide, f.t - 0.10, thens[i + 1] ? thens[i + 1].t : end));
  const lead = (thens.length ? thens[thens.length - 1] : firsts[0]) || { f: 'authority', k: 0 }, LD = F[lead.f];
  // what escapes, on its word: the muscles nobody can will, for a third of a second (0.13 s up, no pause, 0.2 down)
  const flash = (t, f, k) => { for (const [a, s] of Object.entries(F[f].leak || {})) E.push({ a, k: s * k, t0: t, rise: 0.15, t1: t + 0.21, fall: 0.24, f, leak: true }); };
  for (const o of note.on) { const w = wordAt(W, o, key), t = w.t0;
    if (o.act === 'flash') flash(t + 0.08, lead.f, lead.k); else if (/brows/.test(o.act)) { for (const [a, s] of [['1', 0.28], ['2', 0.32]]) E.push({ a, k: s, t0: t - 0.06, rise: 0.17, t1: t + 0.22, fall: 0.30, f: 'voice' }); }
    else if (o.act === 'frowns') E.push({ a: '4', k: 0.35, t0: t - 0.10, rise: 0.22, t1: t + 0.55, fall: 0.40, f: 'voice' }); else if (o.act === 'nods') H.push({ t: t - 0.05, amp: 2.6, len: 0.42 }); else if (/shakes/.test(o.act)) H.push({ t: t - 0.05, amp: 2.6, len: 1.0, yaw: true });
    else if (o.act === 'blinks') B.push({ t, shut: 1 }); else if (o.act === 'swallows') E.push({ a: 'swallow', k: 1, t0: t, rise: 0.25, t1: t + 0.35, fall: 0.35, f: 'body' }, { a: '24', k: 0.22, t0: t - 0.05, rise: 0.2, t1: t + 0.4, fall: 0.3, f: 'body' });
    else if (o.act === 'breathes in') E.push({ a: 'breath', k: 1, t0: t - 0.45, rise: 0.45, t1: t, fall: 0.6, f: 'body' }, { a: '38', k: 0.2, t0: t - 0.4, rise: 0.3, t1: t, fall: 0.4, f: 'body' }); else if (/presses/.test(o.act)) E.push({ a: '24', k: 0.4, t0: w.t1, rise: 0.2, t1: w.t1 + 0.5, fall: 0.35, f: 'body' });
    else if (o.act === 'the smile goes') E.filter(e => (e.a === '12' || e.a === '6') && e.t1 > t).forEach(e => { e.t1 = t - 0.05; e.fall = 0.55; }); else if (o.act === 'the smile comes') put('smile', 0.8, t - 0.1, end); }
  if (note.after && note.after.act === 'swallows') { const t = sp.t1 + 0.7; E.push({ a: 'swallow', k: 1, t0: t, rise: 0.25, t1: t + 0.35, fall: 0.35, f: 'body' }, { a: '24', k: 0.22, t0: t - 0.05, rise: 0.2, t1: t + 0.4, fall: 0.3, f: 'body' }); }
  // the eyes: they go a little before the word they belong to; what is farther than fifteen degrees takes the lids with it
  let was = null; for (const l of (note.looks.length ? note.looks : [{ at: LD.eyes, from: null }])) { const t = l.from ? wordAt(W, l.from, key).t0 - 0.18 : -9, p = places[l.at]; if (!p) throw new Error(`${key}: nothing here is called "${l.at}"; it knows ${Object.keys(places).join(', ')}`); G.push({ t, x: p[0], y: p[1], at: l.at }); if (was && t > -9 && Math.hypot(p[0] - was[0], p[1] - was[1]) > 15 && LD.blink > 0) B.push({ t: t - 0.03, shut: 1 }); was = p; }
  G.sort((a, b) => a.t - b.t);
  // blinks: at the ends of what is said first, then one wherever the lids have been open too long for this feeling; never inside the first tenth of a loud word; none at all where he is not himself
  const rate = LD.blink, shut = LD.lid || 1, gapMax = rate > 0 ? 4.2 / rate : 1e9, ends = W.filter((w, i) => i === W.length - 1 || W[i + 1][1] - w[2] > 0.16 || /[.,?!]$/.test(w[0])).map(w => w[2] + 0.04);
  if (rate > 0) { let last = -2.2 - hash(seed) * 1.6; const all = [...ends.map(t => ({ t })), ...B.map(b => ({ ...b, sure: true }))].sort((a, b) => a.t - b.t); B.length = 0; const add = (t) => { while (t - last > gapMax * (0.75 + 0.5 * hash(seed + last))) { last += gapMax * (0.6 + 0.3 * hash(seed * 3 + last)); if (t - last > 0.7) B.push({ t: last, shut }); else break; } };
    for (const b of all) { add(b.t); if (b.sure || (b.t - last > 1.6 / rate && hash(seed + b.t * 7) < 0.75)) if (b.t - last > 0.45) { B.push({ t: b.t, shut }); last = b.t; } } add(end + 1.5); if (LD.burst && hide < 0.5) { B.push({ t: end + 0.5, shut }, { t: end + 0.95, shut }); } }
  // the head's own beats: on the stressed words the voice has (every long word, here), small; what the feeling leaves of them
  const kH = LD.head.k; W.forEach((w, i) => { const len = w[0].replace(/[^a-z]/gi, '').length; if (len >= 4 && (i === 0 || w[1] - W[i - 1][1] > 0.28)) H.push({ t: w[1] - 0.02, amp: (0.9 + 0.8 * hash(seed + i)) * kH, len: 0.36, auto: true }); });
  const pose = { pitch: 0, yaw: 0, roll: 0 }; [...firsts.map(f => ({ ...f, t: sp.t0 - 0.5 })), ...thens].forEach(f => { });
  return { key, E, G, H: H.filter(h => h.amp > 0.05), B: B.sort((a, b) => a.t - b.t), head: [...firsts.map(f => ({ f: f.f, k: f.k, t: sp.t0 - 0.5, t1: thens[0] ? thens[0].t : end })), ...thens.map((f, i) => ({ f: f.f, k: f.k, t: f.t, t1: thens[i + 1] ? thens[i + 1].t : end }))], secs, end, seed, blank: !!LD.blank, still: kH };
}
const EYE = 7.5;      // (how fast a look settles: 1/s; ten degrees in about a fifth of a second)
export function faceAt(p, t) {
  const au = {}, side = 0.07 * (hash(p.seed) < 0.62 ? 1 : -1);
  for (const e of p.E) { const up = ease((t - e.t0) / e.rise), dn = 1 - ease((t - e.t1) / e.fall); let k = up * dn; if (k <= 0) continue; if (e.settle) { const since = t - e.t0 - e.rise; if (since > 0) k *= 1 - (1 - e.settle[1]) * ease(since / (e.settle[0] * 1.6)); } if (e.waves) k *= 1 - e.waves[1] * (0.5 - 0.5 * Math.cos((t - e.t0 - e.rise) / e.waves[0] * 6.2832)) * c01((t - e.t0 - e.rise) / 0.5);
    k *= e.k * (p.blank ? 1 : 1 + 0.06 * Math.sin(t * 1.7 + e.a.length + p.seed) + 0.04 * Math.sin(t * 2.9 + p.seed * 2));      // (a held muscle is never a held number: a tenth of itself, slowly)
    au[e.a] = 1 - (1 - (au[e.a] || 0)) * (1 - Math.min(1, k)); }
  // the eyes and the head, the look before the head
  let ex = p.G[0].x, ey = p.G[0].y, hx = 0, hy = 0; const headShare = (d) => Math.sign(d) * Math.min(8, Math.max(0, Math.abs(d) - 12) * 0.40);      // (R75: the head goes with the eyes only past twelve degrees, two fifths of the rest, never more than eight)
  hx = headShare(ex); hy = headShare(ey);
  for (let i = 1; i < p.G.length; i++) { const g = p.G[i], b = p.G[i - 1], d = Math.hypot(g.x - b.x, g.y - b.y), te = 0.10 + d * 0.0095, q = ease((t - g.t) / te), th = Math.max(0.65, d * 0.030), r = ease((t - g.t - 0.10) / th); ex += (g.x - b.x) * q; ey += (g.y - b.y) * q; hx += (headShare(g.x) - headShare(b.x)) * r; hy += (headShare(g.y) - headShare(b.y)) * r; }
  let pitch = hy * -1, yaw = hx, roll = 0; for (const h of p.head) { const D = F[h.f].head, k = Math.min(1.2, h.k) * ease((t - h.t) / 1.1) * (1 - ease((t - h.t1) / 1.5)); pitch += (D.pitch || 0) * k; yaw += (D.yaw || 0) * k; roll += (D.roll || 0) * k; }
  for (const n of p.H) { const u = (t - n.t) / n.len; if (u > 0 && u < 1.6) { const w = Math.sin(Math.min(1, u) * Math.PI) ** 2 - (u > 1 ? 0 : 0) - 0.22 * (u > 0.75 ? Math.sin(c01((u - 0.75) / 0.85) * Math.PI) ** 2 : 0); if (n.yaw) yaw += n.amp * Math.sin(u / 1.6 * Math.PI * 4) * Math.sin(u / 1.6 * Math.PI); else pitch += n.amp * w; } }
  const s = p.blank ? 0.3 : 1; pitch += s * (0.34 * Math.sin(t * 1.65 + p.seed) + 0.30 * Math.sin(t * 0.83 + p.seed * 3)); yaw += s * (0.42 * Math.sin(t * 0.97 + p.seed * 5) + 0.22 * Math.sin(t * 2.13 + p.seed)); roll += s * 0.30 * Math.sin(t * 0.61 + p.seed * 7);      // (breath and balance: half a degree, never under half a degree a second)
  let bl = 0; for (const b of p.B) bl = Math.max(bl, lid(t - b.t, b.shut)); const eyeY = ey - hy, low = Math.max(0, -eyeY) * 0.018;
  return { au, side, eyes: [ex - hx, eyeY], head: [pitch, yaw, roll], blink: Math.min(1, Math.max(bl, (au['43'] || 0), low)), blinkOnly: bl };
}
export { F, UPPER };
