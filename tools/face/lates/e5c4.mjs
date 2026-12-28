/* what lates.mjs has to be told of episode 5 chapter 4: where its nine people's heads, its lines and its own words about their faces are. Its films' times are e5c4.json (lates/times.mjs) */
const NINE = ['ryan', 'jason', 'lily', 'desmond', 'benny', 'rose', 'meiling', 'ravi', 'mala'];
export const source = 'src/chapters/e5/e5c4.js', lines = 'assets/faces-e5c4.json', heads = { ryan: 'p54ryanhf.glb', jason: 'p54jasonhf.glb', lily: 'p53lilyhf.glb', desmond: 'p53desmondhf.glb', benny: 'p54bennyhf.glb', rose: 'p54rosehf.glb', meiling: 'p54meilinghf.glb', ravi: 'p4ravihf.glb', mala: 'p4malahf.glb' }, key = (w) => heads[w].slice(0, -4);
/* its films (the four endings each in one piece); and the name the chapter's faces know each by */
export const timed = ['open', 'fence', 'turn', 'endA', 'endB', 'endC', 'endD'], film = (id) => /^end/.test(id) ? id[3] : id;
/* what the chapter hands the engine (its FACE54.cast call), taken from its own text and run with what stands round it here: a change of a mood or of a person there is a change here */
export function asks({ src, FACES, THREE, camera, F1, day, cast, book, lookSave }) {
  const a = src.indexOf('const NONE54 = ['), b = src.indexOf('const faceOf = FC54', a); if (a < 0 || b < 0) throw new Error("e5c4: the faces' part is not where it was (NONE54 ... faceOf)"); let K = null; const FACE = { ...FACES, cast: (T, k) => { K = k; return { wrap() {} }; } };
  const table = (name) => { const q = src.indexOf('const ' + name + ' = {'); if (q < 0) throw new Error('e5c4: ' + name + ' is not where it was'); return new Function('return ' + src.slice(src.indexOf('{', q), src.indexOf('};', q) + 1))(); }, SECS = table('SECS');
  const LINES = Object.fromEntries(Object.keys(SECS).map(k => [k, [k.slice(0, 2)]]));      // (of a line only whose it is; whom each looks at is the motion check's, on the film itself)
  new Function('FACE54', 'THREE', 'camera', 'lookSave', 'FB54', 'dayClock', 'F1', 'cast', 'SECS', 'LINES', 'NINE', 'RING_TO', 'LIFE54', 'phase', 'location', src.slice(a, b))(FACE, THREE, camera, lookSave, book, day, F1, cast, SECS, LINES, NINE, {}, { intro: { cut: [] } }, 'ring', { search: '' }); return K;
}
/* what is said in play: nothing of theirs that begins a scene of its own (they speak in films, and in play from where they stand, told by the same code) */
export const playLines = () => [];
