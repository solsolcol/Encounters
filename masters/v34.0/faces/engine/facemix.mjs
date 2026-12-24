/* facemix.mjs · ONE FACE, WORKED OUT FROM THE CLOCK (a study piece for R170, not part of the game).
   What a person's face does at a moment is a function of three things and nothing else: the SCRIPT (what is said, felt, looked at, met with, each with its own start), the CLOCK, and where the
   people stand at that moment. Nothing is remembered from the frame before, so a seek, a skip, a slow phone and a second watching land on the same face to the last bit, in any order.
   A layer hands over two numbers a muscle: what it lays there (v) and how much of what lies under it it takes away (c). 0 lays it on top; 1 has the muscle to itself; between, a share. One line does it all:
        face = face * (1 - c) + v
   and because every v and c comes and goes by the same smooth step, a layer that begins, ends or is cut short by the next one never makes a jump. */
import { read } from './facetrack.mjs';

/* the muscles: Apple's 52 by their own names (every tool that listens to a voice or watches a face writes these) */
export const NAMES = ('browDownLeft browDownRight browInnerUp browOuterUpLeft browOuterUpRight cheekPuff cheekSquintLeft cheekSquintRight eyeBlinkLeft eyeBlinkRight eyeLookDownLeft eyeLookDownRight eyeLookInLeft eyeLookInRight eyeLookOutLeft eyeLookOutRight '
  + 'eyeLookUpLeft eyeLookUpRight eyeSquintLeft eyeSquintRight eyeWideLeft eyeWideRight jawForward jawLeft jawOpen jawRight mouthClose mouthDimpleLeft mouthDimpleRight mouthFrownLeft mouthFrownRight mouthFunnel mouthLeft mouthLowerDownLeft '
  + 'mouthLowerDownRight mouthPressLeft mouthPressRight mouthPucker mouthRight mouthRollLower mouthRollUpper mouthShrugLower mouthShrugUpper mouthSmileLeft mouthSmileRight mouthStretchLeft mouthStretchRight mouthUpperUpLeft mouthUpperUpRight noseSneerLeft noseSneerRight tongueOut').split(' ');
export const M = NAMES.length, I = Object.fromEntries(NAMES.map((n, i) => [n, i]));
/* what kind of muscle each is: how soon it goes against the voice (`lead`, seconds: brows before the word, a smile a little after), how fast it may ever go from nothing to full (`min`, seconds), and how much of it speech keeps for itself while someone speaks (`claim`) */
const KIND = { brow: { lead: 0.14, min: 0.16, claim: 0 }, lid: { lead: 0.10, min: 0.12, claim: 0 }, eye: { lead: 0, min: 0.10, claim: 0 }, cheek: { lead: -0.06, min: 0.22, claim: 0.30 }, nose: { lead: 0.04, min: 0.18, claim: 0.30 }, jaw: { lead: 0, min: 0.12, claim: 0.96 }, lips: { lead: 0, min: 0.10, claim: 0.90 }, corner: { lead: -0.10, min: 0.20, claim: 0.55 } };
const kindOf = (n) => /^brow/.test(n) ? 'brow' : /^eyeLook/.test(n) ? 'eye' : /^eye/.test(n) ? 'lid' : /^cheek/.test(n) ? 'cheek' : /^nose/.test(n) ? 'nose' : /^jaw/.test(n) ? 'jaw' : /^mouth(Smile|Frown|Dimple)/.test(n) ? 'corner' : 'lips';
const KINDS = Object.keys(KIND), KOF = Uint8Array.from(NAMES, n => KINDS.indexOf(kindOf(n))), CLAIM = Float64Array.from(NAMES, n => KIND[kindOf(n)].claim);

