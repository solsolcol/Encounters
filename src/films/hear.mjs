/* hear.mjs · A PICTURE HEARD FROM WHERE IT IS TAKEN (28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style ... finding angles, zoomed out, zoomed in, over the shoulder"). An older film was one long look out of his own eyes and was heard so: every picture of it sounds alike, from a hand's breadth or from forty metres, and most of them have
   no place under them at all: a chapter's room tones belong to its play and go quiet as a film begins. shots.mjs says where the lens stands; this says what is heard there. OPT-IN: a chapter that declares no `filmSound` never comes here, and not one node, level or cue of it is other than it was.
     filmSound: {
       beds   { stalls: ['u54bvillage', 1.4], ... }      the places' loops (rows of STING_SAMPLE, or beds of the chapter's own `ambience`), each by a word of the chapter's and as loud as it is where one stands in it
       place  [the music's]      how far the place steps back while somebody speaks (0.5). The music goes down by the chapter's `mix.duck`; stalls that went with it would breathe in and out round every line
       feet   { few, ten, run, who: [...], own: [...], k, where }     THE FEET OF WHOEVER WALKS IN THE PICTURE: loops of three, of ten and of ten running; `who`: names stage.filmHead knows. How loud, how many and on which side is read off the picture itself: who goes over the ground, how fast, how far from the lens that stands now. `own`: single steps, his own under his own
              eyes, one a pace. `where`: (x, z) => is this the ground the loops were made on? (absent: everywhere)
       steps  what the chapter hands src/people as its `steps`: whoever walks near the lens is heard foot by foot, as it lands (named here too so that they are unpacked before a film begins)
       films  { intro: { under, on, sfx }, ... }      a film's name as in `filmLife`; one that is not named is heard as it was
         under  [[0, { stalls: 1, road: 0.3 }], [T.road, { road: 1 }, 1.5], ...]     WHAT IS HEARD BY ONE WHO STANDS WITH THEM, by the film's clock: from when, how much of each ([0.4, 0.5, 0.3]: and how far off it is, and on which side; what an entry does not name is gone; `feet`, not named, is 1), gone over to in how many seconds (0.6)
         on     [[T.ry54o1 + 0.5, { stalls: 0.3 }], ...]      a picture's own word, laid on the picture that stands at that moment, on a phone's list and on a desktop's: a cut that is moved takes its sound with it (two on one picture: the one written first)
         sfx    [[T.road + 0.4, 'u54car', 0.5, -0.3], ...]    sounds by the film's own clock: when, which, how loud, on which side (-1 to 1), how quick (1)
     }
     A PICTURE'S OWN WORD (in `on`, or as `hear` on a shot of filmLife.<film>.shots, which wins): what its lens hears, from its cut to the next. A film with no shots of its own: from one of `on`'s moments to the next
       0.4                                  what one hears with them, that much of it
       { stalls: 0.3, road: 1 }             so much of each loop here, whatever they hear over there; [0.3, 0.8, -0.4]: the second number how far off it is heard from (its highs gone: 1 across a valley), the third on which side (-1 to 1). What is not named: as `under` has it
       all, far                             a share of whatever is not named, and how far off; feet: a share of every foot heard, the loops' and the single ones
       voice: 0.6 or [0.6, 0.4, 0.8]        the voices of this picture stand that far from the lens; so much of what comes back from bare walls; and how loud they are left (1)
       sfx: [[0.4, 'u54stir', 0.5, -0.3]]   a sound so many seconds after the cut (before it: under nought): a cue of the film like any other: skipped, faded and warmed as they are
       to: { ... }                          the same words as the picture ends, gone to evenly (a lens that comes nearer)
   ONE FUNCTION SAYS IT ALL (heard), for the game and for whoever measures it: what tools/films/heard.mjs renders is what is played. Nothing here is drawn, nothing waits, nothing is remembered but the levels a film began and ended on, so a seek and a skip land on the same sound */
import { windowsOf } from './shots.mjs';

