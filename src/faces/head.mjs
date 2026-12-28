/* head.mjs · FROM THE ENGINE'S FACE TO ONE HEAD'S OWN SHAPES (R170, 24 Dec 2026; not in the game yet). mix.mjs says a face in Apple's fifty-two and five of our own. A head made by faces/rig carries those as movements of its own
   skin, and beside them what no script should ever have to ask for: fourteen folds, five small shapes that keep two lips from crossing, a lid that comes down with a squint, an inner mouth that never comes through the skin.
   This is what brings the second from the first, the rules of rig/shapes.py (`drive`, `lipmeet`, `posed`) said for the phone: a few hundred sums a face, nothing remembered from one frame to the next.
     const H = hdOf(faceMesh)                what the head's file says of itself (its shapes' names; how far each parts the lips and sets the lower behind the upper, at five places across the mouth), or null
     hdDrive(H, o)                           the engine's face `o` as this head's strengths, H.w, in the file's own order
     const Z = hdMouth(THREE, mouthMesh, H)  the inner mouth taken off three.js's hands and kept here: 1,800 points; hdMouthSet(Z, H) lays it for H.w
     hdLash(H, lidMesh)                      the lashes' strengths for the same w */
import { NAMES, I } from './mix.mjs';
const hdS = (x, a, b = 1.05) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function hdOf(mesh) {
  const D = mesh && mesh.morphTargetDictionary; if (!D || !('foldNasoLeft' in D) || !('lipMeet0' in D)) return null; const E = mesh.userData || {}, names = []; for (const k in D) names[D[k]] = k; const n = names.length, at = (k) => { if (!(k in D)) throw new Error('head without ' + k); return D[k]; };
  const pick = (T) => { const a = new Float64Array(n * 5); for (const k in T || {}) if (k in D) for (let j = 0; j < 5; j++) a[D[k] * 5 + j] = T[k][j]; return a; };
  const from = names.map(k => k in I ? I[k] : k === 'cheekPuffLeft' || k === 'cheekPuffRight' ? I.cheekPuff : -1), gap = pick(E.gap), deep = pick(E.deep);
  /* how many millimetres each of the ENGINE's shapes parts the lips in their middle: what the voice's shut lips are worked out with (mix.mjs `gap`); the upper lip goes with a raised chin */
  const mid = Float64Array.from(NAMES, (k) => k in D ? gap[D[k] * 5 + 2] : 0); mid[I.mouthShrugLower] += 0.85 * mid[I.mouthShrugUpper]; if (!(mid[I.mouthClose] < 0)) throw new Error('a head whose mouthClose does not close');
  const S = ['Left', 'Right'].map(s => Object.fromEntries(['cheekSquint', 'noseSneer', 'mouthSmile', 'mouthUpperUp', 'eyeSquint', 'mouthDimple', 'browDown', 'browInnerUp', 'browOuterUp', 'mouthFrown', 'foldNaso', 'foldCrow', 'foldUnder', 'foldGlab', 'foldFrown', 'foldNose', 'foldBrowOut'].map(k => [k, at(k + s)])));
  const J = Object.fromEntries(['blink', 'lookX', 'lookY', 'mouthShrugLower', 'mouthShrugUpper', 'foldBrowIn', 'foldChin', 'lipMeet0'].map(k => [k, at(k)])), Q = 'browWorryLeft' in D ? ['Left', 'Right'].map(s => [at('browWorry' + s), at('browOuterDown' + s)]) : null; return { Q, names, n, D, from, gap, deep, gap0: E.gap0 || [0, 0, 0, 0, 0], deep0: E.deep0 || [0, 0, 0, 0, 0], mid, S, J, W: [at('eyeWideLeft'), at('eyeWideRight')], rise: E.rise ? 0.5 * (E.rise[0] + E.rise[1]) : 0.09, w: new Float64Array(n) };
}
export function hdDrive(H, o, made = null, glad = 0) {
  const w = H.w, J = H.J, F = H.from; for (let i = 0; i < H.n; i++) w[i] = F[i] >= 0 ? o[F[i]] : 0;
  let b = 0.5 * (o[I.eyeBlinkLeft] + o[I.eyeBlinkRight]); w[J.lookX] = 0.5 * (o[I.eyeLookOutLeft] + o[I.eyeLookInRight] - o[I.eyeLookInLeft] - o[I.eyeLookOutRight]); w[J.lookY] = 0.5 * (o[I.eyeLookUpLeft] + o[I.eyeLookUpRight] - o[I.eyeLookDownLeft] - o[I.eyeLookDownRight]);
  /* A MUSCLE SATURATES: what raises one cheek, and what raises one lower lid, do not add up without end */
  for (const s of H.S) { const c = w[s.cheekSquint], n = w[s.noseSneer], own = c + 0.8 * n, room = Math.max(1.05 - 0.35 * w[s.mouthSmile] - 0.30 * w[s.mouthUpperUp], 0.45); if (own > room) { const q = room / own; w[s.cheekSquint] = c * q; w[s.noseSneer] = n * (0.5 + 0.5 * q); }
    const up = 0.42 * w[s.cheekSquint] + 0.30 * w[s.noseSneer] + 0.16 * w[s.mouthSmile], e = w[s.eyeSquint]; if (e + up > 0.95) w[s.eyeSquint] = Math.max(0.95 - up, 0.25 * e); }
  /* A FRIGHTENED BROW SLANTS, IT DOES NOT STAND STILL (R180, 24 Dec 2026: "still not polished enough and not expressive enough or nuanced enough"). In fear and in sorrow two muscles pull on one brow, the one that lifts its inner end and
     the one that draws it down and in; added up as movements they only took each other back (4.4 mm up and 4.3 down: her most frightened line had the brows of a calm woman), where on twenty-four actors the inner end goes UP 3.6 mm,
     the middle DOWN 2.0 and the outer end DOWN 2.1 (docs/research/V34.0-FACES-LEARNT.md section 2). So the pair has two movements of its own: the inner end lifted, by how much both are on; and the outer end let down, which nothing here
     could do, with every knit brow, more with a frightened one, and a little with a cheek that rises in a smile */
  if (H.Q) for (let s = 0; s < 2; s++) { const S = H.S[s], i = w[S.browInnerUp], d = w[S.browDown], u = w[S.browOuterUp], v = i * d; w[H.Q[s][0]] = Math.min(1, v); w[H.Q[s][1]] = Math.min(1, (0.65 * d + 0.30 * v + 0.45 * w[S.cheekSquint] * w[S.mouthSmile]) * (1 - u)); }
  /* FOLDS COME WITH WHAT SQUEEZES THEM, late and soft */
  const chin = w[J.mouthShrugLower]; for (const s of H.S) { const c = w[s.cheekSquint], n = w[s.noseSneer], sm = w[s.mouthSmile], sq = w[s.eyeSquint], d = w[s.browDown];
    w[s.foldNaso] = hdS(sm + 0.55 * n + 0.35 * w[s.mouthUpperUp] + 0.30 * c + 0.25 * w[s.mouthDimple], 0.18); w[s.foldCrow] = hdS(0.85 * c + 0.35 * sq + 0.25 * sm, 0.25); w[s.foldUnder] = hdS(0.75 * c + 0.6 * sq + 0.35 * sm, 0.12);
    w[s.foldGlab] = hdS(d + 0.25 * w[s.browInnerUp] * d, 0.2); w[s.foldFrown] = hdS(w[s.mouthFrown] + 0.35 * chin, 0.2); w[s.foldNose] = hdS(n, 0.2); w[s.foldBrowOut] = hdS(w[s.browOuterUp], 0.2); }
  w[J.mouthShrugUpper] = Math.max(0.85 * chin, Math.min(w[J.mouthShrugUpper], chin)); w[J.foldBrowIn] = hdS(0.5 * (w[H.S[0].browInnerUp] + w[H.S[1].browInnerUp]), 0.2); w[J.foldChin] = hdS(chin, 0.15);
  /* A LIFTED LIP IS NOT A GRIN (R180, 24 Dec 2026: "It's moving!", said in terror, was taken for pleasure): on every head made here what raises the upper lip carries the mouth's corner up 3 mm with it, and what wrinkles the nose 6, as much as the lip itself; on a face the corner stays nearly where it is. So where nobody smiles the corners are held down against it, by three fifths */
  for (const s of H.S) { const gl = Math.min(1, 1.6 * w[s.mouthSmile]); if (gl < 1) w[s.mouthFrown] = Math.min(1, w[s.mouthFrown] + (0.40 * w[s.mouthUpperUp] + 0.80 * w[s.noseSneer]) * (1 - gl)); }
  /* a squint brings the upper lid down a fifth of a blink, a knit brow a little; a lid somebody holds up stays up (in fear both are asked for at once: the brow knit, the lower lid tight, the upper raised) */
  const wide = Math.min(1, 0.5 * (w[H.W[0]] + w[H.W[1]])); b += (0.20 * Math.max(w[H.S[0].eyeSquint], w[H.S[1].eyeSquint]) + 0.06 * Math.max(w[H.S[0].browDown], w[H.S[1].browDown])) * (1 - b) * (1 - wide) * (1 - wide); b = Math.max(0, Math.min(1, b));
  /* ONE LID, ONE PLACE. The wide eye raises the lid's skin; the blink paints the lid down over the eye from its edge AT REST. Both at once left a sliver of pale lid between the painted edge and the lashes on the raised one, and at the
     size of a face that sliver broke into dots all along the eye (seen on her fear, 24 Dec 2026). So the two are one height: from the raised edge down. Above the edge at rest it is all skin, below it all paint */
  if (wide > 1e-4) { const up = wide * H.rise, p = b * (1 + up) - up; b = Math.max(0, p); const k = Math.max(0, -p / up); w[H.W[0]] *= k; w[H.W[1]] *= k; } w[J.blink] = b;
  /* A FACE MADE SMILING (`made`, a person's own: mix.mjs person): what of a movement stands in the model itself is taken back from whatever the face does, its folds felt as ever; and the lips are not parted by it. `glad`, 0 to 1: as far as they are, it is left them (mix.mjs gladAt). Absent, nothing here runs */
  if (made && H.made !== made) { H.made = made; H.mi = made.map(([k, v]) => { if (!(k in H.D)) throw new Error('head without ' + k); return [H.D[k], v]; }); H.mg = [0, 1, 2, 3, 4].map(j => Math.max(0, -H.mi.reduce((a, [i, v]) => a + v * H.gap[i * 5 + j], 0))); }
  const mk = made ? 1 - glad : 0; if (made) for (const [i, v] of H.mi) w[i] -= v * mk;
  /* LIPS THAT WOULD CROSS GIVE WAY, by half each, wherever across the mouth they would; one rolled in behind the other does not cross it */
  for (let j = 0; j < 5; j++) { let g = H.gap0[j], z = H.deep0[j]; for (let i = 0; i < H.n; i++) if (w[i]) { g += w[i] * H.gap[i * 5 + j]; z += w[i] * H.deep[i * 5 + j]; } if (made) g -= H.mg[j] * mk; w[J.lipMeet0 + j] = g < 0 ? -g * (1 - hdS(z, 1.7, 2.7)) : 0; if (made) w[J.lipMeet0 + j] -= H.mg[j] * mk; }
  return w;
}
/* THE INNER MOUTH: its movements, and where two of them together would press it past the skin the two's own correction: the deepest one taken, never their sum */
export function hdMouth(THREE, mesh, H) {
  const g = mesh.geometry, A = g.morphAttributes.position, T = mesh.morphTargetDictionary || {}, n = g.attributes.position.count, P0 = new Float32Array(n * 3), p = g.attributes.position, mv = [], pr = []; for (let i = 0; i < n; i++) { P0[i * 3] = p.getX(i); P0[i * 3 + 1] = p.getY(i); P0[i * 3 + 2] = p.getZ(i); }
  const amt = (k) => k in H.D ? [H.D[k], H.D[k]] : [H.D[k + 'Left'], H.D[k + 'Right']];
  let out = null;      // (28 Dec 2026: `~out`, the teeth coming to the lips as these part: tools/face/mouthnew.mjs. A file without it: nothing)
  for (const k in T) { const a = A[T[k]], id = [], d = []; if (k === '~out') { for (let i = 0; i < n; i++) { const z = a.getZ(i); if (z > 1e-6) { id.push(i); d.push(z); } } if (id.length) out = { H, id: Uint16Array.from(id), d: Float32Array.from(d) }; continue; } if (k[0] === '+') { for (let i = 0; i < n; i++) { const z = a.getZ(i); if (z < -1e-6) { id.push(i); d.push(z); } } const [x, y] = k.slice(1).split('+').map(amt); if (id.length) pr.push({ x, y, id: Uint16Array.from(id), d: Float32Array.from(d) }); continue; }
    if (!(k in H.D)) throw new Error('the mouth moves by ' + k + ', the face does not'); for (let i = 0; i < n; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); if (x * x + y * y + z * z > 1e-12) { id.push(i); d.push(x, y, z); } } if (id.length) mv.push({ k: H.D[k], id: Uint16Array.from(id), d: Float32Array.from(d) }); }
  const at = new THREE.BufferAttribute(new Float32Array(P0), 3); at.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', at); g.morphAttributes = {}; mesh.morphTargetInfluences = undefined; mesh.morphTargetDictionary = undefined;
  /* (24 Dec 2026, H-SPEED: 80,000 sums a frame for two people, half of them for a mouth nobody saw.) WORKED OUT WHEN ITS POINTS ARE ASKED FOR, and three asks only for what stands in the picture it is drawing, a mirror's or the screen's; so does whoever reads them otherwise (the motion check) */
  const Z = { mesh, n, P0, at, mv, pr, out, dz: new Float32Array(n), last: new Float64Array(H.n).fill(NaN), raw: at.array, due: false }; Object.defineProperty(at, 'array', { get: () => { if (Z.due) hdMouthLay(Z); return Z.raw; }, set: (a) => { Z.raw = a; } }); return Z;
}
export function hdMouthSet(Z, H) {
  const w = H.w, L = Z.last; let same = true; for (let i = 0; i < H.n; i++) if (w[i] !== L[i]) { same = false; L[i] = w[i]; } if (same) return; Z.due = true; Z.at.needsUpdate = true;
}
function hdMouthLay(Z) {
  Z.due = false; const w = Z.last, a = Z.raw, dz = Z.dz; a.set(Z.P0); dz.fill(0);
  for (const m of Z.mv) { const k = w[m.k]; if (!k) continue; const id = m.id, d = m.d; for (let j = 0; j < id.length; j++) { const i = id[j] * 3, q = j * 3; a[i] += d[q] * k; a[i + 1] += d[q + 1] * k; a[i + 2] += d[q + 2] * k; } }
  for (const c of Z.pr) { const k = Math.min(1, 0.25 * (w[c.x[0]] + w[c.x[1]]) * (w[c.y[0]] + w[c.y[1]])); if (k < 1e-3) continue; const id = c.id, d = c.d; for (let j = 0; j < id.length; j++) { const z = d[j] * k; if (z < dz[id[j]]) dz[id[j]] = z; } }
  for (let i = 0; i < Z.n; i++) a[i * 3 + 2] += dz[i];
  if (Z.out) { const { H, id, d } = Z.out; let g = 0; for (let j = 1; j < 4; j++) { g += H.gap0[j]; for (let i = 0; i < H.n; i++) if (w[i]) g += w[i] * H.gap[i * 5 + j]; } const k = hdS(g / 3, 0.8, 3.0); if (k > 1e-3) for (let j = 0; j < id.length; j++) a[id[j] * 3 + 2] += d[j] * k; }      // (by the mean of the three middle places' openings, millimetres)
}
export function hdLash(H, mesh) { const D = mesh.morphTargetDictionary, W = mesh.morphTargetInfluences, w = H.w; for (const k in D) W[D[k]] = k === 'blinkHalf' ? 4 * w[H.J.blink] * (1 - w[H.J.blink]) : w[H.D[k]] || 0; }
