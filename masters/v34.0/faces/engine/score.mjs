/* score.mjs · FROM A LINE'S NOTE TO ITS SCORE (R170; an offline tool's: nothing of this runs on a phone). A line's acting note, in plain words (masters/v34.0/faces/notes/<chapter>.txt), and the
   moment each word is said (tools/face/voice/say.py) become the line's SCORE: a short list of what each muscle does and when, where the eyes go, the head's beats, the blinks, and the same for
   whoever is listening. The phone only plays it (mix.mjs). The words a note may use, and the eighteen feelings, are docs/research/V34.0-FACES-MIND.md's (../mind/feelings.json).
     score(key, note, L, seed) -> { secs, ev, look, beat, blink, pose, quiet, blank, mute, hear: { <who>: { ev, pose } } }
   ev: [muscle, strength, starts, rises over, begins to go, goes over, settles after, settles to, breathes every, by how much]; every time in seconds from the voice's own start. */
import fs from 'node:fs';
const HERE = new URL('.', import.meta.url).pathname; export const FEEL = JSON.parse(fs.readFileSync(HERE + '../mind/feelings.json', 'utf8')); delete FEEL._;
export const SWALLOW = 90, BREATH = 91;                                            // two that are no face muscle by themselves: mix.mjs AU lays each on several
const UPPER = new Set([1, 2, 4, 5, 6, 7, 43]);
export const MUCH = { 'a trace': 0.25, 'a little': 0.5, clearly: 1, strongly: 1.35, fully: 1.8 }, HIDE = { 'none of it': 1, 'some of it': 0.7, 'most of it': 0.35, 'all of it': 0.12 };
export const WORDS = { frightened: 'fear', terrified: 'terror', uneasy: 'dread', relieved: 'relief', polite: 'polite', amused: 'smile', concerned: 'concern', doubtful: 'doubt', puzzled: 'puzzled', ashamed: 'shame', 'near tears': 'grief', hurt: 'hurt', tired: 'tired', reverent: 'reverence', calm: 'authority', angry: 'anger', disbelieving: 'disbelief', possessed: 'possessed', sick: 'sick', taken: 'taken' };
const ACTS = ['nods', 'shakes her head', 'shakes his head', 'lifts her brows', 'lifts his brows', 'frowns', 'blinks', 'breathes in', 'breathes out', 'swallows', 'presses her lips', 'presses his lips', 'goes still', 'flash', 'the smile goes', 'the smile comes'];
const near = (w, L) => { const d = (a, b) => { const m = [...Array(a.length + 1)].map((_, i) => [i]); for (let j = 1; j <= b.length; j++) m[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }; return [...L].sort((a, b) => d(w, a) - d(w, b))[0]; };
export const chance = (n, seed) => { let h = Math.imul(n | 0, 0x9E3779B1) ^ Math.imul((seed | 0) + 0x7F4A7C15, 0x85EBCA6B); h = Math.imul(h ^ (h >>> 15), 0x2C1B3C6D); h = Math.imul(h ^ (h >>> 12), 0x297A2D39); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const r2 = (v) => Math.round(v * 100) / 100;

/* THE NOTE READ: a word it does not know is refused with the nearest one offered; nothing is guessed */
export function parse(text) {
  const n = { feels: [], hides: 1, on: [], at: [], looks: [], after: null, hear: [], mute: false, faceless: false }, bad = [];
  const word = (s) => { const q = s.match(/from ([\d.]+)(?=[:\s,]|$)/); if (q && !/"/.test(s)) return { secs: +q[1] }; const m = s.match(/"([^"]+)"(?:\s*\((\d+)\))?/); return m ? { w: m[1].toLowerCase(), nth: +(m[2] || 1) } : null; };
  const feel = (s) => s.replace(/,?\s*(from|on) "[^"]*"(\s*\(\d+\))?/g, '').split(';').map(q => q.trim()).filter(Boolean).map(q => { const [f, k] = q.split(',').map(x => x.trim()); if (!WORDS[f]) bad.push(`"${f}": no feeling I know; did you mean "${near(f, Object.keys(WORDS))}"?`); if (k && MUCH[k] === undefined) bad.push(`"${k}": how much? ${Object.keys(MUCH).join(', ')}`); return { f: WORDS[f], k: MUCH[k || 'clearly'] ?? 1 }; });
  for (const raw of text.split('\n')) { const l = raw.trim().replace(/\.$/, ''); if (!l) continue;
    if (/^(Thought|Heard)$/.test(l)) { n.mute = true; continue; }      // (Heard: said by nobody whose face is there: whoever hears it listens) if (/^(Message|Behind the wall|Behind the card)$/.test(l)) { n.mute = n.faceless = true; continue; }
    const w = l.match(/^At ([\d.]+):\s*(.*)$/); if (w) { const act = ACTS.find(a => a === w[2]); if (!act) bad.push(`"${w[2]}": one of ${ACTS.join(', ')}`); else n.at.push({ t: +w[1], act }); continue; }
    const m = l.match(/^(Feels|Hides|On|Looks|After|Then|Listening)\b:?,?\s*(.*)$/); if (!m) { bad.push(`"${l}": a note begins with Feels, Hides, On, Then, Looks, After, Listening, Thought, Heard or Message`); continue; } const k = m[1], v = m[2];
    if (k === 'Feels') n.feels.push(...feel(v).map(x => ({ ...x, at: null })));
    else if (k === 'Then') { const at = word(v); n.feels.push(...feel(v.replace(/^from ("[^"]*"(\s*\(\d+\))?|[\d.]+):\s*/, '')).map(x => ({ ...x, at }))); }
    else if (k === 'Hides') { if (HIDE[v] === undefined) bad.push(`"${v}": how much? ${Object.keys(HIDE).join(', ')}`); n.hides = HIDE[v] ?? 1; }
    else if (k === 'On') { const w = word(v), act = ACTS.find(a => v.endsWith(a)); if (!w || !act) bad.push(`"${v}": a word in quotes and one of: ${ACTS.join(', ')}`); else n.on.push({ ...w, act }); }
    else if (k === 'Looks') for (const q of v.split(';')) n.looks.push({ at: q.replace(/(from|until) "[^"]*"(\s*\(\d+\))?/, '').trim().replace(/^(at|to) /, ''), from: word(q) });
    else if (k === 'After') n.after = { secs: +(v.match(/([\d.]+) seconds?/) || [0, 0])[1], act: ACTS.find(a => v.endsWith(a)) || null };
    else { const q = v.match(/^([\w ]+?),\s*(.*)$/); if (!q) bad.push(`"${v}": who listens, and what they feel`); else n.hear.push({ who: q[1].toLowerCase(), feels: feel(q[2]), from: word(q[2]) }); } }
  n.bad = bad; return n;
}
/* what faces do between the lines (<chapter>-between.txt): [{ film, who, at, dt, secs, why, note }] */
export function between(file) { const O = []; let c = null; for (const l of fs.readFileSync(file, 'utf8').split('\n')) { const m = l.match(/^# (\w+) \| (\w+) \| (\w+) ([+-]) ([\d.]+) for ([\d.]+) \| (.*)$/); if (m) { O.push(c = { film: m[1], who: m[2].toLowerCase(), at: m[3], dt: +m[5] * (m[4] === '-' ? -1 : 1), secs: +m[6], why: m[7], text: '' }); continue; } if (l.startsWith('#') || !c) continue; c.text += l + '\n'; } for (const o of O) { o.note = parse(o.text); if (o.note.bad.length) throw new Error(`${o.film}, ${o.at}: ${o.note.bad.join('; ')}`); } return O; }
/* a chapter's notes: { key: { who, why, note } } */
export function notes(file) { const O = {}; let c = null; for (const l of fs.readFileSync(file, 'utf8').split('\n')) { const m = l.match(/^# (\w+) \| (\w+) \| (.*)$/); if (m) { c = O[m[1]] = { who: m[2].toLowerCase(), why: m[3], text: '' }; continue; } if (l.startsWith('#') || !c) continue; c.text += l + '\n'; } for (const k in O) { O[k].note = parse(O[k].text); if (O[k].note.bad.length) throw new Error(k + ': ' + O[k].note.bad.join('; ')); } return O; }

export function score(key, note, L, secs, seed = 1) {
  const W = L.words.map(([w, a, b]) => [w.toLowerCase().replace(/[^a-z']/g, ''), a, b]), ev = [], look = [], beat = [], blink = [], pose = [], hear = {};
  const at = (q) => { if (q.secs !== undefined) return { t0: q.secs, t1: q.secs, i: -1 }; const p = q.w.replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean); let c = 0; for (let i = 0; i + p.length <= W.length; i++) if (p.every((x, j) => W[i + j][0] === x) && ++c === q.nth) return { t0: W[i][1], t1: W[i + p.length - 1][2], i }; throw new Error(`${key}: the line has no "${q.w}" (${q.nth})`); };
  const first = W.length ? W[0][1] : 0, last = W.length ? W[W.length - 1][2] : secs, stay = note.after ? note.after.secs : 0.6, end = secs + stay, slow = note.feels.some(f => f.f === 'tired') ? 1.25 : 1;
  const one = (E, au, k, t0, rise, t1, fall) => E.push([au, r2(k), r2(t0), r2(rise), r2(Math.max(t1, t0 + rise)), r2(fall), 0, 1, 0, 0]);
  /* the phrases: what is said between two breaths, or between two marks of the script; each with its strongest word */
  const PH = []; W.forEach((w, i) => { if (!PH.length || w[1] - W[i - 1][2] > 0.16 || i - PH[PH.length - 1].i > 6) PH.push({ i, a: w[1], b: w[2], top: w[1], len: 0 }); const p = PH[PH.length - 1]; p.b = w[2]; if (w[0].length > p.len && L.p.some(q => q.w === i && q.stress)) { p.len = w[0].length; p.top = w[1]; } });
  /* (a real brow comes and goes with what is said: 5 to 14 times in ten seconds in Until Dawn's faces, docs/research STATE 4. So what a feeling does to the brows and lids stands at half, and comes again with most phrases, on the strongest word: up in a quarter of a second, gone in half, so that the next one is seen too; not every muscle every time, so the face's look changes and does not only grow) */
  const put = (E, f, k, t0, t1, part) => { const D = FEEL[f], live = t1 - t0 > 1.5 && !D.blank && f !== 'tired' && f !== 'reverence'; for (const [a, s] of Object.entries(D.au)) { const n = +a; if (part === 'upper' && !UPPER.has(n)) continue;
    if (live && UPPER.has(n) && n !== 43) { let m = 0; PH.forEach((p, j) => { if (p.top < t0 + D.rise * 0.6 || p.top > t1 - 0.2) return; const c = chance(j * 7 + n, seed + 17); if (c < 0.30) return; m++; one(E, n, Math.min(1, s * k * (0.50 + 0.45 * c)), p.top - 0.14 - 0.08 * c, 0.20 + 0.10 * c, p.top + 0.10 + 0.16 * c, 0.36 + 0.22 * c); }); if (m) { E.push([n, r2(Math.min(1, s * k * 0.52)), r2(t0 + (D.after[a] || 0) * slow), r2(D.rise * slow), r2(t1), r2(D.fall * slow), D.settle ? D.settle[0] : 0, D.settle ? D.settle[1] : 1, D.waves ? D.waves[0] : 0, D.waves ? D.waves[1] : 0]); continue; } }
    E.push([n, r2(Math.min(1, s * k)), r2(t0 + (D.after[a] || 0) * slow), r2(D.rise * slow), r2(t1), r2(D.fall * slow), D.settle ? D.settle[0] : 0, D.settle ? D.settle[1] : 1, D.waves ? D.waves[0] : 0, D.waves ? D.waves[1] : 0]); } };
  /* what is felt: from a little before the first word, until the next feeling's word or the line's end and what stays after it */
  const firsts = note.feels.filter(f => !f.at), thens = note.feels.filter(f => f.at).map(f => ({ ...f, t: at(f.at).t0 })).sort((a, b) => a.t - b.t), turn = thens.length ? thens[0].t : end;
  for (const f of firsts) put(ev, f.f, f.k * note.hides, first - 0.35 - FEEL[f.f].rise * 0.6 * slow, f.f === 'tired' ? end : turn);
  for (const f of thens) { const nx = thens.find(q => q.t > f.t + 0.01); put(ev, f.f, f.k * note.hides, f.t - 0.10, nx ? nx.t : end); }
  const lead = [...(thens.length ? thens : firsts)].sort((a, b) => b.k - a.k)[0] || { f: 'authority', k: 0 }, D = FEEL[lead.f];
  for (const [q, t, t1] of [...firsts.map(f => [f, first - 0.5, turn]), ...thens.map(f => [f, f.t, end])]) { const h = FEEL[q.f].head, k = Math.min(1.2, q.k); if (h.pitch || h.yaw || h.roll) pose.push([r2(t), r2(t1), r2((h.pitch || 0) * k), r2((h.yaw || 0) * k), r2((h.roll || 0) * k)]); }
  /* what is done, on its word */
  const gulp = (t) => { one(ev, SWALLOW, 1, t, 0.25, t + 0.35, 0.35); one(ev, 24, 0.22, t - 0.05, 0.2, t + 0.4, 0.3); };
  const act = (a, t, t1) => {
    if (a === 'flash') for (const [m, s] of Object.entries(D.leak || {})) one(ev, +m, s * Math.min(1.2, lead.k), t + 0.08, 0.15, t + 0.29, 0.24);
    else if (/brows/.test(a)) { one(ev, 1, 0.28, t - 0.06, 0.17, t + 0.22, 0.30); one(ev, 2, 0.32, t - 0.06, 0.17, t + 0.22, 0.30); }
    else if (a === 'frowns') one(ev, 4, 0.35, t - 0.10, 0.22, t + 0.55, 0.40); else if (a === 'nods') beat.push([r2(t - 0.12), 1.5, 0.48, 0]); else if (/shakes/.test(a)) beat.push([r2(t - 0.12), 2.0, 1.0, 1]);
    else if (a === 'blinks') blink.push([r2(t), 1]); else if (a === 'swallows') gulp(t); else if (/presses/.test(a)) one(ev, 24, 0.4, t1, 0.2, t1 + 0.5, 0.35);
    else if (a === 'breathes in') one(ev, BREATH, 1, t - 0.45, 0.45, t, 0.6); else if (a === 'breathes out') { one(ev, BREATH, 0.6, t, 0.3, t + 0.5, 0.9); one(ev, 18, 0.14, t + 0.1, 0.35, t + 0.6, 0.6); }
    else if (a === 'the smile goes') for (const e of ev) { if ((e[0] === 12 || e[0] === 6) && e[4] > t) { e[4] = r2(Math.max(e[2] + e[3], t - 0.05)); e[5] = 0.55; } } else if (a === 'the smile comes') put(ev, 'smile', 0.8, t - 0.1, end); };
  for (const o of note.on) { const w = at(o); act(o.act, w.t0, w.t1); } for (const o of note.at) act(o.act, o.t, o.t + 0.2);
  const still = note.at.find(o => o.act === 'goes still') ? note.at.find(o => o.act === 'goes still').t : note.on.find(o => o.act === 'goes still') ? at(note.on.find(o => o.act === 'goes still')).t0 : note.after && note.after.act === 'goes still' ? last : 1e9; if (note.after && note.after.act && note.after.act !== 'goes still') act(note.after.act, last + 0.7, last + 0.7);
  /* the eyes: they go a little before the word they belong to */
  for (const l of note.looks) look.push([l.from ? r2(at(l.from).t0 - 0.18) : r2(first - 1.2), l.at]);
  /* what the voice itself does to a face (its brows by this rule only where no real person's face lies under the line: `L.bed`): about one strong word in seven lifts the brows (pressed down on it where they are upset); the head goes a little with four in ten, setting off before the word (docs/research MIND 2, STATE 4) */
  const strong = new Set(L.p.filter(q => q.stress && q.sure > 0.15).map(q => q.w)), upset = ['fear', 'terror', 'grief', 'dread', 'concern'].includes(lead.f) && lead.k >= 0.9; let lastBrow = -9, lastBeat = -9;
  if (!note.mute && !D.blank) W.forEach((w, i) => { if (!strong.has(i) || w[0].length < 4 || w[1] > still) return; const c = chance(i, seed * 13 + key.length), busy = (m, t) => ev.some(e => e[0] === m && e[1] > 0.2 && t > e[2] - 0.5 && t < e[4] + 0.5 && e[3] < 0.3);
    if (!L.bed && c < 0.2 && w[1] - lastBrow > 1.6 && !busy(1, w[1])) { if (upset) one(ev, 4, 0.16, w[1] - 0.10, 0.18, w[1] + 0.16, 0.34); else { one(ev, 1, 0.16, w[1] - 0.06, 0.17, w[1] + 0.14, 0.30); one(ev, 2, 0.20, w[1] - 0.06, 0.17, w[1] + 0.14, 0.30); } lastBrow = w[1]; }
    if (chance(i, seed * 29 + 3) < 0.4 && w[1] - lastBeat > 0.7 && !beat.some(b => Math.abs(b[0] - w[1]) < 0.7)) { beat.push([r2(w[1] - 0.22), r2((0.6 + 0.7 * chance(i, seed + 5)) * D.head.k), 0.46, 0]); lastBeat = w[1]; } });
  /* blinks: at the ends of what is said, one wherever the lids have been open too long for this feeling, none inside the first tenth of a second of a word or once they have gone still; none at all where he is not himself */
  if (D.blink > 0) { const gap = 4.0 / D.blink, shut = D.lid || 1, ends = W.filter((w, i) => i === W.length - 1 || W[i + 1][1] - w[2] > 0.16).map(w => w[2] + 0.04), all = [...ends.map(t => [t, 0]), ...blink.map(b => [b[0], 1])].sort((a, b) => a[0] - b[0]); blink.length = 0; let l = first - 2 - 1.5 * chance(1, seed);
    const add = (t) => { while (t - l > gap * (0.75 + 0.5 * chance(Math.round(l * 100), seed))) { l += gap * (0.55 + 0.3 * chance(Math.round(l * 100), seed + 3)); if (t - l > 0.6 && l > -1 && l < still) blink.push([r2(l), shut]); else if (t - l <= 0.6) break; } };
    for (const [t, sure] of all) { add(t); if ((sure || (t - l > 1.5 / D.blink && chance(Math.round(t * 100), seed + 9) < 0.75)) && t - l > 0.45 && (sure || t < still)) { blink.push([r2(t), shut]); l = t; } } }
  /* whoever listens: their face changes a third to half a second after the WORD that reaches them, never after the line */
  for (const h of note.hear) { const E = [], P = [], t = (h.from ? at(h.from).t0 : first) + 0.35; for (const f of h.feels) { put(E, f.f, f.k, t, end + 0.6); const q = FEEL[f.f].head, k = Math.min(1.2, f.k); if (q.pitch || q.yaw || q.roll) P.push([r2(t + 0.1), r2(end + 0.6), r2((q.pitch || 0) * k), r2((q.yaw || 0) * k), r2((q.roll || 0) * k)]); }
    /* (and takes in the other's strong words as they come: a small coming and going of what they feel, a third of a second after about one in three) */
    const lf = h.feels.length ? h.feels[0].f : 'authority', by = [1, 4, 7, 12].filter(n => FEEL[lf].au[n] > 0.09).slice(0, 2), mk = by.length ? by : [1]; let l = -9; W.forEach((w, i) => { if (!strong.has(i) || w[0].length < 4 || w[1] - l < 1.1 || chance(i, seed + 41) > 0.62) return; l = w[1]; const c = chance(i, seed + 43), at0 = w[1] + 0.32 + 0.14 * c; for (const n of mk) one(E, n, 0.20 + 0.13 * c, at0, 0.24, at0 + 0.34 + 0.3 * c, 0.60); if (c > 0.6) one(E, 24, 0.14, at0 + 0.25, 0.25, at0 + 0.6, 0.45); });
    hear[h.who] = { ev: E, pose: P }; }
  return { secs: r2(secs), end: r2(end), mute: note.mute ? 1 : 0, faceless: note.faceless ? 1 : 0, blank: D.blank ? 1 : 0, still: still < 1e9 ? r2(still) : null, ev, look, beat: beat.sort((a, b) => a[0] - b[0]), blink: blink.sort((a, b) => a[0] - b[0]), pose, hear };
}