const IS = (o) => o !== null && typeof o === 'object', c01 = (x) => (x > 0 ? (x < 1 ? x : 1) : 0), smo = (x) => { x = c01(x); return x * x * (3 - 2 * x); }, of3 = (v) => (Array.isArray(v) ? [+v[0], +v[1] || 0, +v[2] || 0] : [+v, 0, 0]), voiceOf = (v) => (Array.isArray(v) ? [+v[0], +v[1] || 0, v[2] == null ? 1 : +v[2]] : [+v || 0, 0, 1]), mix = (a, b, k) => a + (b - a) * k;
const EASE = 0.6, WORDS = ['all', 'far', 'feet', 'voice', 'sfx', 'to'];

/* what a chapter says of one film: { under, on, sfx } */
const saidOf = (S, name) => { const f = (S && S.films && S.films[name]) || {}; return { under: f.under || [], on: f.on || [], sfx: f.sfx || [] }; };
/* a chapter's words laid on a list of shots from outside: each on the picture that stands at its moment, on a phone's list and on a desktop's. (A shot that says `hear` itself is left as its director wrote it) */
export function heardOn(list, words) {
  const L = list.map(q => ({ ...q })), at = [true, false].map(nar => windowsOf(L, nar, 1e9));
  for (const [t, word] of words) for (const W of at) { const w = W.find(q => t >= q[0] - 1e-6 && t < q[1]); if (w && w[2].hear === undefined) w[2].hear = word; }
  return L;
}

/* what a film is heard as, on this kind of screen: { levels(t, was) -> { loop: [how loud, how far, which side] }, voice(t) -> [far, room, how loud], feet(t), cues, names } */
export function heard(S, name, shots, narrow, dur) {
  const { under: base, on, sfx } = saidOf(S, name), beds = S.beds || {}, bad = [];
  const W = shots && shots.length ? windowsOf(heardOn(shots, on), narrow, dur) : [...on].sort((a, b) => a[0] - b[0]).map(([a, hear], i, L) => [a, i + 1 < L.length ? L[i + 1][0] : dur, { hear }]);
  /* how much of a loop one hears who stands with them, from how far and on which side; `was`: how much before the film. (One that is going keeps the distance and the side it had) */
  const under = (b, t, was, i = base.length - 1, none = 0) => { while (i >= 0 && base[i][0] > t) i--; if (i < 0) return [was, 0, 0]; const [t0, o, d = EASE] = base[i], named = o && o[b] != null, [to, far, side] = named ? of3(o[b]) : [none, 0, 0], u = d > 0 ? (t - t0) / d : 1; if (u >= 1 && named) return [to, far, side]; const a = under(b, t0, was, i - 1, none), k = u >= 1 ? 1 : smo(u), q = a[0] > 0.001 ? k : 1; return [mix(a[0], to, k), named ? mix(a[1], far, q) : a[1], named ? mix(a[2], side, q) : a[2]]; };
  const wordAt = (t) => { for (const q of W) if (t >= q[0] - 1e-9 && t < q[1]) return IS(q[2].hear) || typeof q[2].hear === 'number' ? [typeof q[2].hear === 'number' ? { all: q[2].hear } : q[2].hear, c01((t - q[0]) / Math.max(0.05, q[1] - q[0]))] : null; return null; };
  /* (a loop in a picture's word: how much of it, and how far off; not named: `u`, what stands with them) */
  const bedOf = (w, b, u) => { const own = w[b] != null, [s, f, p] = own ? of3(w[b]) : [u[0] * (w.all != null ? +w.all : 1), u[1], u[2]]; return [s, own && Array.isArray(w[b]) ? f : w.far != null ? +w.far : f, p]; };
  const said = (q, f) => { if (!q) return null; const [w, k] = q, a = f(w); if (!w.to) return a; const b = f({ ...w, ...w.to }); return a.map((x, i) => mix(x, b[i], k)); };
  const names = new Set(), cues = sfx.map(([at, kind, vol = 1, pan = 0, rate = 1]) => ({ at: Math.max(0, at), kind, vol, pan, rate }));
  for (const [, o] of base) for (const b in o || {}) if (!beds[b] && b !== 'feet') bad.push(name + ': no bed of that name: ' + b);
  for (const [a, , C] of W) { const w = C.hear; if (!IS(w)) continue; for (const k of [...Object.keys(w), ...Object.keys(w.to || {})]) if (!beds[k] && !WORDS.includes(k)) bad.push(name + ' ' + a.toFixed(2) + ': no such word in `hear`: ' + k);
    for (const [s, kind, vol = 1, pan = 0, rate = 1] of w.sfx || []) cues.push({ at: Math.max(0, a + s), kind, vol, pan, rate }); }
  for (const b in beds) names.add(beds[b][0]); if (S.feet) for (const k of ['few', 'ten', 'run']) if (S.feet[k]) names.add(S.feet[k]);
  /* (a film comes in out of what was heard before it: its first picture's own word too, over the time its first `under` takes) */
  const d0 = base.length && base[0][0] <= 0 ? (base[0][2] == null ? EASE : +base[0][2]) : 0;
  return { cues, bad, names: [...names],
    levels(t, was) { const o = {}, w = wordAt(t); for (const b in beds) { const [n, k = 1] = beds[b], b0 = was && was[n] ? was[n] / k : 0, u = under(b, t, b0), [s, f, p] = said(w, (q) => bedOf(q, b, u)) || u, v = Math.max(0, k * (t < d0 && w && w[0][b] != null ? mix(b0, s, smo(t / d0)) : s)); if (o[n]) { o[n] = [o[n][0] + v, Math.min(o[n][1], f), p]; } else o[n] = [v, c01(f), Math.max(-1, Math.min(1, p))]; } return o; },
    voice(t) { return said(wordAt(t), (q) => voiceOf(q.voice)) || [0, 0, 1]; },
    feet(t) { return under('feet', t, 1, base.length - 1, 1)[0] * (said(wordAt(t), (q) => [q.feet != null ? +q.feet : q.all != null ? of3(q.all)[0] : 1]) || [1])[0]; } };
}

