/* pieces.mjs · A CHAPTER'S WORLD THAT CAN BE BUILT A PIECE AT A TIME (25 Dec 2026, H-LOAD; the hundred-and-fifteenth seam). A chapter's build(ctx) is one breath: 1.1 s for the finale on a good machine, 4 to 6 s on a phone, and the page is deaf all the
   while. On the title that breath is cut: the engine builds the chapter that CONTINUE opens while he reads, a hundredth of a second at a time, and hears every finger in between. Nobody writes such a build by hand: this file, run by build.py on the
   chapters named below, takes the chapter's own text and gives back the same text with a place to stop before each statement of its build:
       function build(ctx) { A; for (…) { B; } C; }      ->      function* build$(ctx) { … $due()&&(yield);A; for (…) {$due()&&(yield); B; } … }
   with a `build` beside it that runs it to its end in one breath, exactly as before, for everybody who asks for it that way (the advance, the list, a press before the title was done). WHAT IS CUT: the build's own statements, those in its loops too
   (never in a counting loop inside another loop: that is where pixels are); `(() => { … })()` written out in place, and `list.forEach((a, i) => { … })` as a loop over the same list. WHAT IS LEFT WHOLE: every other function, but for the few named here, whose insides
   take longer than a finger may wait: of each a second copy is written beside it, name$, cut the same way, and called where the build can stop; the first stays as it is for every other caller. Which those are is measured: tools/probes/slicecost.mjs names the longest
   pieces. Not a line is added: every line keeps its number. The text in src/ is never touched; a chapter not named here goes into the build byte for byte as it is written.
   NOTHING A FILE BRINGS IS HANDED OVER BEFORE THE LAST PIECE IS LAID (main.js assetBytes, `half`): so nothing of the chapter runs while a name it uses is still to be given its value, just as nothing could while the build was one breath.
     node tools/pieces.mjs <chapter.js> [> out.js]        node tools/pieces.mjs --list        node tools/pieces.mjs --prove (the shapes it must cut and the ones it must refuse) */
