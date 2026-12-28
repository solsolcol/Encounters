/* what lates.mjs has to be told of episode 5 chapter 5: where its people's heads, its lines and its own words about its faces are. Its films' times are e5c5.json (lates/times.mjs) */
export const source = 'src/chapters/e5/e5c5.js', lines = 'assets/faces-e5c5.json', heads = { cheryl: 'p55cherylh.glb', zavier: 'p55zavh.glb', clerk: 'p55clerk.glb' }, key = (w) => ({ cheryl: 'p55cheryl', zavier: 'p55zav', clerk: 'p55clerk' })[w];
/* the films whose times are read (times.mjs): a vision, an ending's other way of going, only where somebody's face is another in it */
export const timed = ['open', 'knock', 'knockH', 'knockB', 'knockBP', 'glimpse1', 'mirror', 'mirrorHeld', 'mirrorB', 'mirrorBx', 'endA', 'endAp', 'endAx', 'endB', 'endBp', 'endBx', 'endC', 'endCx', 'endD', 'endDx'];
/* a film by the motion check's name for it, and the name the chapter's faces know it by */
export const film = (id) => /^mirrorB/.test(id) ? 'mirrorB' : /^mirror/.test(id) ? 'mirror' : /^knockB/.test(id) ? 'knockB' : /^knock/.test(id) ? 'knock' : /^end/.test(id) ? id[3] : /^glimpse/.test(id) ? 'glimpse' : id;
/* what the chapter hands the engine (its FACE.cast call), taken from its own text and run with what stands round it here: a change of a mood, a person or a mute there is a change here */
export function asks({ src, FACES, THREE, camera, F1, day, cast, book, lookSave }) {
  const a = src.indexOf('const SELF55 = {'), b = src.indexOf('const faceOf = FC55.of', a); if (a < 0 || b < 0) throw new Error("e5c5: the faces' part is not where it was (SELF55 ... FC55.of)"); let K = null; const FACE = { ...FACES, cast: (T, k) => { K = k; return { wrap() {} }; } };
  const q = src.indexOf('const SECS = {'), SECS = new Function('return ' + src.slice(src.indexOf('{', q), src.indexOf('};', q) + 1))();      // (every line's own length: a breath is laid from a line's end)
  new Function('FACE', 'THREE', 'SKT55', 'camera', 'lookSave', 'FB55', 'dayClock', 'F1', 'cast', 'FILMSAPI', 'SECS', 'location', src.slice(a, b))(FACE, THREE, {}, camera, lookSave, book, day, F1, cast, { films: {} }, SECS, { search: '' }); return K;      // (28 Dec 2026: `location`, the page's address: since build 255 the chapter reads its own switches there, and this check stopped with "location is not defined" on every build after it)
}
/* the lines said in play, in the order one looking at everything hears them */
export const playLines = (src) => { const m = src.match(/const HER_LINES = (\{[^}]*\});/); if (!m) throw new Error('e5c5: HER_LINES is not where it was'); return Object.values(new Function('return ' + m[1])()).flat(); };