/* what must be unpacked before a film begins: the loops it has a word for, the feet if anybody is to be heard walking, the sounds of its pictures */
export function needs(S, name, shots) {
  const o = { loops: new Set(), kinds: new Set() }; if (!S) return o; const { under, on, sfx } = saidOf(S, name), words = [...on.map(q => q[1]), ...(shots || []).map(q => q && q.hear)].filter(IS); if (!under.length && !words.length && !sfx.length) return o; const beds = S.beds || {};
  for (const w of [...under.map(q => q[1] || {}), ...words, ...words.map(w => w.to || {})]) for (const b in w) if (beds[b]) o.loops.add(beds[b][0]); for (const q of sfx) o.kinds.add(q[1]); for (const w of words) for (const q of w.sfx || []) o.kinds.add(q[1]);
  if (S.feet && !(under.length && under.every(q => q[1] && q[1].feet === 0))) { for (const k of ['few', 'ten', 'run']) if (S.feet[k]) o.loops.add(S.feet[k]); for (const n of S.feet.own || []) o.kinds.add(n); }
  if (S.steps) for (const n of Object.values(S.steps.sounds || {}).flat()) o.kinds.add(n); return o;
}

/* THE FEET: everybody who walks, as [metres from the lens, metres a second, side -1 to 1] -> how loud the three loops are and on which side. A loop holds so many people of one loudness (sound/film/make.py: one of them two metres and a half off is the same in all three): a few of them are the small loop, many the big one, whoever runs the third; one who walks alone is in none of them: his feet are heard one by one */
const NEAR = 2.4, HAS = { few: 3, ten: 10, run: 8 };
export function feetOf(L) {
  let a1 = 0, a2 = 0, r2 = 0, x = 0, q = 0; for (const [d, v, s] of L) { const near = Math.min(1, NEAR / Math.max(0.3, d)), go = smo((v - 0.15) / 0.5), run = smo((v - 2) / 0.7), a = near * go * (1 - run), r = near * run; a1 += a; a2 += a * a; r2 += r * r; x += (s || 0) * (a + r); q += a + r; }
  const n = a2 > 0 ? a1 * a1 / a2 : 0, many = smo((n - 3) / 3); return { few: Math.sqrt(a2 / HAS.few * (1 - many)) * smo((n - 1.05) / 0.9), ten: Math.sqrt(a2 / HAS.ten * many), run: Math.sqrt(r2 / HAS.run), pan: q > 1e-4 ? Math.max(-0.5, Math.min(0.5, 0.6 * x / q)) : 0 };
}

