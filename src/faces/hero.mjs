/* hero.mjs · A HEAD BUILT FOR ACTING, AS THE GAME WEARS IT (v34.0, R196 to R199, 24 Dec 2026: "The current facial animations is simply not aaa game quality"; "it looks like a 25 year old game"). docs/V34.0-HERO-PLAN.md.
   A near body's file may carry, beside the body, a head of its own kind: clean loops round the eyes and the mouth, true balls under real lids, a mouth with an inside, its own sheets, hair in cards. Each piece is a skin on the body's own bones, known by its
   material's name (hero_skin, hero_neck, hero_inside, hero_eyes, hero_clear, hero_wet, hero_lash, hero_hair, hero_fly). This brings the engine's face (mix.mjs, Apple's names) to it, every frame, a pure sum of what is asked:
     const H = heroOf(THREE, meshes)      the pieces found, their movements taken off three.js's hands (skin.mjs fxLay: a list a point); null where the file has no such head
     heroSet(H, o)                        the engine's face `o` laid on every piece: H.w the skin's own strengths by name order, H.look the eyes' turn in radians [across, up]
     heroHook(H, mesh, sh)                the vertex step's part, from each material's onBeforeCompile, last of all
   A movement of the file is one of: an engine's name (the same strength); cheekPuffLeft/Right (the one puff); browWorry*, browOuterDown* (the frightened brow, head.mjs); c_<a>__<b>[__<c>] a correction for movements that stand together (the product of theirs);
   lipMeet0..4 where the file gives its lips' own gaps (extras `gap`, `deep`, `gap0`, `deep0`: what keeps two lips from crossing, and what the voice's shut lips are worked out with). Nothing is remembered from one frame to the next */