/* the smooth step every coming and going uses: speed and change of speed are nothing at both ends; at its middle it goes 1.875 times its mean */
export const step = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10);
/* there from `t0`, in over `a`, out over `b` from `t1` */
export const window1 = (t, t0, t1, a, b) => step((t - t0) / a) * (1 - step((t - t1) / b));
/* nothing over the top: up to 0.85 as it is, then ever less, never past 1 (its slope unbroken) */
const soft = (x) => { if (x <= 0) return 0; if (x <= 0.85) return x; const y = (x - 0.85) / 0.15; return 0.85 + 0.15 * y / (1 + y); };
/* the same number for the same place in a story, on every phone (whole-number arithmetic: no sine, which phones round differently) */
export const chance = (n, seed) => { let h = Math.imul(n | 0, 0x9E3779B1) ^ Math.imul((seed | 0) + 0x7F4A7C15, 0x85EBCA6B); h = Math.imul(h ^ (h >>> 15), 0x2C1B3C6D); h = Math.imul(h ^ (h >>> 12), 0x297A2D39); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };

/* FEELINGS, each a few muscles (stand-ins: their numbers are another piece of the research). `take`: how much of the mood under it a feeling puts away */
export const FEEL = {
  worried: { browInnerUp: 0.75, browDownLeft: 0.30, browDownRight: 0.30, mouthFrownLeft: 0.25, mouthFrownRight: 0.25, mouthPressLeft: 0.2, mouthPressRight: 0.2 },
  afraid: { browInnerUp: 0.8, browOuterUpLeft: 0.45, browOuterUpRight: 0.45, browDownLeft: 0.35, browDownRight: 0.35, eyeWideLeft: 0.8, eyeWideRight: 0.8, mouthStretchLeft: 0.45, mouthStretchRight: 0.45, jawOpen: 0.12, noseSneerLeft: 0.12, noseSneerRight: 0.12 },
  warm: { mouthSmileLeft: 0.42, mouthSmileRight: 0.42, cheekSquintLeft: 0.35, cheekSquintRight: 0.35, eyeSquintLeft: 0.18, eyeSquintRight: 0.18 },
  tired: { eyeBlinkLeft: 0.22, eyeBlinkRight: 0.22, browInnerUp: 0.12, mouthFrownLeft: 0.10, mouthFrownRight: 0.10 },
  doubt: { browDownLeft: 0.40, browOuterUpRight: 0.45, eyeSquintLeft: 0.25, mouthLeft: 0.18, mouthDimpleRight: 0.25 }
};
/* what happens to a face in an instant, and is over: come, stay, go (seconds) */
export const REACT = {
  startle: { a: 0.12, hold: 0.10, b: 0.70, take: 0.5, v: { eyeWideLeft: 0.9, eyeWideRight: 0.9, browInnerUp: 0.7, browOuterUpLeft: 0.6, browOuterUpRight: 0.6, jawOpen: 0.20, mouthStretchLeft: 0.25, mouthStretchRight: 0.25 } },
  wince: { a: 0.14, hold: 0.25, b: 0.55, take: 0.6, v: { eyeSquintLeft: 0.9, eyeSquintRight: 0.9, browDownLeft: 0.7, browDownRight: 0.7, cheekSquintLeft: 0.6, cheekSquintRight: 0.6, noseSneerLeft: 0.4, noseSneerRight: 0.4 } },
  swallow: { a: 0.18, hold: 0.12, b: 0.30, take: 0.3, v: { mouthPressLeft: 0.45, mouthPressRight: 0.45, mouthShrugLower: 0.25, jawForward: 0.10 } }
};
/* two that pull against each other: each gives way by the other's strength */
const AGAINST = [['mouthSmile', 'mouthFrown', 0.9], ['eyeWide', 'eyeSquint', 0.7], ['browOuterUp', 'browDown', 0.45], ['mouthPucker', 'mouthStretch', 0.8], ['mouthFunnel', 'mouthPress', 0.8], ['mouthSmile', 'mouthPucker', 0.45], ['jawOpen', 'mouthPress', 0.85]]
  .flatMap(([a, b, k]) => { const f = (n) => I[n] !== undefined ? [n] : [n + 'Left', n + 'Right'], A = f(a), B = f(b), out = []; for (let i = 0; i < Math.max(A.length, B.length); i++) out.push([I[A[i % A.length]], I[B[i % B.length]], k]); return out; });