/* ---- THE ENGINE'S HALF. K: { ctx(), master(), bg(), amb(), voices(), speaking(), loop(name): the loop's own nodes, head(name), eye(): his own eyes' place, camera, narrow(): a phone held upright, other(): a picture that is not his own eyes, step(name, vol, side, quick): one step played } */
const LOW = [18000, 900], HOLD = 1.8, CUT = 0.05, PACE = 0.76;
export function hearLib(K) {
  let F = null, over = null, P = null, V = null; const LAST = { t: null, at: {}, v: {}, own: 0, step: 0 }; let FEET = { few: 0, ten: 0, run: 0, pan: 0 };
  const now = () => performance.now() / 1000, ramp = (p, v, s) => { const a = K.ctx(), t = a.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + s); };
  /* THE PLACE'S OWN WAY TO THE SPEAKERS while such a film plays: past the bus that goes down under a voice by as much as the music has to, with a small step back of its own. Changed over only while nobody speaks, when both stand at the same level: nothing is heard of it */
  function road(on) {
    const a = K.ctx(), amb = K.amb(); if (!a || !amb || !K.master()) return; if (!P) { if (!on) return; P = { g: a.createGain(), on: false, k: 1 }; } if (on && F) P.k = c01(+F.S.place); if (P.on === on) return;
    try { amb.disconnect(); if (on) { P.g.gain.cancelScheduledValues(0); P.g.gain.value = K.speaking() ? P.k : 1; amb.connect(P.g); P.g.connect(K.master()); } else { P.g.disconnect(); amb.connect(K.bg()); } P.on = on; } catch (e) { console.warn('filmSound: the place\'s own bus', e); }
  }
  const duck = (on) => { if (P && P.on) ramp(P.g.gain, on ? P.k : 1, on ? 0.12 : 0.45); };
  /* a loop heard from far: its highs gone (a filter laid between it and its side, taken out again when the film is over) */
  function far(name, k) {
    const L = K.loop(name); if (!L || !L.gain || !L.pan || !K.ctx()) return; if (!L.low) { if (!(k > 0)) return; L.low = K.ctx().createBiquadFilter(); L.low.type = 'lowpass'; L.low.Q.value = 0.5; L.low.frequency.value = LOW[0]; try { L.gain.disconnect(); L.gain.connect(L.low); L.low.connect(L.pan); } catch (e) { L.low = null; return; } }
    if (L.lowSet !== k) { L.low.frequency.setTargetAtTime(LOW[0] * Math.pow(LOW[1] / LOW[0], k), K.ctx().currentTime, CUT); L.lowSet = k; }
  }
  function near(name) { const L = K.loop(name); if (!L || !L.low) return; try { L.gain.disconnect(); L.low.disconnect(); L.gain.connect(L.pan); } catch (e) { /* already apart */ } L.low = null; L.lowSet = 0; }
  /* THE VOICES FROM WHERE THE LENS STANDS: beside their own straight way a second one, thinner, softer and with what comes back from bare walls; from one to the other in thirty thousandths of a second. Made the first time a picture asks; at nought the voices have their straight way alone, as ever */
  function walls(a) { const n = Math.floor(a.sampleRate * 1.3), b = a.createBuffer(2, n, a.sampleRate); let s = 54321; const r = () => (s = (s * 16807) % 2147483647) / 1073741823.5 - 1; for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = r() * Math.pow(10, -3 * i / n) * Math.min(1, i / (0.012 * a.sampleRate)); } return b; }
  function voice([k, room, loud = 1]) {
    const a = K.ctx(), v = K.voices(); if (!a || !v || !K.master()) return; if (!V && !(k > 0.001)) return;
    if (!V) { const q = V = { on: false, k: 0, room: -1, dry: a.createGain(), wet: a.createGain(), loud: 1, hp: a.createBiquadFilter(), lp: a.createBiquadFilter(), cv: a.createConvolver(), rm: a.createGain() }; q.hp.type = 'highpass'; q.lp.type = 'lowpass'; q.hp.Q.value = q.lp.Q.value = 0.5; q.cv.buffer = walls(a); q.wet.gain.value = 0; q.rm.gain.value = 0; q.hp.connect(q.lp); q.lp.connect(q.wet); q.lp.connect(q.cv); q.cv.connect(q.rm); }
    if (k > 0.001 && !V.on) { V.on = true; V.off = 0; V.dry.gain.cancelScheduledValues(0); V.dry.gain.value = 1; v.connect(V.dry); V.dry.connect(K.master()); v.disconnect(K.master()); v.connect(V.hp); V.wet.connect(K.master()); V.rm.connect(K.master()); }
    if (!V.on) return;
    if (V.k !== k || V.room !== room || V.loud !== loud) { V.k = k; V.room = room; V.loud = loud; const t = a.currentTime; V.hp.frequency.setTargetAtTime(20 * Math.pow(26, k), t, CUT); V.lp.frequency.setTargetAtTime(18000 * Math.pow(0.16, k), t, CUT); ramp(V.dry.gain, 1 - smo(k / 0.25), 0.03); ramp(V.wet.gain, smo(k / 0.25) * Math.pow(10, k / 20) * loud, 0.03); ramp(V.rm.gain, room * 0.5, 0.05); V.off = k > 0.001 ? 0 : now() + 1.6; }
    if (V.off && now() > V.off) { V.on = false; V.off = 0; try { v.connect(K.master()); v.disconnect(V.dry); v.disconnect(V.hp); V.dry.disconnect(); V.wet.disconnect(); V.rm.disconnect(); } catch (e) { /* already apart */ } }
  }
  /* what the picture just drawn shows of whoever walks (the lens stands in it still), by the wall's clock: a film that waits for the player goes on walking by his hand; in his own eyes' pictures his own feet are under it */
  function look() {
    if (!F || !F.S.feet) return; const t = now(), e = K.camera.matrixWorld.elements, dt = LAST.t == null ? 0 : t - LAST.t, L = []; if (dt < 0 || dt > 0.6) { LAST.at = {}; LAST.v = {}; } LAST.t = t; const put = (n, x, z) => { const p = LAST.at[n], d = p && dt > 1e-4 ? Math.hypot(x - p[0], z - p[1]) / dt : 0; LAST.at[n] = [x, z]; const w = LAST.v[n] = dt > 1e-4 ? (LAST.v[n] || 0) + ((d < 7 ? d : 0) - (LAST.v[n] || 0)) * (1 - Math.exp(-dt / 0.14)) : LAST.v[n] || 0; if (w < 0.1) return; const dx = x - e[12], dz = z - e[14], far = Math.hypot(dx, dz); L.push([far, w, (dx * e[0] + dz * e[2]) / Math.max(0.6, far)]); };
    for (const n of F.S.feet.who || []) { const g = K.head(n); const m = g && g.isObject3D && g.visible ? g.matrixWorld.elements : null; if (m && (!F.S.feet.where || F.S.feet.where(m[12], m[14]))) put(n, m[12], m[14]); else { delete LAST.at[n]; delete LAST.v[n]; } }
    /* (his own feet, where the picture is his own eyes' and they go over the ground: a step every three quarters of a metre, never the same twice running) */
    const y = K.eye(), o = F.S.feet.own; if (y && !K.other()) { const p = LAST.at['*'], d = p && dt > 1e-4 ? Math.hypot(y.x - p[0], y.z - p[1]) : 0; LAST.at['*'] = [y.x, y.z]; if (o && d > 0 && d / dt > 0.3 && d / dt < 7) { LAST.own += d; if (LAST.own > PACE) { LAST.own = 0; LAST.step++; const v = (F.S.feet.k == null ? 1 : F.S.feet.k) * F.H.feet(F.t); if (v > 0.01) K.step(o[(LAST.step * 2 + (LAST.step % 3 === 0 ? 1 : 0)) % o.length], 0.7 * Math.min(1, v), 0.12 * (LAST.step % 2 ? 1 : -1), 0.94 + 0.05 * (LAST.step % 3)); } } } else { delete LAST.at['*']; LAST.own = 0.5; }
    FEET = feetOf(L);
  }
  const lay = (o, t) => { const f = F.S.feet; if (!f) return o; const k = (f.k == null ? 1 : f.k) * F.H.feet(t); for (const q of ['few', 'ten', 'run']) if (f[q]) o[f[q]] = [FEET[q] * k, 0, FEET.pan]; return o; };
  return {
    /* a film begins. S: the chapter's filmSound, shots: that film's, was(name): how loud a loop stands now. Its cues are the film's own from here on */
    begin(S, name, shots, narrow, dur, was) {
      if (F) this.end(); if (!S || !((S.films && S.films[name]) || (shots || []).some(q => q && q.hear !== undefined))) return []; over = null; const H = heard(S, name, shots, narrow, dur); for (const b of H.bad) console.warn('filmSound · ' + b);
      F = { S, name, shots, dur, narrow, H, was: Object.fromEntries(H.names.map(n => [n, was(n)])), t: 0, now: null }; LAST.t = null; LAST.at = {}; LAST.v = {}; FEET = feetOf([]); if (S.place != null) road(true); return H.cues; },
    at(t) { if (!F) return; const nar = K.narrow(); if (nar !== F.narrow) { F.narrow = nar; F.H = heard(F.S, F.name, F.shots, nar, F.dur); }      // (a phone turned over: the other list of pictures; its cues are the film's already)
      if (F.S.place != null && !(P && P.on)) road(true); F.t = t; F.now = lay(F.H.levels(t, F.was), t); voice(F.H.voice(t)); },
    /* another chapter: whatever was still going down is let go of, and everything stands as it did (its loops are the engine's to stop) */
    drop() { if (!F && !over && !(P && P.on) && !(V && V.on)) return; for (const n of F ? F.H.names : over ? over.names : []) near(n); F = null; over = null; if (P && P.on) road(false); if (V && V.on) { voice([0, 0]); V.off = 1; voice([0, 0]); } },
    /* how much of a step is heard in the picture that stands (src/people's too, the ones that sound as a foot lands) */
    feet: () => (F ? F.H.feet(F.t) : 1),
    /* where a step or a picture's own sound goes in to: with the place, so that it steps back under a voice as the place does, and no further (null: the way every sound goes) */
    out: () => (P && P.on ? K.amb() : null),
    /* it is over: its loops go to what the chapter has under its play in two seconds, those play has none of in half a one */
    end() { if (!F) return; over = { from: F.now || {}, at: now(), names: F.H.names, S: F.S }; F = null; voice([0, 0]); FEET = feetOf([]); },
    look, duck, get on() { return !!(F || over); }, get film() { return F && F.name; },
    /* on which side a loop of the chapter's own `ambience` stands now (null: nowhere but where the chapter has it) */
    side(n) { return F && F.now && F.now[n] ? F.now[n][2] || 0 : over && over.from[n] ? 0 : null; },
    /* how loud a loop of the chapter's own `ambience` stands now: as the film has it, or between the two, or as the chapter says */
    level(n, vol) { if (F && F.now) return F.now[n] ? F.now[n][0] : vol; if (over && over.from[n]) return mix(over.from[n][0], vol, smo((now() - over.at) / HOLD)); return vol; },
    /* the loops that are no bed of the chapter's: [name, how loud, side]; and every loop's distance. When the last of it has gone, everything is put back as it was */
    rest(own, set, stop) {
      if (F && F.now) { for (const n in F.now) { const [v, f, p] = F.now[n]; if (!own.has(n)) set(n, v, p); far(n, f); } return; } if (V && V.on) voice([0, 0]); if (P && P.on && !F && !K.speaking()) road(false); if (!over) return;
      const u = now() - over.at; for (const n of over.names) { if (!own.has(n)) set(n, over.from[n] ? over.from[n][0] * (1 - smo(u / 0.5)) : 0); far(n, (over.from[n] ? over.from[n][1] : 0) * (1 - smo(u / 0.4))); }
      if (u > HOLD) { for (const n of over.names) { near(n); if (!own.has(n)) stop(n); } over = null; } },
    needs,
    report: () => ({ film: F && F.name, t: F && F.t, levels: F && F.now && Object.fromEntries(Object.entries(F.now).map(([n, v]) => [n, v.map(x => +(x || 0).toFixed(3))])), feet: FEET, place: P && { on: P.on, k: +P.g.gain.value.toFixed(3) }, voice: V && { on: V.on, k: V.k }, over: !!over })
  };
}
