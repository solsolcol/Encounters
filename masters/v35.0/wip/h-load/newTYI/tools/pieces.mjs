/* pieces.mjs · A CHAPTER'S WORLD THAT CAN BE BUILT A PIECE AT A TIME (25 Dec 2026, H-LOAD; the hundred-and-sixteenth seam). A chapter's build(ctx) is one breath: 1.1 s for the finale on a good machine, 4 to 6 s on a phone, and the page is deaf all
   the while. On the title that breath is cut: the engine builds the chapter that CONTINUE opens while he reads, a few thousandths of a second at a time, and hears every finger in between. Nobody writes such a build by hand: this file, run by build.py
   on the chapters named below, takes the chapter's own text and gives back the same text with a place to stop before each statement of its build:
       function build(ctx) { A; for (…) { B; } C; }      ->      function* build$(ctx) { … if ($due()) yield; A; for (…) { if ($due()) yield; B; } … }
   with a `build` beside it that runs it to its end in one breath, exactly as before, for everybody who asks for it that way (setChapter, the advance, a press before the title was done). What is inside the build's own functions is left whole, but for the
   few named here, whose own insides take longer than a finger may wait. Not a line is added: every line keeps its number. The text in src/ is never touched; a chapter not named here goes into the build byte for byte as it is written.
   NOTHING A FILE BRINGS IS HANDED OVER BEFORE THE LAST PIECE IS LAID (main.js assetBytes, `half`): so nothing of the chapter runs while a name it uses is still to be given its value, just as nothing could while the build was one breath.
     node tools/pieces.mjs <chapter.js> [> out.js]        node tools/pieces.mjs --list        node tools/pieces.mjs --prove (the shapes it must cut and the ones it must refuse) */