const pose = (o) => { const v = []; for (const n in o) { if (I[n] === undefined) throw new Error('no such muscle: ' + n); v.push([I[n], o[n]]); } return v; };
const POSE = Object.fromEntries(Object.entries(FEEL).map(([k, v]) => [k, pose(v)])), RPOSE = Object.fromEntries(Object.entries(REACT).map(([k, r]) => [k, { ...r, v: pose(r.v) }]));

/* A PERSON: their own resting face, how uneven they are, how often they blink. `seed` makes them themselves */
export function person({ seed = 1, rest = {}, uneven = 0.12, blink = 3.4 } = {}) { const skew = new Float64Array(M).fill(1); NAMES.forEach((n, i) => { if (/Left$/.test(n)) skew[i] = 1 - uneven * chance(i, seed); else if (/Right$/.test(n)) skew[i] = 1 - uneven * chance(i, seed + 7); }); return { seed, rest: pose(rest), skew, blink }; }

/* A SCRIPT: everything that happens to one face, each with its own start, in any order as written; `ready` puts it in order and settles what does not depend on the moment.
   { say: [{ t, track }], mood: [{ t, name, k, secs }], feel: [{ t, name, k, a, hold, b }], look: [{ t, at }], react: [{ t, name, k }], keep: [{ t, to, v: {muscle: 0..1}, a, b }], enter: { t, v, secs }, still: [[t0, t1]] } */
export const EYE = { fast: 45, rest: 1.5, notice: 0.3, x: 18, y: 12 };
const held = (v, m) => m * Math.max(-1, Math.min(1, v / m));      // (an eye turns 18 degrees in the head and no further: past that the head goes. So the longest way is landed before the next may begin. His own rule, R169: once, eased, 45 degrees a second at most, then it rests)
export function ready(s) {
  const by = (a) => (a || []).map(x => ({ ...x })).sort((x, y) => x.t - y.t), q = { say: by(s.say), mood: by(s.mood), feel: by(s.feel), react: by(s.react), keep: by(s.keep).map(k => ({ a: 0.35, b: 0.45, ...k, v: pose(k.v) })), enter: s.enter || null, still: s.still || [], look: [] };
  for (const l of by(s.look)) { const p = q.look[q.look.length - 1], t = l.t + EYE.notice; if (p && l.at === p.at) continue; if (p && p.t > t) p.at = l.at; else q.look.push({ at: l.at, t: p ? Math.max(t, p.t + EYE.rest) : t }); }
  for (let j = 0; j + 1 < q.say.length; j++) { const a = q.say[j], b = q.say[j + 1], s0 = b.t - b.track.pre; if (a.t - a.track.pre + a.track.secs > s0) a.cut = s0; }
  for (const f of q.feel) { if (!POSE[f.name]) throw new Error('no such feeling: ' + f.name); f.p = POSE[f.name]; } for (const f of q.mood) f.p = POSE[f.name]; for (const r of q.react) { if (!RPOSE[r.name]) throw new Error('no such reaction: ' + r.name); r.r = RPOSE[r.name]; }
  return q;
}

/* THE FACE AT A MOMENT. `env` is what only the engine knows: `aim(at)` answers where a thing it looks at is now, against the face, { x, y } in degrees (worked out from the bones as they stand; null: straight ahead);
   `heard(line, u)` how far into a line the VOICE is (a film may stand still for a choice, or run slow, while the voice goes on: the lips go with the voice, never with the film); `live` the clock of what a living face does by
   itself, blinks and the eyes' drift, which goes on while a film stands still. A function alone is `aim`; null is none of them. */
