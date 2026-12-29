/* index.mjs · THE EXPRESSION ENGINE, as main.js hands it to a chapter (`ctx.faces`; R170, 24 Dec 2026: "i want you to greatly improve the level of sophistication and refinement and reactivity and expressiveness of
   all the facial animations ... How do you ensure this can be applied across the entire game across all chapters and episodes?"). One engine for every person in the game, one place: a chapter says who has a face, the
   scenes' moods and when each line is said, and the lips, the brows, the cheeks, the lids, the blinks and the listening come by themselves.
     mix.mjs    a face at a moment, worked out from the script, the clock and the place alone (nothing remembered from the frame before: a seek, a skip and a slow phone land on the same face)
     track.mjs  a voice line's own lips and face, read from the text it is kept as (made here, before the build, from the recording itself: tools/face/voice)
     head.mjs   the engine's fifty-seven movements said in a head's own shapes: folds that come by themselves, lids that follow a squint, lips that never pass through one another
     skin.mjs   the shapes drawn from a list a point, so fifty movements cost a phone less than eleven did
     lids.mjs   the lids as paint on the face's own skin, and the one set of lashes, from open to shut
     surface.mjs what lives on a face besides its shape: lines that come and go, colour, tears, sheen (a chapter's `skin`)
     body.mjs   what the same person's chest, shoulders and hips did at that moment, laid over whatever take plays
     cast.mjs   a chapter's people and their faces: what a chapter asks for (`FACE.cast`), and all it has to do
     plain.mjs  a person of episodes 1 to 4, one body moved by its own chapter: its stage says who (`faced`), the engine lays the face on
     folk.mjs   the people of an older chapter, said in a few lines: whose face moves now and on which body, whom their eyes go to, hair without shine, laid in every film and in play (`FACE.folk`)
   A chapter's lines are one small file (assets/faces-<chapter>.json, made by masters/v34.0/faces/engine/pack.mjs from the acting notes and the finished lips): `book` opens it.
   A chapter that asks for none of this is exactly as it was: nothing here runs, and nothing is fetched. */
import { NAMES, M, I, BED, LIFE, PLAYED, TURNED, BODIED, person, ready, face, headAt, eleven } from './mix.mjs';
import { open } from './track.mjs';
import { fxLay, fxHook, fxSet, fxDepth, edgeHook } from './skin.mjs';
import { aheadKept } from './ahead.mjs';
import { hdOf, hdDrive, hdMouth, hdMouthSet, hdLash } from './head.mjs';
import { castOf } from './cast.mjs';
import { folkOf } from './folk.mjs';
import { plainOf } from './plain.mjs';
const NG = [...NAMES, 'lipGap'];
/* a chapter's lines: `line(key)` its score ({ secs, ev, look, beat, blink, pose, hear ... }, null for a line nobody's face says), `track(key)` its lips, opened once; `beats` what a face does with nothing to say; `life` how real people's faces go on while they listen, by its kinds (null: a file without); `feel` the feelings by their plain words, `feels(who)` the same as that person's own head looks them (R180) */
export function book(J) { const TR = new Map(), L = J.lines || {}, life = J.life ? Object.fromEntries(Object.entries(J.life).map(([k, a]) => [k, a.map(s => open(s, LIFE, true))])) : null; return { life, gap: J.gap || 25, beats: J.beats || [], feel: J.feel || {}, feels: (who) => (J.feelOf && J.feelOf[who] ? { ...J.feel, ...J.feelOf[who] } : J.feel || {}), line: (k) => (Object.prototype.hasOwnProperty.call(L, k) && L[k].s) || null, has: (k) => Object.prototype.hasOwnProperty.call(L, k), names: () => Object.keys(L),
  act(k, who) { const key = k + '|' + (who || ''); if (!TR.has(key)) { const q = Object.prototype.hasOwnProperty.call(L, k) ? L[k] : null, a = q && (who ? q.h && q.h[who] : q.a); let A = null; if (a) { const T = open(a.t, PLAYED, true); A = { T, H: a.r ? open(a.r, TURNED, true) : null, C: a.c ? open(a.c, BODIED, true) : null, G: a.g && a.g.length ? a.g : null, pre: T.pre, secs: T.secs, blink: a.b || [] }; } TR.set(key, A); } return TR.get(key); },
  track(k) { if (!TR.has(k)) { const q = Object.prototype.hasOwnProperty.call(L, k) ? L[k] : null, T = q && q.t ? open(q.t, NG) : null; if (T) { T.gap = J.gap || 25; if (q.b) T.bed = open(q.b, BED); } TR.set(k, T); } return TR.get(k); } }; }
const KEPT = new WeakMap();
export const FACES = { NAMES, M, I, person, ready, face, headAt, eleven, fxLay, fxHook, fxSet, fxDepth, kept: aheadKept, edge: edgeHook, hdOf, hdDrive, hdMouth, hdMouthSet, hdLash, book, cast: castOf, folk(T, K) { return folkOf(T, this, K); }, plain(T, K) { return plainOf(T, this, K); },
  /* ONE FILE OF A MOVING FACE ON TWO BODIES OF THE SAME MAN (Grandmaster Pho seated and standing, `twin` of a chapter's mkPerson): each has a shape and a paint of its own to lay a face on, and the points themselves, the heavy part, are one on the chip */
  twin(T, sm, mat, own) { const g = sm.geometry, q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(g.index); q.morphAttributes = { ...g.morphAttributes }; q.morphTargetsRelative = g.morphTargetsRelative; q.boundingBox = g.boundingBox; q.boundingSphere = g.boundingSphere; q.name = g.name; q.userData = { ...g.userData }; const m = mat.clone(); m.userData = {}; if (own) own(q, m); const o = new T.SkinnedMesh(q, m); o.userData = { ...sm.userData }; return o; },      // (its own words with it: which of the body lies under it, the list its movements are drawn from)
  /* a body's file as it was read, its ready-made list (tools/face/listpack.mjs) opened beside it as `kept`, null where it has none: whether the list is opened here or beside the page; `wait(+1, -1)`: the chapter's own count of what its curtain waits for */
  opened(r, wait) { if (wait) wait(1); const done = () => { if (wait) setTimeout(() => wait(-1), 0); }; if (!KEPT.has(r.scene)) KEPT.set(r.scene, Promise.resolve().then(() => this.kept(r.scene)));      /* (once a file: a man's second body, reading the same file, found its list already taken out, and his lips never moved there) */
    return KEPT.get(r.scene).then((kept) => { done(); return { ...r, kept: kept || null }; }, (x) => { done(); throw x; }); } };
