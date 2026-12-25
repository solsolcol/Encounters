/* tools/filmcheck/nodepage.mjs · A PAGE FOR THE MOTION CHECK WITHOUT A BROWSER (25 Dec 2026, R221 to R233: "Find ways to speed it up", "Without compromising any quality of the work"). LEAN=node node tools/filmcheck/filmcheck.mjs ...: the built game is opened in plain Node (the net's own page: masters/v34.0/faces/cast/run/page.mjs,
   its `shelf` in tools/net/net.mjs), one process a page, and answers what the check asks of a page (addInitScript, goto, evaluate, waitForFunction, the errors, the console, close), so all the rest of the check is the very same code: its measures (page.js), its player (play.js), its tables, its lists, its verdict. No browser's place is waited
   for and no graphics are needed. WHAT IS THE SAME: the engine and the chapter as built, three.js, every model's bones, takes and points, the lens; the size of the window, a finger or a mouse. What is not there: a browser's own layout, its paint, its sound; nothing the check reads. Proved beside the browser's own answers: README.md.
     nodePage({ DIST, CH, hooked, phone }) => a context and its one page together      (a function goes over as its text, as a browser's page takes it) */
import path from 'node:path'; import { fork } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); let SHELF = null;
export async function nodePage({ DIST, CH, hooked, phone }) {
  const page = await (SHELF || (SHELF = (async () => (await import(pathToFileURL(path.join(HERE, '../net/net.mjs')).href)).shelf())())), c = fork(fileURLToPath(import.meta.url), ['--page'], { env: { ...process.env, ENC_DIST: path.resolve(DIST) }, execArgv: ['--max-old-space-size=3500'], stdio: ['ignore', 'ignore', 'inherit', 'ipc'], serialization: 'advanced' });
  const wait = new Map(), ears = { pageerror: [], console: [] }, init = [], end = () => { try { c.kill('SIGKILL'); } catch { /* it is gone */ } }; let n = 0, gone = ''; process.once('exit', end);
  c.on('exit', (code) => { process.removeListener('exit', end); gone = 'the page in Node ended (' + code + '): its process is closed'; for (const [, no] of wait.values()) no(new Error(gone)); wait.clear(); });
  c.on('message', (m) => { for (const e of m.errs || []) for (const f of ears.pageerror) f({ message: e }); for (const [t, s] of m.said || []) for (const f of ears.console) f({ type: () => t, text: () => s, location: () => ({ url: '/assets/' }) }); const w = wait.get(m.id); if (!w) return; wait.delete(m.id); if (m.bad !== undefined) w[1](new Error(m.bad)); else w[0](m.v); });
  const ask = (o) => new Promise((ok, no) => { if (gone) return no(new Error(gone)); const id = ++n; wait.set(id, [ok, no]); c.send({ id, ...o }); }), text = (f) => ({ code: typeof f === 'string', f: String(f) });
  const P = { addInitScript: async (f) => { init.push(typeof f === 'string' ? f : '(' + f + ')()'); }, goto: async (url) => ask({ open: { CH, hooked, phone, page, init, q: new URL(url, 'http://localhost').search } }), evaluate: (f, a) => ask({ ...text(f), a }), waitForFunction: (f, a, o = {}) => ask({ ...text(f), until: true, a, ms: o.timeout || 120000 }), on: (k, f) => { if (ears[k]) ears[k].push(f); }, context: () => P, newPage: async () => P, close: async () => end() };
  return P;
}
/* ---- in the page's own process */
if (process.argv[2] === '--page' && process.send) {
  let P = null, seen = 0; const said = [], tick = () => new Promise(r => setImmediate(r)), wall = performance.now.bind(performance);
  const landed = async () => { const E = globalThis.__enc; for (let k = 0; E && E.loads && E.loads().pending > 0 && k < 200000; k++) { await tick(); if (k % 400 === 399) await P.step(0, 1); } }, go = async (ms) => { await landed(); await P.step(ms, 1); };
  const words = () => { const errs = P ? P.errs.slice(seen).map(e => String(e).slice(0, 400)) : []; seen = P ? P.errs.length : 0; return { errs, said: said.splice(0) }; }, of = (s, code) => (code ? () => (0, eval)(s) : (0, eval)('(' + s + ')'));
  /* a page goes on living while something in it is waited for: its clock is moved on until the answer is there */
  const lives = async (v) => { if (!v || typeof v.then !== 'function') return v; let done = 0, r, e; v.then(x => { r = x; done = 1; }, x => { e = x; done = 2; }); while (!done) { await tick(); if (!done) await P.step(16, 1); } if (done === 2) throw e; return r; };
  const open = async ({ CH, hooked, phone, page: at, init, q }) => { const { page, open } = await import(pathToFileURL(at).href), { MUTE } = await import('./feed.mjs'); let first = true;
    page.patch = (f, code) => {
      if (first) { first = false; const def = (o, k, v) => Object.defineProperty(o, k, { value: v, writable: true, configurable: true }), W = globalThis.innerWidth, H = globalThis.innerHeight; history.replaceState(null, '', '/' + q);
        /* (the page is a phone's by itself; a desktop's answers are given it before the game's first line is read: a mouse that hovers, no finger) */
        if (!phone) { delete globalThis.ontouchstart; def(navigator, 'maxTouchPoints', 0); def(navigator, 'userAgent', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'); def(navigator, 'platform', 'Linux x86_64');
          def(globalThis, 'matchMedia', (q) => { const ok = String(q).split(',').some(o => (o.match(/\([^)]*\)/g) || []).every(c => { const m = /\(\s*([\w-]+)\s*(?::\s*([^)]+?)\s*)?\)/.exec(c); if (!m) return false; const n = parseFloat(m[2]); return { pointer: m[2] === 'fine', 'any-pointer': m[2] === 'fine', hover: m[2] === 'hover', 'any-hover': m[2] === 'hover', 'max-width': W <= n, 'min-width': W >= n, 'max-height': H <= n, 'min-height': H >= n, orientation: m[2] === (W < H ? 'portrait' : 'landscape') }[m[1]] || false; })); return { matches: ok, media: String(q), onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }; }); }
        /* (the stand-in graphics answer "no error" by that very name: the game asks it before it copies a picture, and would turn its grading off) */
        const made = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { const g = made.call(this, k, ...a); if (/webgl/.test(k) && !this.__ok) { this.__ok = true; g.getError = () => g.NO_ERROR; } return g; };
        for (const k of ['error', 'warn']) { const real = console[k]; console[k] = (...a) => { said.push([k === 'warn' ? 'warning' : 'error', a.map(x => (x && x.message) || String(x)).join(' ').slice(0, 400)]); return real.apply(console, a); }; }
        /* (the sounds are an empty pack, as the quick check's browsers are given them) */
        const read = globalThis.fetch; globalThis.fetch = (u, o) => /\/(opuspack|audiopack)[^/]*\.bin/.test('/' + String((u && u.url) || u)) ? Promise.resolve(new Response(MUTE, { status: 200 })) : read(u, o);
        for (const s of init) (0, eval)(s); }
      if (f.startsWith(CH + '.')) code = hooked; return code + '\n//# sourceURL=/assets/' + f; };      // (a line of the game's own source is told by its file's address, as in a browser)
    P = await open({ ch: CH, W: phone ? 390 : 960, H: phone ? 844 : 540, DPR: 1 }); const E = globalThis.__enc; if (!E) throw new Error('the game did not open: ' + P.errs.slice(0, 2).join(' | ').slice(0, 300));
    /* nothing is drawn; every place in the world is brought up to date as a drawing would, and no paint is compiled (glstub.js does the same in a browser) */
    const R = E.renderer; R.render = (s, c) => { if (s.matrixWorldAutoUpdate === true) s.updateMatrixWorld(); if (c.parent === null && c.matrixWorldAutoUpdate === true) c.updateMatrixWorld(); }; R.compile = () => new Set(); R.initTexture = () => {}; for (let i = 0; i < 12; i++) await go(50); };
  process.on('message', async (m) => { let v; try {
      if (m.open) await open(m.open);
      else if (m.until) { const f = of(m.f, m.code), t0 = wall(); while (!(v = await lives(f(m.a)))) { if (wall() - t0 > m.ms) throw new Error('waited ' + m.ms / 1000 + ' s for ' + m.f.slice(0, 80)); await go(50); } v = true; }
      else { v = await lives(of(m.f, m.code)(m.a)); await landed(); }
      process.send({ id: m.id, v, ...words() }); } catch (e) { process.send({ id: m.id, bad: String((e && e.message) || e).slice(0, 400), ...words() }); } });
}