import { NAMES, I } from './mix.mjs'; import { fxLay, fxHook, fxSet } from './skin.mjs';
const hsm = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, nameOf = (m) => { const q = [].concat(m.material)[0]; return (q && q.name) || ''; };
export const HEROLOOK = [0.3142, 0.2094];      // (a whole turn of the engine's look: 18 degrees across, 12 up and down)
export function heroOf(THREE, meshes) {
  const P = {}; for (const m of meshes || []) { const n = nameOf(m); if (n.startsWith('hero_')) P[n.slice(5)] = m; } if (!P.skin || !P.skin.morphTargetDictionary) return null;
  const E = P.skin.userData || {}, base = [], at = {}, idx = (n) => { if (!(n in at)) { at[n] = base.length; base.push(n); } return at[n]; };
  for (const k in P) { const D = P[k].morphTargetDictionary; if (D) for (const n in D) if (!n.startsWith('c_')) idx(n); }
  const from = base.map(n => n in I ? I[n] : n === 'cheekPuffLeft' || n === 'cheekPuffRight' ? I.cheekPuff : -1), S = ['Left', 'Right'].map(s => Object.fromEntries(['cheekSquint', 'noseSneer', 'mouthSmile', 'mouthUpperUp', 'eyeSquint', 'browDown', 'browInnerUp', 'browOuterUp', 'browWorry', 'browOuterDown', 'eyeWide', 'eyeBlink', 'mouthFrown'].map(k => [k, k + s in at ? at[k + s] : -1])));
  const five = (T) => { const a = new Float64Array(base.length * 5); for (const n in T || {}) if (n in at) for (let j = 0; j < 5; j++) a[at[n] * 5 + j] = T[n][j]; return a; }, gap = E.gap ? five(E.gap) : null, deep = E.deep ? five(E.deep) : null;
  const mid = gap ? Float64Array.from(NAMES, n => n in at ? gap[at[n] * 5 + 2] : 0) : null; if (mid && !(mid[I.mouthClose] < 0)) throw new Error('a head whose mouthClose does not close');
  const H = { P, base, at, from, S, gap, deep, gap0: E.gap0 || [0, 0, 0, 0, 0], deep0: E.deep0 || [0, 0, 0, 0, 0], mid, b: new Float64Array(base.length), look: [0, 0], L: [], eyes: (P.eyes && P.eyes.userData.eyes) || E.eyes || null };
  for (const k in P) { const m = P[k]; if (!m.morphTargetDictionary || !m.geometry.morphAttributes.position) continue; const X = fxLay(THREE, m, { still: 2e-5 });
    H.L.push({ k, m, X, w: new Float64Array(X.names.length), src: X.names.map(n => n.startsWith('c_') ? n.slice(2).split('__').map(q => { if (!(q in at)) throw new Error('hero: ' + n + ' corrects ' + q + ', which this head has not'); return at[q]; }) : at[n]) }); m.morphTargetInfluences = undefined; m.morphTargetDictionary = undefined; }
  return H;
}
export function heroSet(H, o) {
  const b = H.b, F = H.from; for (let i = 0; i < b.length; i++) b[i] = F[i] >= 0 ? o[F[i]] : 0; const g = (i) => i < 0 ? 0 : b[i];
  for (const s of H.S) {
    /* a muscle saturates: what raises one cheek does not add up without end (head.mjs hdDrive, the same measure) */
    const c = g(s.cheekSquint), n = g(s.noseSneer), own = c + 0.8 * n, room = Math.max(1.05 - 0.35 * g(s.mouthSmile) - 0.30 * g(s.mouthUpperUp), 0.45); if (own > room) { const q = room / own; if (s.cheekSquint >= 0) b[s.cheekSquint] = c * q; if (s.noseSneer >= 0) b[s.noseSneer] = n * (0.5 + 0.5 * q); }
    /* a frightened brow slants: its inner end goes up while the outer comes down */
    const i = g(s.browInnerUp), d = g(s.browDown), u = g(s.browOuterUp), v = i * d; if (s.browWorry >= 0) b[s.browWorry] = Math.min(1, v); if (s.browOuterDown >= 0) b[s.browOuterDown] = Math.min(1, (0.65 * d + 0.30 * v + 0.45 * g(s.cheekSquint) * g(s.mouthSmile)) * (1 - u));
    /* one lid, one place: a lid that comes down gives up what held it wide */
    if (s.eyeWide >= 0 && s.eyeBlink >= 0) b[s.eyeWide] *= 1 - b[s.eyeBlink];
  }
  /* lips that would cross give way, wherever across the mouth they would */
  if (H.gap) for (let j = 0; j < 5; j++) { const q = H.at['lipMeet' + j]; if (q === undefined) break; let e = H.gap0[j], z = H.deep0[j]; for (let i = 0; i < b.length; i++) if (b[i] && i !== q) { e += b[i] * H.gap[i * 5 + j]; z += b[i] * H.deep[i * 5 + j]; } b[q] = e < 0 ? -e * (1 - hsm(z, 1.7, 2.7)) : 0; }
  for (const L of H.L) { const w = L.w; for (let i = 0; i < w.length; i++) { const s = L.src[i]; if (typeof s === 'number') w[i] = b[s]; else { let p = 1; for (const q of s) p *= Math.min(1, b[q]); w[i] = p; } } fxSet(L.X, w); }
  H.look[0] = 0.5 * (o[I.eyeLookOutLeft] + o[I.eyeLookInRight] - o[I.eyeLookInLeft] - o[I.eyeLookOutRight]) * HEROLOOK[0]; H.look[1] = 0.5 * (o[I.eyeLookUpLeft] + o[I.eyeLookUpRight] - o[I.eyeLookDownLeft] - o[I.eyeLookDownRight]) * HEROLOOK[1]; return H;
}
export function heroHook(H, mesh, sh) { const L = H.L.find(q => q.m === mesh); if (L) fxHook(sh, L.X); }
/* how strong one of its movements stands now, by name (a wrinkle, a blush: what the skin's own shader follows) */
export const heroAt = (H, n) => n in H.at ? H.b[H.at[n]] : 0;
