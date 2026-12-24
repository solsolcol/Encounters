// plant.mjs: the check's own strength. Faults he has named, and ones animators name, laid one at a time into tracks that pass: a real person's and a note's. Each must be caught.
import fs from 'fs'; import { read, judge, NATURAL, HOUSE } from './check.mjs'; const M = new URL('..', import.meta.url).pathname;
const real = JSON.parse(fs.readFileSync(M + 'vid/tracks.json', 'utf8')), own = JSON.parse(fs.readFileSync(M + 'proto/tracks5.json', 'utf8')), cp = (o) => JSON.parse(JSON.stringify(o));
const smo = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const FAULTS = {
  'eyes dart aside and back (R169)': (T) => { const f = T.fps; for (let k = 1; k < 9; k++) { const a = Math.floor(k * T.brow.length / 9), w = Math.round(0.12 * f); for (let j = -2; j < 3 * w; j++) { const q = a + j; if (T.eyes[0][q] !== undefined) { T.eyes[0][q] += 9 * (smo(j / (0.05 * f)) - smo((j - 1.6 * w) / (0.05 * f))); T.open[q] = 1; } } for (let j = 0; j < 6 * w; j++) if (T.open[a + j - 2 * w] !== undefined) T.open[a + j - 2 * w] = 1; } },
  'a body or head trembles (R107)': (T) => { for (let j = 0; j < T.brow.length; j++) T.head[1][j] += 0.5 * Math.sin(j / T.fps * 6.2832 * 6); },
  'a brow jumps in one frame': (T) => { const a = Math.floor(T.brow.length / 2); for (let j = a; j < T.brow.length; j++) T.brow[j] += 3.5; },
  'the smile is switched off': (T) => { const a = Math.floor(T.corner.length / 2); for (let j = 0; j < T.corner.length; j++) T.corner[j] = j < a ? T.corner[j] + 6 : T.corner[j]; },
  'the face held like a mask for a second and a half': (T) => { const a = Math.floor(T.brow.length / 3), w = Math.round(1.5 * T.fps); for (const L of [T.brow, T.corner, ...T.head, ...(T.inner ? [T.inner] : [])]) for (let j = a; j < a + w; j++) L[j] = L[a]; },
  'the lids never close': (T) => { T.open = T.open.map(() => 1); },
  'the lids blink like a shutter (0.03 s)': (T) => { const n = T.open.length; T.open = T.open.map(() => 1); for (let t = 1; t < n / T.fps - 1; t += 2.5) T.open[Math.round(t * T.fps)] = 0; },
  'both sides of the face the same': (T) => { T.browLR = T.browLR.map(() => 0); T.cornerLR = T.cornerLR.map(() => 0); T.corner = T.corner.map((c, j) => c + 3 * Math.sin(j / T.fps)); T.brow = T.brow.map((c, j) => c + 1.2 * Math.sin(j / T.fps * 0.9)); },
  'a brow for every stressed word': (T) => { for (let j = 0; j < T.brow.length; j++) T.brow[j] += 2.2 * Math.max(0, Math.sin(j / T.fps * 6.2832 * 0.9)) ** 2; },
  'the head on a stick': (T) => { T.head = T.head.map(a => a.map((v, j) => 0.0002 * j)); },
  'one side smiles far later (0.3 s)': (T) => { const L = Math.round(0.3 * T.fps); T.corner = T.corner.map((c, j) => c + 7 * smo((j / T.fps - 2) / 0.35) * (1 - smo((j / T.fps - 5) / 0.5))); T.cornerLR = T.corner.map((c, j) => c - (T.corner[Math.max(0, j - L)])); } };
const LIM = { real: NATURAL, own: HOUSE }; const bases = { 'a real person (13 to 40 s)': Object.entries(real).filter(([, T]) => T.brow.length / T.fps > 12.5 && !judge(read(T)).length).map(([, T]) => T), 'the notes (7 to 12 s)': ['ch55k2-0', 'ch55o11-0'].map(k => own[k]) };
let hit = 0, all = 0; for (const [b, L] of Object.entries(bases)) { console.log('==', b, L.length, 'tracks, all clean before'); for (const [say, f] of Object.entries(FAULTS)) { let c = 0, why = ''; for (const T0 of L) { const T = cp(T0); f(T); const j = judge(read(T), [], b.startsWith('the notes') ? HOUSE : NATURAL); if (j.length) { c++; why = j[0]; } } all += L.length; hit += c; console.log('  ', String(c).padStart(2) + '/' + L.length, say, '|', why.slice(0, 90)); } } console.log('caught', hit, 'of', all);