const V = new Float64Array(M), C = new Float64Array(M), W8 = new Float64Array(KINDS.length), S0 = new Float64Array(M), TV = new Float64Array(M);
const lay = (out) => { for (let i = 0; i < M; i++) out[i] = out[i] * (1 - C[i]) + V[i]; };
const clear = () => { V.fill(0); C.fill(0); };
export function face(P, q, t, env, out) {
  const aim = typeof env === 'function' ? env : env && env.aim, heard = env && env.heard, live = env && env.live !== undefined ? env.live : t;
  out.fill(0); for (const [i, v] of P.rest) out[i] = v;
  /* MOOD: a slow ground, one passing into the next */
  clear(); let from = 0; for (let j = q.mood.length - 1; j >= 0; j--) if (t - q.mood[j].t >= (q.mood[j].secs || 2)) { from = j; break; }
  for (let j = from; j < q.mood.length; j++) { const m = q.mood[j]; if (t < m.t) break; const w = step((t - m.t) / (m.secs || 2)); for (let i = 0; i < M; i++) V[i] *= 1 - w; for (const [i, v] of m.p) V[i] += v * (m.k ?? 1) * w; } lay(out);
  /* FEELINGS: each kind of muscle goes at its own time; what lies under gives way to them; two that overlap share */
  clear(); let sum = 0;
  for (const f of q.feel) { const a = f.a ?? 0.65, hold = f.hold ?? 1, b = f.b ?? 1.3; if (t < f.t - 0.2 || t > f.t + a + hold + Math.max(b, 0.25) + 0.2) continue; const w0 = window1(t, f.t, f.t + a + hold, a, b); sum += w0;
    for (let k = 0; k < KINDS.length; k++) { const K = KIND[KINDS[k]]; W8[k] = window1(t + K.lead, f.t, f.t + a + hold, Math.max(a, K.min), Math.max(b, K.min)); }
    for (const [i, v] of f.p) V[i] += v * (f.k ?? 1) * W8[KOF[i]]; for (let i = 0; i < M; i++) C[i] += 0.55 * W8[KOF[i]]; }
  if (sum > 1) for (let i = 0; i < M; i++) V[i] /= sum; for (let i = 0; i < M; i++) if (C[i] > 0.55) C[i] = 0.55; lay(out);
  /* THE VOICE: its own track, and the muscles speech keeps for itself while it speaks (a smile still colours the words, it cannot open an m) */
  let talk = 0;
  for (const l of q.say) { const T = l.track, u = (heard ? heard(l, t - l.t) : t - l.t) + T.pre; if (u < 0 || u > T.secs) continue; const w = window1(u, 0, T.secs - 0.2, 0.16, 0.2); talk = Math.max(talk, w); TV.fill(0); read(T, u, TV); clear(); const cut = l.cut === undefined ? 1 : 1 - step((t - l.cut + 0.05) / 0.2), sl = Math.min(1, TV[I.mouthClose]); for (let i = 0; i < M; i++) { V[i] = TV[i] * cut; C[i] = (CLAIM[i] + (CLAIM[i] > 0.8 ? (1 - CLAIM[i]) * sl : 0)) * w * cut; } lay(out); }
  /* WHAT HAPPENS TO THEM */
  for (const r of q.react) { const R = r.r, u = t - r.t; if (u < 0 || u > R.a + R.hold + R.b) continue; const w = window1(u, 0, R.a + R.hold, R.a, R.b); clear(); for (const [i, v] of R.v) V[i] = v * (r.k ?? 1) * w; for (let i = 0; i < M; i++) C[i] = R.take * w * (CLAIM[i] > 0.5 ? 1 - 0.7 * talk : 1); lay(out); }
  /* THE SHOT'S OWN WORD: over everything but the eyes and the blink */
  for (const k of q.keep) { if (t < k.t || t > k.to + k.b) continue; const w = window1(t, k.t, k.to, k.a, k.b); clear(); for (const [i, v] of k.v) { V[i] = v * w; C[i] = w; } lay(out); }
  /* THEY SETTLE: uneven as this person is, two against each other giving way, nothing over the top */
  for (let i = 0; i < M; i++) out[i] *= P.skew[i]; S0.set(out); for (const [a, b, k] of AGAINST) { out[a] *= 1 - k * Math.min(1, S0[b]) * 0.5; out[b] *= 1 - k * Math.min(1, S0[a]) * 0.5; }
  for (let i = 0; i < M; i++) out[i] = soft(out[i]);
  /* THE EYES: on what they last went to, on their way for as long as the way is; then the lids with them, then the blink over all of it */
  let gx = 0, gy = 0, on = 0; for (let j = q.look.length - 1; j >= 0; j--) if (t - q.look[j].t > EYE.rest) { on = j; break; }
  for (let j = on; j < q.look.length; j++) { const l = q.look[j]; if (t < l.t) break; const a = aim ? aim(l.at) : null, x = a ? held(a.x, EYE.x) : 0, y = a ? held(a.y, EYE.y) : 0, D = Math.max(0.12, Math.min(EYE.rest, 1.875 * Math.hypot(x - gx, y - gy) / EYE.fast)), w = step((t - l.t) / D); gx += (x - gx) * w; gy += (y - gy) * w; }
  gx += 0.32 * Math.sin(live * 0.83 + P.seed); gy += 0.18 * Math.sin(live * 1.27 + P.seed); const ex = Math.max(-1, Math.min(1, gx / EYE.x)), ey = Math.max(-1, Math.min(1, gy / EYE.y));
  out[I.eyeLookOutLeft] = out[I.eyeLookInRight] = Math.max(0, ex); out[I.eyeLookInLeft] = out[I.eyeLookOutRight] = Math.max(0, -ex); out[I.eyeLookUpLeft] = out[I.eyeLookUpRight] = Math.max(0, ey); out[I.eyeLookDownLeft] = out[I.eyeLookDownRight] = Math.max(0, -ey);
  let open = 1; for (const [a, b] of q.still) open *= 1 - window1(t, a, b, 0.2, 0.2); const bR = blinkAt(P, live) * open, bL = blinkAt(P, live - 0.008) * open;
  for (const [B, Wd, b] of [[I.eyeBlinkLeft, I.eyeWideLeft, bL], [I.eyeBlinkRight, I.eyeWideRight, bR]]) { const low = out[B] + (1 - out[B]) * 0.30 * Math.max(0, -ey); out[B] = low + (1 - low) * b; out[Wd] *= 1 - out[B]; }
  /* and where they came from: a face handed over (a film to play, play to a film) gives way over `secs`, so nothing snaps where two scripts meet */
  if (q.enter && t < q.enter.t + q.enter.secs) { const w = 1 - step((t - q.enter.t) / q.enter.secs); for (let i = 0; i < M; i++) out[i] += (q.enter.v[i] - out[i]) * w; }
  return out;
}
/* a blink somewhere in every few seconds, one in six a double: a tenth of a second down, two up. The same ones at the same moments, always */
const lid = (d) => d <= 0 || d >= 0.36 ? 0 : d < 0.11 ? step(d / 0.11) : d < 0.14 ? 1 : 1 - step((d - 0.14) / 0.22);
export function blinkAt(P, t) { const n = Math.floor(t / P.blink); let k = 0; for (let i = n - 1; i <= n; i++) { const at = i * P.blink + 0.2 + chance(i, P.seed) * (P.blink - 0.9); k = Math.max(k, lid(t - at)); if (chance(i, P.seed + 31) < 0.17) k = Math.max(k, lid(t - at - 0.44)); } return k; }