import fs from 'node:fs'; import path from 'node:path'; import * as acorn from 'acorn';
/* the chapters cut, each with the functions that are cut inside as well */
export const CUT = { e5c5: ['floorKit', 'roomKit', 'shopRow', 'aboveBuild', 'forecourtWalls', 'flush', 'wPlaster', 'wConcrete', 'wPile', 'wCarpet', 'wVeneer', 'wAsphalt', 'wRug', 'wBoardsUp', 'wBrushed', 'aboveRoofs', 'aboveCity', 'aboveYard', 'hvKit', 'viaduct', 'lifeThings', 'hotelFoot', 'roadThings'] };
const die = (m) => { throw new Error('pieces.mjs: ' + m); }, S = '$due()&&(yield);';
export function cut(src, deep = []) {
  const T = acorn.parse(src, { ecmaVersion: 2022, locations: true }), at = (n) => 'line ' + n.loc.start.line; let B = null, home = null, many = 0;
  const kids = (n) => { const o = []; for (const k in n) { if (k === 'type' || k === 'loc' || k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) { for (const q of v) if (q && typeof q.type === 'string') o.push(q); } else if (v && typeof v.type === 'string') o.push(v); } return o; };
  const fn = (n) => /Function/.test(n.type), text = (n) => src.slice(n.start, n.end), keep = (s) => s.replace(/[^\n]/g, '');
  const find = (n, depth, up) => { if (n.type === 'FunctionDeclaration' && n.id.name === 'build' && depth <= 1) { many++; B = n; home = up; return; } for (const q of kids(n)) find(q, depth + (fn(n) ? 1 : 0), n); }; find(T, 0, null);
  if (many !== 1) die(`${many} functions named build at the chapter's own level, not one`); if (B.generator || B.async) die('its build is written in pieces already');
  if (B.params.length !== 1 || B.params[0].type !== 'Identifier') die('its build does not take one plain name'); if (/\$due|\$each|build\$|\$f\d/.test(src)) die('the names $due, $each, $f1 and build$ are taken');
  /* the functions named: the build's own, or those of the chapter that stand beside it */
  const own = new Map(); for (const L of [home.body, B.body.body]) for (const q of L) if (q.type === 'FunctionDeclaration') own.set(q.id.name, q);
  const names = new Set(deep), D = deep.map(n => own.get(n) || die(`it has no function ${n} beside its build or in it`)); for (const f of D) { if (f.generator || f.async) die(f.id.name + ' is a generator already'); if (new RegExp('\\b' + f.id.name.replace(/\$/g, '\\$') + '\\$').test(src)) die(f.id.name + '$ is taken'); }
  /* does a function use what only itself has */
  const has = (n, what) => what(n) || kids(n).some(q => has(q, what));
  const own_ = (n) => n.type === 'ThisExpression' || (n.type === 'Identifier' && n.name === 'arguments') || n.type === 'AwaitExpression';
  /* one text cut: what is put in and what is taken out, between two places of the source, kept apart for each copy */
  let named = 0; const cutting = (root, list0) => { const op = []; let o = 0; const put = (p, t, k) => op.push([p, p, t, k, o++]), swap = (a, b, t) => op.push([a, b, t, 0, o++]); let stops = 0, calls = 0; const stop = (p) => { put(p, S, 1.7); stops++; };      /* (at one place, the greater number stands further left) */
    /* a word in a place that can stop: calls of the named, and functions written out and called in place */
    const word = (n) => { if (fn(n)) return; if (n.type === 'CallExpression') { const c = n.callee;
        if (c.type === 'Identifier' && names.has(c.name)) { put(n.start, '(yield* ', 1.5); put(c.end, '$', 0); put(n.end, ')', -1); calls++; }
        else if (c.type === 'ArrowFunctionExpression' && !c.async && !c.params.length && !n.arguments.length && c.body.type === 'BlockStatement' && !has(c, own_)) { put(n.start, '(yield* ', 1.5); swap(c.start, c.body.start, 'function* () ' + keep(src.slice(c.start, c.body.start))); put(n.end, ')', -1); calls++; list(c.body.body, 0); return; } }
      for (const q of kids(n)) word(q); };
    /* (`d`: 0 in no loop, 1 in loops that are cut, 2 in one that is not: a counting loop inside another, where pixels are) */
    const list = (L, d) => { for (const q of L) { if (q.type === 'FunctionDeclaration' || q.type === 'EmptyStatement' || q.directive) continue; if (d < 2) stop(q.start); state(q, d); } };
    const loop = (n, d, over) => { const k = d < 1 || (over && d < 2) ? 1 : 2; if (n.type === 'BlockStatement') return list(n.body, k); if (k < 2) { put(n.start, '{', 1.8); stop(n.start); put(n.end, '}', -2); } state(n, k); };
    const state = (n, d) => { switch (n.type) {
      case 'BlockStatement': return list(n.body, d);
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': case 'WhileStatement': case 'DoWhileStatement': for (const k of ['init', 'right', 'test', 'update']) if (n[k]) word(n[k]); return loop(n.body, d, n.type === 'ForOfStatement');
      case 'IfStatement': word(n.test); state(n.consequent, d); if (n.alternate) state(n.alternate, d); return;
      case 'LabeledStatement': return state(n.body, d); case 'TryStatement': list(n.block.body, d); if (n.handler) list(n.handler.body.body, d); if (n.finalizer) list(n.finalizer.body, d); return;
      case 'SwitchStatement': word(n.discriminant); for (const c of n.cases) list(c.consequent, d); return; case 'FunctionDeclaration': return;
      case 'ExpressionStatement': { const c = n.expression, f = c.type === 'CallExpression' && !c.optional && c.callee.type === 'MemberExpression' && !c.callee.computed && !c.callee.optional && c.callee.property.name === 'forEach' && c.arguments.length === 1 ? c.arguments[0] : null;
        if (d < 2 && f && f.type === 'ArrowFunctionExpression' && !f.async && f.params.length > 0 && f.params.length < 3 && f.body.type === 'BlockStatement' && !has(f, own_)) {
          /* (a `return` in it goes on to the next one: a loop's `continue`, by the loop's own name, out of whatever loop it stands in) */
          const [a, i] = f.params, me = '$f' + (++named), back = (q) => { if (fn(q)) return; if (q.type === 'ReturnStatement') { if (q.argument) { swap(q.start, q.argument.start, '{ '); swap(q.argument.end, q.end, '; continue ' + me + '; }'); } else swap(q.start, q.end, 'continue ' + me + ';'); } for (const w of kids(q)) back(w); }; back(f.body);
          put(n.start, me + `: for (const [${i ? text(i) : ''}, ${text(a)}] of $each(`, 1.2); word(c.callee.object); const dot = src.indexOf('.', c.callee.object.end); swap(dot, f.body.start, ')) ' + keep(src.slice(dot, f.body.start))); swap(f.body.end, n.end, keep(src.slice(f.body.end, n.end))); calls++; return list(f.body.body, 1); }
        return word(n); }
      default: return word(n); } };
    list(list0, 0); return { op, stops, calls }; };
  const lay = (a, b, op) => { let out = src.slice(a, b); op.sort((x, y) => y[0] - x[0] || (y[1] > y[0] ? 1 : 0) - (x[1] > x[0] ? 1 : 0) || x[3] - y[3] || y[4] - x[4]); for (const [p, q, t] of op) out = out.slice(0, p - a) + t + out.slice(q - a); return out; };
  const g = B.params[0].name, main = cutting(B, B.body.body), all = []; let stops = main.stops, calls = main.calls;
  /* the copies, on their own function's last line, in one line of their own: their own lines are the first's */
  for (const f of D) { const c = cutting(f, f.body.body); stops += c.stops; calls += c.calls; let t = lay(f.start, f.end, c.op); t = 'function* ' + f.id.name + '$' + t.slice(t.indexOf('(')); all.push([f, t]); }
  const flat = (t) => { const k = acorn.tokenizer(t, { ecmaVersion: 2022 }); let o = '', e = 0; for (const w of k) { const gap = t.slice(e, w.start); o += /\n/.test(gap) || gap.includes('//') || gap.includes('/*') ? ' ' : gap; o += t.slice(w.start, w.end); e = w.end; } return o; };
  const bodyOps = main.op; for (const [f, t] of all) { let q; try { q = flat(t); if (/\n/.test(q)) throw new Error('a line inside a word of it'); acorn.parse(q, { ecmaVersion: 2022 }); } catch (e) { die(`${f.id.name} cannot be written on one line (${e.message})`); } if (f.start > B.start && f.end < B.end) bodyOps.push([f.end, f.end, ' ' + q, 3, 1e9]); }
  let out = lay(B.start, B.end, bodyOps); out = `let $due = () => false; const $each = (L) => { const o = []; L.forEach((v, k) => { o.push([k, v]); }); return o; }; function* build$(${g}) { $due = ${g}.due || (() => false);` + keep(src.slice(B.start, B.body.start)) + out.slice(B.body.start + 1 - B.start) + ` function build(${g}) { const q = build$(${g}); let r = q.next(); while (!r.done) r = q.next(); return r.value; } build.pieces = build$;`;
  const parts = [[B.start, B.end, out]]; for (const [f, t] of all) if (!(f.start > B.start && f.end < B.end)) parts.push([f.end, f.end, ' ' + flat(t)]); parts.sort((x, y) => y[0] - x[0]); let whole = src; for (const [a, b, t] of parts) whole = whole.slice(0, a) + t + whole.slice(b);
  acorn.parse(whole, { ecmaVersion: 2022 }); if (whole.split('\n').length !== src.split('\n').length) die('a line was added'); return { text: whole, stops, calls };
}
/* what it must cut, and what it must refuse: run by hand, and by chaptertest */
export function prove() {
  const T = `(function () { const LOG = []; function far(n) { let s = 0; for (let i = 0; i < n; i++) { s += i; // a word on a line of its own\n } return s; }\n function build(ctx) {\n const L = [], later = () => Z; for (let i = 0; i < 3; i++) L.push(kit(i));\n for (const q of [1, 2]) { if (q === 2) { L.push('two'); continue; } L.push('one'); }\n a: for (const x of [1, 2]) for (const y of [1, 2]) { if (y === 2) continue a; L.push(x * 10 + y); }\n if (L.length) L.push('some'); else L.push('none');\n try { throw 1; } catch (e) { L.push('caught' + e); } finally { L.push('end'); }\n switch (L.length) { case 0: L.push('no'); break; default: L.push('many'); }\n let k = 0; while (k < 2) k++; do k++; while (k < 5);\n const made = (() => { const o = []; for (let i = 0; i < 4; i++) { o.push(i * far(i)); } return o; })();\n (['p', 'q'] || []).forEach((v, i) => { L.push(v + i); L.push(kit(i + 2)); }); new Map([['m', 1]]).forEach((v, key) => { L.push(key + v); });\n [1, 2, 3].forEach((v) => { if (v === 1) return; for (const w of [7, 8]) { if (v === 3 && w === 8) return void L.push('left'); L.push('kept' + v + w); } }); L.push([3, 4].map(q => kit(q)).join(), far(5) + (1, far)(2));\n const Z = 7; function kit(i) { const o = [], w = \`a \${i}\`; for (let j = 0; j < i; j++) { /* here */ o.push(j); }\n return w + o.join('+'); }\n return { L, k, made, z: later() }; }\n window.C = { build }; })();`, bad = [];
  const run = (o, due) => { const w = {}; new Function('window', o.text)(w); let n = 0; const g = w.C.build.pieces({ due: () => due }); for (let r = g.next(); ; r = g.next()) { if (r.done) return [JSON.stringify(r.value), n, JSON.stringify(w.C.build({}))]; if (++n > 9999) throw new Error('never ends'); } };
  const w0 = {}; new Function('window', T)(w0); const plain = JSON.stringify(w0.C.build({})); let few = 0;
  for (const [deep, due] of [[[], true], [['kit', 'far'], true], [['kit', 'far'], false]]) { const o = cut(T, deep), [a, n, whole] = run(o, due); if (a !== plain || whole !== plain) bad.push('another world: ' + a + ' for ' + plain); if (due !== (n > 0)) bad.push(`stopped ${n} times with due ${due}`); if (due && !deep.length) few = n; if (due && deep.length && n <= few) bad.push('the named functions were not cut inside'); if (o.text.split('\n').length !== T.split('\n').length) bad.push('the lines moved'); }
  for (const [w, t, d] of [['no build', '(function () { function other() {} })();', []], ['the name taken', '(function () { function build(ctx) { const $due = 1; return $due; } })();', []], ['a function it has not', '(function () { function build(ctx) { return 1; } })();', ['kit']], ['two builds', '(function () { function build(ctx) { return 1; } function build(c) { return 2; } })();', []]]) { let ok = false; try { cut(t, d); } catch { ok = true; } if (!ok) bad.push('let through: ' + w); }
  return bad;
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) { const a = process.argv.slice(2);
  if (a[0] === '--prove') { const b = prove(); console.log(b.length ? b.join('\n') : 'pieces: cut and refused as it should'); process.exit(b.length ? 1 : 0); } if (a[0] === '--list') { console.log(Object.keys(CUT).join(' ')); process.exit(0); }
  const key = path.basename(a[0], '.js'), r = cut(fs.readFileSync(a[0], 'utf8'), CUT[key] || []); process.stderr.write(`${key}: ${r.stops} places to stop, ${r.calls} calls cut inside\n`); process.stdout.write(r.text); }
