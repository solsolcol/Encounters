/* mix.mjs · ONE FACE, WORKED OUT FROM THE CLOCK (R170: docs/V34.0-FACES-PLAN.md).
   What a person's face does at a moment is a function of three things and nothing else: the SCRIPT (who says which line and when, each line's score, the scene's moods, what happens to them), the CLOCK, and
   where the people stand at that moment. Nothing is remembered from the frame before, so a seek, a skip, a slow phone and a second watching land on the same face to the last bit, in any order, and nothing can lag,
   tremble or snap. A layer hands over two numbers a shape: what it lays there (v) and how much of what lies under it it takes away (c): face = face * (1 - c) + v, one line for every layer. */
import { read } from './track.mjs';

/* THE SHAPES: Apple's fifty-two by their own names (every tool that hears a voice or watches a face writes these), and three of our own a head may also carry; a head without one lets it go */
export const NAMES = ('browDownLeft browDownRight browInnerUp browOuterUpLeft browOuterUpRight cheekPuff cheekSquintLeft cheekSquintRight eyeBlinkLeft eyeBlinkRight eyeLookDownLeft eyeLookDownRight eyeLookInLeft eyeLookInRight eyeLookOutLeft eyeLookOutRight '
  + 'eyeLookUpLeft eyeLookUpRight eyeSquintLeft eyeSquintRight eyeWideLeft eyeWideRight jawForward jawLeft jawOpen jawRight mouthClose mouthDimpleLeft mouthDimpleRight mouthFrownLeft mouthFrownRight mouthFunnel mouthLeft mouthLowerDownLeft '
  + 'mouthLowerDownRight mouthPressLeft mouthPressRight mouthPucker mouthRight mouthRollLower mouthRollUpper mouthShrugLower mouthShrugUpper mouthSmileLeft mouthSmileRight mouthStretchLeft mouthStretchRight mouthUpperUpLeft mouthUpperUpRight noseSneerLeft noseSneerRight tongueOut '
  + 'browInnerUpLeft browInnerUpRight nostrilWideLeft nostrilWideRight jawClench').split(' ');
export const M = NAMES.length, I = Object.fromEntries(NAMES.map((n, i) => [n, i]));
/* how much of each shape a voice keeps for itself while it speaks, and how much an instant's reaction may take of it */
const claimOf = (n) => /^jaw(Open|Left|Right|Forward)$/.test(n) ? 0.96 : /^mouth(Smile|Frown|Dimple)/.test(n) ? 0.55 : /^(mouth|tongue)/.test(n) ? 0.90 : /^(cheekPuff|noseSneer|nostril)/.test(n) ? 0.30 : /^cheek/.test(n) ? 0.20 : 0, CLAIM = Float64Array.from(NAMES, claimOf);

/* THE MUSCLES (FACS) and the shapes each one moves: [shape, how far, side: 0 left, 1 right, 2 both]. 90 a swallow, 91 a breath */
const LR = (n, k) => [[I[n + 'Left'], k, 0], [I[n + 'Right'], k, 1]], ON = (n, k) => [[I[n], k, 2]];
export const AU = { 1: LR('browInnerUp', 1), 2: LR('browOuterUp', 1), 4: LR('browDown', 1), 5: LR('eyeWide', 1), 6: LR('cheekSquint', 1), 7: LR('eyeSquint', 1), 9: LR('noseSneer', 1), 10: LR('mouthUpperUp', 1), 12: LR('mouthSmile', 1), 14: LR('mouthDimple', 1), 15: LR('mouthFrown', 1),
  16: LR('mouthLowerDown', 1), 17: [...ON('mouthShrugLower', 1), ...ON('mouthShrugUpper', 0.35)], 18: ON('mouthPucker', 1), 20: LR('mouthStretch', 1), 22: ON('mouthFunnel', 1), 24: LR('mouthPress', 1), 25: [...LR('mouthLowerDown', 0.30), ...LR('mouthUpperUp', 0.10), ...ON('jawOpen', 0.10)], 26: ON('jawOpen', 0.40),
  28: [...ON('mouthRollLower', 1), ...ON('mouthRollUpper', 0.7)], 31: ON('jawClench', 1), 32: [...ON('mouthRollLower', 0.8), ...LR('mouthUpperUp', 0.07), ...ON('jawOpen', 0.03)], 38: LR('nostrilWide', 1), 43: LR('eyeBlink', 1), 90: [...LR('mouthPress', 0.35), ...ON('mouthShrugLower', 0.22), ...ON('jawForward', 0.08)], 91: [...LR('nostrilWide', 0.35), ...LR('mouthLowerDown', 0.14), ...ON('jawOpen', 0.05)] };