/* a person whose file still has the first eleven shapes: the same face, said in those (blink jaw wide round press smile browUp worry lookX lookY lidUp) */
export function eleven(x, o) { const m = (a, b) => 0.5 * (x[I[a]] + x[I[b]]), c = (v) => v < 0 ? 0 : v > 1 ? 1 : v; o[0] = c(m('eyeBlinkLeft', 'eyeBlinkRight')); o[1] = c(x[I.jawOpen]); o[2] = c(m('mouthStretchLeft', 'mouthStretchRight')); o[3] = c(Math.max(x[I.mouthPucker], x[I.mouthFunnel])); o[4] = c(Math.max(x[I.mouthClose], m('mouthPressLeft', 'mouthPressRight')));
  o[5] = c(m('mouthSmileLeft', 'mouthSmileRight')); o[6] = c(m('browOuterUpLeft', 'browOuterUpRight')); o[7] = c(x[I.browInnerUp]); o[8] = m('eyeLookOutLeft', 'eyeLookInRight') - m('eyeLookInLeft', 'eyeLookOutRight'); o[9] = m('eyeLookUpLeft', 'eyeLookUpRight') - m('eyeLookDownLeft', 'eyeLookDownRight'); o[10] = c(m('eyeWideLeft', 'eyeWideRight')); return o; }