import fs from 'node:fs'; import path from 'node:path'; import * as acorn from 'acorn';
/* the chapters cut, each with the functions of its build that are cut inside as well */
export const CUT = { e5c5: ['floorKit', 'roomKit'] };
const die = (m) => { throw new Error('pieces.mjs: ' + m); };
export function cut(src, deep = []) {
  const T = acorn.parse(src, { ecmaVersion: 2022, locations: true }), at = (n) => 'line ' + n.loc.start.line; let B = null, many = 0;
  /* every node, with the function it stands in */
  const kids = (n) => { const o = []; for (const k in n) { if (k === 'type' || k === 'loc' || k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) { for (const q of v) if (q && typeof q.type === 'string') o.push(q); } else if (v && typeof v.type === 'string') o.push(v); } return o; };
  const fn = (n) => /Function/.test(n.type);
  const find = (n, depth) => { if (n.type === 'FunctionDeclaration' && n.id.name === 'build' && depth <= 1) { many++; B = n; return; } for (const q of kids(n)) find(q, depth + (fn(n) ? 1 : 0)); }; find(T, 0);
  if (many !== 1) die(`${many} functions named build at the chapter's own level, not one`); if (B.generator || B.async) die('its build is written in pieces already');
  if (B.params.length !== 1 || B.params[0].type !== 'Identifier') die('its build does not take one plain name'); if (/\$due|build\$/.test(src)) die('the names $due and build$ are taken');
  const own = new Map(); for (const q of B.body.body) if (q.type === 'FunctionDeclaration') own.set(q.id.name, q); const D = deep.map(n => own.get(n) || die(`its build has no function ${n} of its own`)); for (const f of D) if (f.generator || f.async) die(f.id.name + ' is a generator already');
  const put = [], add = (p, t, o) => put.push([p, o, t]), S = '$due()&&(yield);';
  /* a list of statements, a place to stop before each; into their own lists too, never into a function */
  const list = (L) => { for (const q of L) { if (q.type === 'FunctionDeclaration' || q.type === 'EmptyStatement' || q.directive) continue; add(q.start, S, 1); state(q); } };
  const body = (n) => { if (n.type === 'BlockStatement') list(n.body); else { add(n.start, '{' + S, 0); state(n); add(n.end, '}', 2); } };
  const state = (n) => { switch (n.type) {
    case 'BlockStatement': return list(n.body);
    case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': case 'WhileStatement': case 'DoWhileStatement': return body(n.body);
    case 'IfStatement': if (n.consequent.type === 'BlockStatement') list(n.consequent.body); else state(n.consequent); if (n.alternate) { if (n.alternate.type === 'BlockStatement') list(n.alternate.body); else state(n.alternate); } return;
    case 'LabeledStatement': return state(n.body); case 'TryStatement': list(n.block.body); if (n.handler) list(n.handler.body.body); if (n.finalizer) list(n.finalizer.body); return;
    case 'SwitchStatement': for (const c of n.cases) list(c.consequent); return; default: } };
  /* the named functions: every word of their name is a plain call from a place that can stop */
  const names = new Set(deep), calls = [];
  const look = (n, canStop, up) => {
    if (n.type === 'Identifier' && names.has(n.name)) { const isName = up && ((up.type === 'MemberExpression' && up.property === n && !up.computed) || (up.type === 'Property' && up.key === n && !up.computed && !up.shorthand) || (up.type === 'FunctionDeclaration' && up.id === n)); if (isName) return;
      if (!(up && up.type === 'CallExpression' && up.callee === n)) die(`${at(n)}: ${n.name} is used otherwise than by a plain call`); if (!canStop) die(`${at(n)}: ${n.name} is called from inside a function that cannot stop`); calls.push(up); return; }
    if (fn(n)) { const can = n === B || D.includes(n); for (const q of kids(n)) look(q, can && q === n.body, n); return; }
    for (const q of kids(n)) look(q, canStop, n); };
  for (const q of kids(B)) look(q, q === B.body, B);
  if (names.size) { const inB = (n) => n.start >= B.start && n.end <= B.end; const all = (n) => { if (n.type === 'Identifier' && names.has(n.name) && !inB(n) && n.name) { /* (another function's own name of the same spelling, outside the build: no matter) */ } for (const q of kids(n)) all(q); }; all(T); }
  for (const c of calls) { add(c.start, '(yield* ', 1.5); add(c.end, ')', -1); }
  list(B.body.body); for (const f of D) { add(f.start + 'function'.length, '*', 0); list(f.body.body); }
  const g = B.params[0].name; add(B.end, ` function build(${g}) { const q = build$(${g}); let r = q.next(); while (!r.done) r = q.next(); return r.value; } build.pieces = build$;`, 3);
  /* laid from the end; and the build's own head, `function build(ctx) {`, gives way to the one in pieces */
  put.sort((a, b) => b[0] - a[0] || b[1] - a[1]); let out = src; for (const [p, , t] of put) out = out.slice(0, p) + t + out.slice(p);
  out = out.slice(0, B.start) + 'function* build$(' + g + ') { const $due = ' + g + '.due || (() => false);' + src.slice(B.start, B.body.start).replace(/[^\n]/g, '') + out.slice(B.body.start + 1);
  acorn.parse(out, { ecmaVersion: 2022 }); if (out.split('\n').length !== src.split('\n').length) die('a line was added'); return { text: out, stops: put.filter(q => q[2].includes(S)).length, calls: calls.length };
}
/* what it must cut, and what it must refuse: run by hand, and by chaptertest */
export function prove() {
  const run = (t, deep, due) => { const o = cut(t, deep), w = {}; new Function('window', o.text)(w); let n = 0; const g = w.C.build.pieces({ due: () => due }), a = []; for (let r = g.next(); ; r = g.next()) { if (r.done) { a.push(r.value); break; } n++; if (n > 9999) throw new Error('never ends'); } return [JSON.stringify(a[0]), n, JSON.stringify(w.C.build({}))]; }, bad = [];
  const T = `(function () { function build(ctx) {\n const L = [], later = () => Z; for (let i = 0; i < 3; i++) L.push(kit(i));\n for (const q of [1, 2]) { if (q === 2) { L.push('two'); continue; } L.push('one'); }\n a: for (const x of [1, 2]) for (const y of [1, 2]) { if (y === 2) continue a; L.push(x * 10 + y); }\n if (L.length) L.push('some'); else L.push('none');\n try { throw 1; } catch (e) { L.push('caught' + e); } finally { L.push('end'); }\n switch (L.length) { case 0: L.push('no'); break; default: L.push('many'); }\n let k = 0; while (k < 2) k++; do k++; while (k < 5);\n const Z = 7; function kit(i) { const o = []; for (let j = 0; j < i; j++) o.push(j); return o.join('+'); }\n return { L, k, z: later() }; }\n window.C = { build }; })();`;
  const plain = (() => { const w = {}; new Function('window', T)(w); return JSON.stringify(w.C.build({})); })();
  for (const [deep, due] of [[[], true], [['kit'], true], [['kit'], false]]) { const [a, n, whole] = run(T, deep, due); if (a !== plain || whole !== plain) bad.push('another world: ' + a + ' for ' + plain); if (due !== (n > 0)) bad.push(`stopped ${n} times with due ${due}`); if (deep.length && due && n < 20) bad.push('the named function was not cut'); }
  const no = [['a function used as a value', 'return [1].map(kit);'], ['called from a function that cannot stop', 'const f = () => kit(1); return f();']]; for (const [w, t] of no) { let ok = false; try { cut(`(function () { function build(ctx) { function kit(i) { return i; } ${t} } })();`, ['kit']); } catch { ok = true; } if (!ok) bad.push('let through: ' + w); }
  for (const [w, t] of [['no build', '(function () { function other() {} })();'], ['the name taken', '(function () { function build(ctx) { const $due = 1; return $due; } })();']]) { let ok = false; try { cut(t); } catch { ok = true; } if (!ok) bad.push('let through: ' + w); }
  return bad;
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) { const a = process.argv.slice(2);
  if (a[0] === '--prove') { const b = prove(); console.log(b.length ? b.join('\n') : 'pieces: cut and refused as it should'); process.exit(b.length ? 1 : 0); } if (a[0] === '--list') { console.log(Object.keys(CUT).join(' ')); process.exit(0); }
  const key = path.basename(a[0], '.js'), r = cut(fs.readFileSync(a[0], 'utf8'), CUT[key] || []); process.stderr.write(`${key}: ${r.stops} places to stop, ${r.calls} calls cut inside\n`); process.stdout.write(r.text); }