const BEDK = 0.85;      // (they are ordinary people telling a story; the line's own note is what makes it acted)
const AUS = Object.keys(AU).map(Number), SLOT = Object.fromEntries(AUS.map((a, i) => [a, i])), NA = AUS.length;

/* A REAL PERSON'S UPPER FACE UNDER A LINE (R178): brows, lids, cheeks and the wings of the nose, as somebody recorded while talking in the same feeling moved them, from the stretch whose voice rises and falls most like this
   line's (masters/v34.0/faces/learn/beds.py; BEAT, thirty people on Apple's shapes). `BED` is what of a face it holds, both sides alike: each side of ours takes it at its own moment and its own strength */
export const BED = ['browInnerUp', 'browDown', 'browOuterUp', 'eyeSquint', 'eyeWide', 'cheekSquint', 'noseSneer'];
const BEDI = BED.map(n => [I[n + 'Left'], I[n + 'Right']]), BV = new Float64Array(BED.length);

/* the smooth step every coming and going uses: its speed and its change of speed are nothing at both ends */
export const step = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10);
export const window1 = (t, t0, t1, a, b) => step((t - t0) / a) * (1 - step((t - t1) / b));
const soft = (x) => { if (x <= 0) return 0; if (x <= 0.85) return x; const y = (x - 0.85) / 0.15; return 0.85 + 0.15 * y / (1 + y); };      // nothing past its end, its slope unbroken
/* the same number for the same place in a story on every phone (whole-number arithmetic: phones round a sine differently) */
export const chance = (n, seed) => { let h = Math.imul(n | 0, 0x9E3779B1) ^ Math.imul((seed | 0) + 0x7F4A7C15, 0x85EBCA6B); h = Math.imul(h ^ (h >>> 15), 0x2C1B3C6D); h = Math.imul(h ^ (h >>> 12), 0x297A2D39); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const wave = (x) => { x -= Math.floor(x); return x < 0.5 ? step(x * 2) : 1 - step(x * 2 - 1); };      // a slow coming and going, no sine in it: 0 at each whole number, 1 between

/* A PERSON: their resting face, which side of them leads, how uneven they are, how much of a feeling shows on them, how often they blink, how much their head may do. `seed` makes them themselves */
export function person({ seed = 1, rest = {}, lead = null, uneven = 0.12, shows = 1, blink = 3.4, head = 1, eye = 45 } = {}) {
  const left = lead === null ? chance(1, seed) < 0.5 : lead === 'left', skew = [left ? 1 : 1 - uneven, left ? 1 - uneven : 1]; return { seed, rest: Object.entries(rest).map(([n, v]) => { if (I[n] === undefined) throw new Error('no such shape: ' + n); return [I[n], v]; }), late: left ? [0, 0.05] : [0.05, 0], lead: left ? 0 : 1, skew, shows, blink, head, eye }; }
/* two that pull against each other: each gives way by the other's strength */
const AGAINST = [['mouthSmile', 'mouthFrown', 0.9], ['eyeWide', 'eyeSquint', 0.35], ['browOuterUp', 'browDown', 0.35], ['mouthPucker', 'mouthStretch', 0.8], ['mouthFunnel', 'mouthPress', 0.8], ['mouthSmile', 'mouthPucker', 0.45], ['jawOpen', 'mouthPress', 0.85]]
  .flatMap(([a, b, k]) => { const f = (n) => I[n] !== undefined ? [n] : [n + 'Left', n + 'Right'], A = f(a), B = f(b), o = []; for (let i = 0; i < Math.max(A.length, B.length); i++) o.push([I[A[i % A.length]], I[B[i % B.length]], k]); return o; });

/* WHAT HAPPENS TO A FACE IN AN INSTANT, from its own moment: events as a line's score writes them ([muscle, strength, starts, rises, begins to go, goes, ...]), a blink, and what the head does.
   A bang (docs/research MIND 4): the lids shut at once, the mouth pulls, the feeling comes only after 0.4 s */
export const REACT = {
  startle: { ev: [[20, 0.45, 0.05, 0.12, 0.22, 0.55], [25, 0.40, 0.06, 0.14, 0.30, 0.60], [1, 0.55, 0.30, 0.22, 0.75, 0.90], [2, 0.45, 0.30, 0.22, 0.65, 0.80], [5, 0.60, 0.28, 0.18, 0.95, 1.00], [4, 0.25, 0.45, 0.30, 1.00, 0.90], [38, 0.4, 0.2, 0.2, 0.8, 0.8]], blink: [[0.03, 1]], pose: [[0.05, 0.35, 3, 0, 0]] },
  wince: { ev: [[4, 0.84, 0, 0.16, 0.45, 0.60], [7, 0.76, 0, 0.14, 0.45, 0.55], [6, 0.46, 0.02, 0.18, 0.42, 0.55], [9, 0.52, 0.03, 0.18, 0.35, 0.50], [43, 0.45, 0, 0.14, 0.40, 0.45], [20, 0.56, 0.02, 0.16, 0.40, 0.50]], blink: [], pose: [] },
  swallow: { ev: [[90, 1, 0, 0.25, 0.35, 0.35], [24, 0.22, -0.05, 0.25, 0.40, 0.30]], blink: [], pose: [] }
};

/* A SCRIPT, put in order once (`looks: false`: the film's own looks, not the lines'): { say: [{ t, key, score, track }], hear: [{ t, score: { ev, pose } }], mood: [{ t, name, k, secs }], look: [{ t, at, now }], react: [{ t, name, k }], keep: [{ t, to, v: { shape: 0..1 }, a, b }], still: [[t0, t1]], enter: { t, v, secs } } */
export const EYE = { rest: 1.75, most: 1.35, least: 0.30, notice: 0.3, x: 18, y: 12 };      // (R169's own numbers: 45 degrees a second at its quickest, a second and three quarters from one going to the next)
const held = (v, m) => m * Math.max(-1, Math.min(1, v / m));
export function ready(s, feelings) {
  const by = (a) => (a || []).map(x => ({ ...x })).sort((x, y) => x.t - y.t), q = { say: by(s.say), mood: by(s.mood), keep: by(s.keep).map(k => ({ a: 0.35, b: 0.45, ...k, v: Object.entries(k.v).map(([n, v]) => { if (I[n] === undefined) throw new Error('no such shape: ' + n); return [I[n], v]; }) })), enter: s.enter || null, still: (s.still || []).map(x => [...x]), look: [], ev: [], pose: [], beat: [], blink: [], lines: [] }, ask = by(s.look);
  const lay = (E, t, k = 1) => { for (const e of E) q.ev.push([SLOT[e[0]], e[1] * k, t + e[2], e[3], t + e[4], e[5], e[6] || 0, e[7] === undefined ? 1 : e[7], e[8] || 0, e[9] || 0, e[10] || 0]); };
  for (const l of q.say) { const c = l.score; if (!c) continue; lay(c.ev, l.t); for (const p of c.pose) q.pose.push([l.t + p[0], l.t + p[1], p[2], p[3], p[4]]); for (const b of c.beat) q.beat.push([l.t + b[0], b[1], b[2], b[3]]); for (const b of c.blink) q.blink.push([l.t + b[0], b[1]]); if (s.looks !== false) for (const [t, at] of c.look) ask.push({ t: l.t + t, at }); q.lines.push([l.t - 0.6, l.t + c.end]); if (c.still !== null && c.still !== undefined) q.still.push([l.t + c.still, l.t + c.end]); if (c.blank) q.still.push([l.t - 1.4, l.t + c.end + 0.7]); }
  for (const h of by(s.hear)) { lay(h.score.ev, h.t); for (const p of h.score.pose) q.pose.push([h.t + p[0], h.t + p[1], p[2], p[3], p[4]]); for (const b of h.score.beat || []) q.beat.push([h.t + b[0], b[1], b[2], b[3]]); for (const b of h.score.blink || []) q.blink.push([h.t + b[0], b[1]]); }
  for (const r of by(s.react)) { const R = REACT[r.name]; if (!R) throw new Error('no such reaction: ' + r.name); lay(R.ev, r.t, r.k ?? 1); for (const b of R.blink) q.blink.push([r.t + b[0], b[1]]); for (const p of R.pose) q.pose.push([r.t + p[0], r.t + p[1], p[2], p[3], p[4]]); }
  for (const m of q.mood) { const F = feelings[m.name]; if (!F) throw new Error('no such mood: ' + m.name); m.p = Object.entries(F.au).map(([a, v]) => [SLOT[+a], v]); m.w = F.waves ? F.waves[0] : 3.7; }
  /* the eyes: one look at a time, each landed and rested before the next (his R169); a thing already looked at is not looked at again */
  ask.sort((a, b) => a.t - b.t); for (const l of ask) { const p = q.look[q.look.length - 1], t = l.now ? l.t : l.t + EYE.notice; if (p && l.at === p.at) continue; if (p && p.t > t) { p.at = l.at; const o = q.look[q.look.length - 2]; if (o && o.at === p.at) q.look.pop(); } else q.look.push({ at: l.at, t: p ? Math.max(t, p.t + EYE.rest) : t }); }
  for (let j = 0; j + 1 < q.say.length; j++) { const a = q.say[j], b = q.say[j + 1]; if (!a.track || !b.track) continue; const s0 = b.t - b.track.pre; if (a.t - a.track.pre + a.track.secs > s0) a.cut = s0; }
  /* (what they look at reaches the face with the eyes: a small lift of the brows and lids as something new is met, never twice alike) */
  q.look.forEach((l, j) => { if (!j) return; const c = chance(j * 5 + Math.round(l.t * 10), 77), up = c < 0.6; lay([[up ? 1 : 4, 0.10 + 0.10 * c, 0.05, 0.24, 0.55 + 0.4 * c, 0.65], [up ? 2 : 7, 0.09 + 0.08 * c, 0.05, 0.24, 0.45 + 0.4 * c, 0.6]], l.t); });
  q.ev.sort((a, b) => a[2] - b[2]); q.blink.sort((a, b) => a[0] - b[0]); let last = -9; q.blink = q.blink.filter(b => b[0] - last > 0.42 && (last = b[0], true)); return q;
}

/* a blink as real ones are (the mean of 270 measured): down in 0.060 s, shut for 0.062, then open again quickly at first and slowly at the last. `k` stretches the shut part (a tired lid) */
export const lid = (d, k = 1) => { if (d <= 0) return 0; if (d < 0.066) return step(d / 0.066); d -= 0.066 + 0.056 * k; if (d < 0) return 1; const w = Math.sqrt(k), u = d / (0.52 * w); return u >= 1 ? 0 : (0.42 * (1 - step(d / (0.20 * w))) + 0.58 * (1 - step(u))); };
/* what the lids do by themselves: one in every few seconds, one in six a double, the same ones at the same moments always. One that would fall inside a line is left out whole where the line
   has one of its own beside it (`BLINKBY`): so nobody is ever seen longer than twice their own rate without one, less a second and more this (6.4 s at 3.2: the face standard's 6.5; a frightened line has few of its own, and two in a
   row stood 9.6 s open) */
const BLINKBY = 0.9;
export function blinkAt(P, q, t, live = t) {
  let k = 0; for (const b of q.blink) { if (b[0] > t) break; if (t - b[0] < 1.4) k = Math.max(k, lid(t - b[0], b[1])); }
  const n = Math.floor(live / P.blink), off = live - t; for (let i = n - 1; i <= n; i++) { const at = i * P.blink + 0.2 + chance(i, P.seed) * (P.blink - 0.9), a = at - off; if (q.lines.some(l => a > l[0] - 0.5 && a < l[1] + 0.4) && q.blink.some(b => Math.abs(b[0] - a) < BLINKBY)) continue; k = Math.max(k, lid(live - at)); if (chance(i, P.seed + 31) < 0.17) k = Math.max(k, lid(live - at - 0.44)); } return k; }

/* the lids of someone taken over: a third of the way down over eyes that have rolled up (the eye-roll sign of a trance, Spiegel 1972: the white left showing between the iris gone up and a lid come half down), and trembling in short bouts, five or six small beats
   a second (eyelid flutter as seizures and trances have it, 3 to 6 a second), never at rest for long; how far down is mine */
export const hang = (u) => { const b = wave(u / 2.9 + 0.2) * wave(u / 1.7 + 0.61); return 0.30 + 0.05 * wave(u / 4.1) + 0.11 * b * (0.5 + 0.5 * Math.sin(u * 34.0 + 2.0 * Math.sin(u * 5.1))); };
/* THE HEAD: what the feeling holds, and the small beats on the words that matter: [nod, turn, tilt] in degrees, laid over the body's own take by whoever draws it, before the eyes are aimed from it */
export function headAt(P, q, t) {
  const head = [0, 0, 0]; for (const p of q.pose) { if (t < p[0] || t > p[1] + 1.5) continue; const w = window1(t, p[0], p[1], 1.1, 1.5); head[0] += p[2] * w; head[1] += p[3] * w; head[2] += p[4] * w; }
  for (const b of q.beat) { const u = (t - b[0]) / b[2]; if (u <= 0 || u >= 1.7) continue; if (b[3]) { const n = u / 1.7; head[1] += b[1] * (wave(n * 2) - 1.15 * wave(n * 2 - 0.5) * step((n - 0.2) / 0.1) * (1 - step((n - 0.72) / 0.1))) * (1 - step((n - 0.8) / 0.2)); } else head[0] += b[1] * (wave(Math.min(1, u / 1.0)) - 0.2 * (u > 0.8 ? wave(Math.min(1, (u - 0.8) / 0.9)) : 0)); }
  for (let i = 0; i < 3; i++) head[i] *= P.head; return head; }
/* THE FACE AT A MOMENT. `env` is what only the engine knows: `aim(at)` where a thing it looks at stands now, against the face, { x, y } in degrees (null: straight ahead); `heard(line, u)` how far into a line the VOICE
   is (a film may stand still for a choice while the voice goes on: the lips go with the voice, never with the film); `live` the clock of what a living face does by itself, which goes on while a film stands still;
   `gap` this head's own lips: how many millimetres each shape parts them, so that an m shuts on every head; `over` the shot's own word worked out by the shot itself, { w, v: [[shape, 0..1], ...] } (a cry); `asleep` 0 to 1; `taken` 0 to 1, something else holds him (episode 5 chapter 2's friend: his eyes gone up under lids that hang and tremble; what speaks through him has his lips as any voice does); `gain` how much bigger than life they play for this lens (1; more where the face is small in the picture: cast.mjs reach); `under` a murmur that never stops, { track, u, k }: his lips on it where no line is being said; `eyes` where they are, { x, y } in degrees against the face, where the host keeps them itself (a body that walks and turns: the finale's eyesGo, R169). `out`: the shapes; answers { head: [nod, turn, tilt] in degrees, eyes: [x, y] } */
const V = new Float64Array(M), C = new Float64Array(M), S0 = new Float64Array(M), TV = new Float64Array(M + 1), X = [new Float64Array(NA), new Float64Array(NA)], T = [new Float64Array(NA), new Float64Array(NA)];
const lay = (out) => { for (let i = 0; i < M; i++) out[i] = out[i] * (1 - C[i]) + V[i]; }, clear = () => { V.fill(0); C.fill(0); };
const spread = (take) => { for (let a = 0; a < NA; a++) for (const [i, k, s] of AU[AUS[a]]) { const x = s === 2 ? 0.5 * (X[0][a] + X[1][a]) : X[s][a], w = s === 2 ? 0.5 * (T[0][a] + T[1][a]) : T[s][a]; V[i] += x * k; if (take) C[i] = Math.max(C[i], take * w * Math.min(1, k * 2)); } };
const zero = () => { for (const s of [0, 1]) { X[s].fill(0); T[s].fill(0); } };
export function face(P, q, t, env, out) {
  const { aim, heard, gap, over, eyes, asleep = 0, taken = 0, under = null, gain = 1 } = env || {}, live = env && env.live !== undefined ? env.live : t, SHOWS = P.shows * gain; out.fill(0); for (const [i, v] of P.rest) out[i] = v;
  let hush = 0; for (const [a, b] of q.still) hush = Math.max(hush, window1(t, a, b, 0.35, 0.45));      // (gone still: no blink, hardly a breath)
  /* THE SCENE'S MOOD: a slow ground, one passing into the next, breathing a third of itself; and the little that never stops in a living face */
  clear(); zero(); let from = 0; for (let j = q.mood.length - 1; j >= 0; j--) if (t - q.mood[j].t >= (q.mood[j].secs || 2)) { from = j; break; }
  for (let j = from; j < q.mood.length; j++) { const m = q.mood[j]; if (t < m.t) break; const w = step((t - m.t) / (m.secs || 2)); for (const s of [0, 1]) { for (let a = 0; a < NA; a++) X[s][a] *= 1 - w; for (let n = 0; n < m.p.length; n++) { const [a, v] = m.p[n]; X[s][a] += v * (m.k ?? 1) * SHOWS * w * (1 - 0.5 * (1 - 0.8 * hush) * wave((live - P.late[s]) / (m.w + 0.9 * n) + 0.37 * n + chance(n, P.seed))); } } }
  for (const s of [0, 1]) { const u = live - P.late[s], k = 1 - 0.85 * hush; X[s][SLOT[1]] += 0.045 * k * wave(u / 4.3 + P.seed * 0.31); X[s][SLOT[2]] += 0.035 * k * wave(u / 5.9 + P.seed * 0.17); X[s][SLOT[7]] += 0.05 * k * wave(u / 3.7 + P.seed * 0.53); X[s][SLOT[91]] += 0.30 * (1 - 0.6 * hush) * wave(u / 3.9 + P.seed * 0.71); } spread(0); lay(out);
  /* WHAT IS FELT, AND WHAT IS DONE ON A WORD: every event its own muscle, its own start, its own rise and fall; two of one muscle never add past its end */
  clear(); zero(); for (const e of q.ev) { if (e[2] > t) break; if (t > e[4] + e[5] + 0.06) continue; for (const s of [0, 1]) { const u = t - P.late[s]; let w = window1(u, e[2], e[4], e[3], e[5]); if (w <= 0) continue; T[s][e[0]] = 1 - (1 - T[s][e[0]]) * (1 - w); const since = u - e[2] - e[3]; if (e[6] && since > 0) w *= 1 - (1 - e[7]) * step(since / (e[6] * 1.6)); if (e[8] && since > 0) w *= 1 - e[9] * wave(since / e[8]); const ln = e[10] ? (s === P.lead ? Math.max(0, -e[10]) : Math.max(0, e[10])) : 0; X[s][e[0]] = 1 - (1 - X[s][e[0]]) * (1 - Math.min(1, e[1] * SHOWS) * (1 - ln) * w); } } spread(0.55); lay(out);
  /* THE LIFE UNDER THE LINE: laid over what is felt so that neither ever goes past its end, and a little less where a feeling already holds that part of the face */
  for (const l of q.say) { const B = l.track && l.track.bed; if (!B || (l.score && l.score.blank)) continue; const u = heard ? heard(l, t - l.t) : t - l.t; if (u < -0.2 || u > B.secs + 0.2) continue;
    for (const s of [0, 1]) { BV.fill(0); read(B, u - P.late[s], BV); for (let j = 0; j < BV.length; j++) { const i = BEDI[j][s]; out[i] = 1 - (1 - Math.min(1, out[i])) * (1 - Math.min(0.9, BV[j] * BEDK * SHOWS * (1 - 0.8 * hush))); } } }
  /* THE VOICE: the line's own recorded face, and what speech keeps for itself while it speaks (a feeling colours the words; it cannot open an m) */
  const meet = []; if (under && under.k > 0.002) { const K = under.track; TV.fill(0); read(K, under.u + K.pre, TV); clear(); if (K.gap) meet.push([under.k, TV[M] * K.gap]); for (let i = 0; i < M; i++) { V[i] = TV[i] * under.k; C[i] = CLAIM[i] * under.k; } lay(out); }
  for (const l of q.say) { const K = l.track; if (!K) continue; const u = (heard ? heard(l, t - l.t) : t - l.t) + K.pre; if (u < 0 || u > K.secs) continue; const w = window1(u, 0, K.secs - 0.2, 0.16, 0.2); TV.fill(0); read(K, u, TV); clear(); const cut = l.cut === undefined ? 1 : 1 - step((t - l.cut + 0.05) / 0.2); if (K.gap) meet.push([w * cut, TV[M] * K.gap]); for (let i = 0; i < M; i++) { V[i] = TV[i] * cut; C[i] = CLAIM[i] * w * cut; } lay(out); }
  /* THE SHOT'S OWN WORD: over everything but the eyes and the blink */
  for (const k of q.keep) { if (t < k.t || t > k.to + k.b) continue; const w = window1(t, k.t, k.to, k.a, k.b); clear(); for (const [i, v] of k.v) { V[i] = v * w; C[i] = w; } lay(out); }
  if (over && over.w > 0) { clear(); for (const [i, v] of over.v) { V[i] = v * over.w; C[i] = over.w; } lay(out); }
  /* THEY SETTLE: uneven as this person is, two against each other giving way, nothing over the top; and the lips meet where the voice shuts them, by this head's own measure */
  for (let i = 0; i < M; i++) { const n = NAMES[i]; if (n.endsWith('Left')) out[i] *= P.skew[0]; else if (n.endsWith('Right')) out[i] *= P.skew[1]; } S0.set(out); for (const [a, b, k] of AGAINST) { out[a] *= 1 - k * Math.min(1, S0[b]) * 0.5; out[b] *= 1 - k * Math.min(1, S0[a]) * 0.5; }
  out[I.browInnerUp] = Math.max(out[I.browInnerUp], 0.5 * (out[I.browInnerUpLeft] + out[I.browInnerUpRight])); for (let i = 0; i < M; i++) out[i] = soft(out[i]);
  /* (`mouthClose` is the share of an open jaw's gap the lips take back: a voice's own face says it for its own jaw, so 0.9 of it on a jaw this head has hardly opened drove the two lips 24 mm through one another. It is what gives way: more of it where the lips stand open and should be shut, less where they are pressed past what the voice has them) */
  /* A MOUTH OPENS WITH ITS JAW. The voice's own model (it speaks for another face) will part the lips eleven millimetres with the jaw all but shut: on a head with real teeth that is both rows bared, a grimace. In one open moment
     of five its lines asked for that. So at least half of what stands between the lips is the jaw's, and the lower lip gives back what the jaw has taken over */
  if (gap && meet.length && gap[I.jawOpen] > 0) { let j = 0; for (const [w, want] of meet) j = Math.max(j, w * (0.52 * want / gap[I.jawOpen] - out[I.jawOpen])); if (j > 0) { out[I.jawOpen] += j; const L = 0.5 * (out[I.mouthLowerDownLeft] + out[I.mouthLowerDownRight]), G = (gap[I.mouthLowerDownLeft] || 0) + (gap[I.mouthLowerDownRight] || 0); if (L > 1e-4 && G > 0) { const k = 1 - Math.min(0.75, j * gap[I.jawOpen] / (G * L)); out[I.mouthLowerDownLeft] *= k; out[I.mouthLowerDownRight] *= k; } } }
  if (gap && meet.length) { let g = 0, d = 0; for (let i = 0; i < M; i++) if (gap[i]) g += out[i] * gap[i]; for (const [w, want] of meet) d += w * (g > want ? 1 - step(want / 3) : 1) * (g - want) / -gap[I.mouthClose]; const was = out[I.mouthClose], now = Math.max(0, Math.min(1, was + d)); out[I.mouthClose] = now;
    /* (an m said in terror: the closing at its end and the lips still a millimetre apart, held open by the feeling's own muscles. What holds them open gives way by what is left, and only while the voice has them shut) */
    let left = (was + d - now) * -gap[I.mouthClose]; if (left > 0.05) { let op = 0; for (let i = 0; i < M; i++) if (gap[i] > 0) op += out[i] * gap[i]; if (op > 1e-3) { const k = 1 - Math.min(1, left / op); for (let i = 0; i < M; i++) if (gap[i] > 0) out[i] *= k; } } }
  /* THE EYES: on what they last went to, on their way for as long as the way is; the lids with them; the blink over all of it */
  let gx = 0, gy = 0, on = 0; if (eyes) { gx = eyes.x; gy = eyes.y; } else { for (let j = q.look.length - 1; j >= 0; j--) if (t - q.look[j].t > EYE.rest) { on = j; break; }
  for (let j = on; j < q.look.length; j++) { const l = q.look[j]; if (t < l.t) break; const a = aim ? aim(l.at) : null, x = a ? held(a.x, EYE.x) : 0, y = a ? held(a.y, EYE.y) : 0, d = Math.max(EYE.least, Math.min(EYE.most, 1.875 * Math.hypot(x - gx, y - gy) / P.eye)), w = step((t - l.t) / d); gx += (x - gx) * w; gy += (y - gy) * w; }
  gx += 0.30 * (wave(live / 7.3 + P.seed) - 0.5); gy += 0.18 * (wave(live / 5.1 + P.seed * 0.7) - 0.5); } if (taken > 0) { gx *= 1 - taken; gy += (EYE.y - gy) * taken; } const ex = Math.max(-1, Math.min(1, gx / EYE.x)), ey = Math.max(-1, Math.min(1, gy / EYE.y));
  out[I.eyeLookOutLeft] = out[I.eyeLookInRight] = Math.max(0, ex); out[I.eyeLookInLeft] = out[I.eyeLookOutRight] = Math.max(0, -ex); out[I.eyeLookUpLeft] = out[I.eyeLookUpRight] = Math.max(0, ey); out[I.eyeLookDownLeft] = out[I.eyeLookDownRight] = Math.max(0, -ey);
  let open = 1 - taken; for (const [a, b] of q.still) open *= 1 - window1(t, a, b, 0.2, 0.2);
  for (const [B, W, b] of [[I.eyeBlinkLeft, I.eyeWideLeft, blinkAt(P, q, t - 0.008, live - 0.008)], [I.eyeBlinkRight, I.eyeWideRight, blinkAt(P, q, t, live)]]) { const low = out[B] + (1 - out[B]) * 0.30 * Math.max(0, -ey), v = low + (1 - low) * b * open; out[B] = v + (1 - v) * asleep; out[W] *= 1 - out[B]; }
  if (taken > 0) for (const [B, W, s] of [[I.eyeBlinkLeft, I.eyeWideLeft, 0], [I.eyeBlinkRight, I.eyeWideRight, 1]]) { const h = taken * hang(live - P.late[s]); out[B] = 1 - (1 - out[B]) * (1 - h); out[W] *= 1 - h; }
  /* and where they came from: a face handed over (a film to play, play to a film) gives way over `secs` */
  if (q.enter && t < q.enter.t + q.enter.secs) { const w = 1 - step((t - q.enter.t) / q.enter.secs); for (let i = 0; i < M; i++) out[i] += (q.enter.v[i] - out[i]) * w; }
  return { head: headAt(P, q, t), eyes: [gx, gy] };
}
/* a person whose file still has the first eleven shapes: the same face, said in those (blink jaw wide round press smile browUp worry lookX lookY lidUp) */
export function eleven(x, o) { const m = (a, b) => 0.5 * (x[I[a]] + x[I[b]]), c = (v) => v < 0 ? 0 : v > 1 ? 1 : v, inner = 0.5 * (x[I.browInnerUpLeft] + x[I.browInnerUpRight]), knit = m('browDownLeft', 'browDownRight'); o[0] = c(m('eyeBlinkLeft', 'eyeBlinkRight')); o[1] = c(x[I.jawOpen]); o[2] = c(m('mouthStretchLeft', 'mouthStretchRight')); o[3] = c(Math.max(x[I.mouthPucker], x[I.mouthFunnel])); o[4] = c(Math.max(x[I.mouthClose], m('mouthPressLeft', 'mouthPressRight')));
  o[5] = c(m('mouthSmileLeft', 'mouthSmileRight')); o[6] = c(m('browOuterUpLeft', 'browOuterUpRight')); o[7] = c(Math.max(inner, 0.7 * inner + 0.5 * knit)); o[8] = m('eyeLookOutLeft', 'eyeLookInRight') - m('eyeLookInLeft', 'eyeLookOutRight'); o[9] = m('eyeLookUpLeft', 'eyeLookUpRight') - m('eyeLookDownLeft', 'eyeLookDownRight'); o[10] = c(m('eyeWideLeft', 'eyeWideRight')); return o; }
