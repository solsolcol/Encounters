/* THE SWALLOWED-CODE SCAN (v33.0, 23 Dec 2026, R156 and R159 of docs/V33.0-E5C5-PLAN.md). A `//` comment laid in the MIDDLE of
   a line turns everything after it on that line into comment: no error from the browser, none from the build, the statements
   simply never run. "Never append a comment onto a line of code in a targeted edit; it can swallow the code" has been a rule
   since v19.5, and it happened again: a remark set in the middle of the city's own line (cityBlocks, build 166) swallowed the
   two statements that give each tower its paint and its crown, live in builds 166 and 167, found only by reading. So it is a check now.
   Every comment is taken from the parser's own reading (acorn's tokenizer: a `//` inside a string, a template or a regular
   expression is no comment), and what stands in it is asked whether it PARSES AS CODE THAT DOES SOMETHING:
     line   a `//` comment with code before it on its line, whose tail (from any word on) is one or more statements that do
            something (an assignment, a call, a declaration, a return, a condition or a loop) written as this game writes
            them: ended by `;` or `}`
     row    the same, whose tail is a row of a list or of an object (`key: value,` / `[..], {..},`) where the code before it
            stands in one: the row is lost from the table
     part   the same, whose tail is a piece of a longer sum or chain (`a + b +`, `x &&`), the line after it going on: the
            piece is lost from the sum
     block  a block comment in the middle of a line of code, whose tail is such statements
     open   a block comment that OPENS TWICE before it closes: the first was never closed, and everything between the two is
            comment
     glsl   a `//` inside a string or a template that is shader code: it swallows the rest of ITS line, or, where the string
            has no line end after it and more is joined on, the rest of the shader
     whole  a line that is only a comment, a remark first and then statements (a remark set at the head of a line of code)
   A comment that quotes code in its prose is not a finding: prose does not parse (two words side by side are a syntax error),
   a call in prose has a space before its bracket, and a quoted assignment does not end in a semicolon at the line's end.
   One finding is one swallowed text, with every file that carries it (the generated chapters carry their parts' lines).
   Exit code 1 on any finding not in ALLOWED (read, understood and kept, with its reason).
   Usage: node tools/swallowscan.mjs [--all] [--weak] [--tools] [files...]     (--all prints the kept ones too; --weak prints
   what nearly passed, for a reader; --tools reads the probes, harnesses and tools as well; files named are read INSTEAD)
          node tools/swallowscan.mjs --prove       plants every kind in a throwaway copy; every one must be caught
          node tools/swallowscan.mjs --dead [files...]   the same family, a reader's list and never a gate: statements that can
          never run (after a return, a throw, a break or a continue in the same list) and names given and never read again */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import * as acorn from 'acorn';
import * as walk from 'acorn-walk';

const ROOT = process.env.SWALLOWSCAN_ROOT || path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const FLAG = (f) => process.argv.includes(f);
const ALL = FLAG('--all'), WEAK = FLAG('--weak'), TOOLS = FLAG('--tools');
/* findings read and kept: `kind|the swallowed text` -> why */
const ALLOWED = new Map([
  /* (read 23 Dec 2026, R159: episode 3 chapter 1's temple stair, the white wall each side of the steps: the outline's last call, `sh.closePath()`, stands inside the remark before
     it. The wall is an extrusion, which closes its outline by itself: made both ways with the stair's own measures it is the same 24 triangles, so nothing a player sees. An older
     chapter, not touched unasked: on the list for Chad. The mend is to put the call before the remark) */
  ['line|sh.closePath();', 'episode 3 chapter 1, the stair walls\' outline: the extrusion closes itself, the same 24 triangles with and without it']
]);

/* ------------------------------------------------------------------ what is read */
const given = process.argv.slice(2).filter(a => !a.startsWith('--'));
const recJs = (dir, re, out = []) => { if (!fs.existsSync(path.join(ROOT, dir))) return out;
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) { const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules') recJs(p, re, out); } else if (re.test(e.name)) out.push(p); }
  return out; };
function sources() {
  if (given.length) return given;
  const out = recJs('src', /\.js$/);
  for (const v of fs.existsSync(path.join(ROOT, 'masters')) ? fs.readdirSync(path.join(ROOT, 'masters')) : []) out.push(...recJs(path.join('masters', v, 'parts'), /\.js$/));
  /* what the tools put into the page: the phone's own check (build.py writes it into dist/hud.html), the edit of three.js, and what the checks run inside the page */
  out.push(...recJs('tools', /\.js$/)); if (fs.existsSync(path.join(ROOT, 'tools/patchthree.mjs'))) out.push('tools/patchthree.mjs');
  if (TOOLS) { for (const f of recJs('tools', /\.(mjs|cjs)$/)) if (!out.includes(f) && f !== 'tools/swallowscan.mjs') out.push(f);      // (never itself: its planted faults are written in it)
    for (const f of fs.readdirSync(ROOT)) if (/\.(mjs|cjs)$/.test(f)) out.push(f); }
  if (fs.existsSync(path.join(ROOT, 'shell.html'))) out.push('shell.html');
  return out;
}

/* ------------------------------------------------------------------ is this text code that does something? */
const OPT = { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true };
const tryParse = (t) => { try { return acorn.parse(t, OPT); } catch { return null; } };
/* (a call in code has its bracket against its name; in prose a space stands between: "as before (v24)") */
const callIsCode = (n, t) => { if (n.type !== 'CallExpression' && n.type !== 'NewExpression') return false; if (n.type === 'NewExpression') return /^new\s+[A-Za-z_$][\w$.]*\(/.test(t.slice(n.start)); return t[n.callee.end] === '(' || t.slice(n.callee.end, n.callee.end + 3) === '?.('; };
function does(ast, t) {
  /* the statements of a text that do something, or 0 */
  let k = 0;
  const ex = (e) => { if (!e) return false;
    if (e.type === 'AssignmentExpression' || e.type === 'UpdateExpression') return true;
    if (e.type === 'CallExpression' || e.type === 'NewExpression') return callIsCode(e, t);
    if (e.type === 'AwaitExpression' || (e.type === 'UnaryExpression' && (e.operator === 'delete' || e.operator === 'void'))) return ex(e.argument) || e.operator === 'delete';
    if (e.type === 'LogicalExpression') return ex(e.right);
    if (e.type === 'ConditionalExpression') return ex(e.consequent) || ex(e.alternate);
    if (e.type === 'SequenceExpression') return e.expressions.some(ex);
    if (e.type === 'ChainExpression') return ex(e.expression);
    return false; };
  for (const s of ast.body) {
    if (s.type === 'ExpressionStatement') { if (ex(s.expression)) k++; }
    else if (s.type === 'VariableDeclaration') k++;
    else if (s.type === 'ReturnStatement' || s.type === 'ThrowStatement' || s.type === 'BreakStatement' || s.type === 'ContinueStatement') k++;
    else if (/^(If|For|ForOf|ForIn|While|DoWhile|Switch|Try)Statement$/.test(s.type)) k++;
    else if (s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') k++;
    else if (s.type === 'BlockStatement') { if (does({ body: s.body }, t)) k++; }
    else if (s.type === 'LabeledStatement') { if (does({ body: [s.body] }, t)) k++; }
  }
  return k;
}
/* the places in a comment a swallowed piece could begin at: its start, and after every blank, bracket or stop */
const starts = (t) => { const out = []; for (let i = 0; i < t.length; i++) if (/[A-Za-z_$([{!+\-'"`}\])~]/.test(t[i]) && (i === 0 || /[\s)\].;:,}|]/.test(t[i - 1]))) out.push(i); return out; };
const JSWORD = /^(return|if|for|while|const|let|var|function|class|throw|break|continue|switch|try|do|delete|await|new)\b/;
/* the longest tail of `t` that is statements: { at, text, n, strong } */
function tailCode(t) {
  for (const p of starts(t)) {
    const raw = t.slice(p), cut = raw.replace(/^[\s})\];,]+/, ''); if (!cut) continue;
    const lead = raw.length - cut.length;                                    // (closers first: `}); next();`)
    const a = tryParse(cut); if (!a || !a.body.length) continue;
    const n = does(a, cut); if (!n) continue;
    const end = cut.trimEnd(), last = end[end.length - 1];
    /* as this game writes a statement: ended by `;` or `}`; a bare word that is also English (`return`, `if`, `do`, `new`) is no code by itself */
    const words = /^(return|break|continue)\s*;?$/.test(end);
    const strong = (last === ';' || (last === '}' && (end.includes(';') || JSWORD.test(end)))) && !words;      // (a bare `{ tex, set(text) }` is the shape of what a function gives, told in a remark)
    return { at: p + lead, text: end, n, strong };
  }
  return null;
}
/* a row of a table: `key: value,` in an object, `[..], {..}, '..',` in a list */
function tailRow(t, inObj) {
  const end = t.trimEnd(); if (!end.endsWith(',')) return null;
  for (const p of starts(t)) { const cut = end.slice(p); if (!cut) continue;
    const a = tryParse(inObj ? '({' + cut + '})' : '[' + cut + ']'); if (!a) continue;
    const e = a.body[0] && a.body[0].expression; if (!e) continue;
    const list = inObj ? e.properties : e.elements; if (!list || !list.length) continue;
    const solid = (v) => v && /^(Object|Array|Arrow|Function|Call|New|Template)/.test(v.type) || (v && v.type === 'Literal' && (typeof v.value === 'number' || (typeof v.value === 'string' && inObj)));
    const line = (v) => v && v.type === 'Literal' && typeof v.value === 'string' && (/[;{}=]/.test(v.value) || list.length > 1);   // (a shader's own line, or a run of names, in a list)
    if (list.some(q => solid(inObj ? q.value : q) || (!inObj && line(q)))) return { at: p, text: cut, n: list.length, strong: true }; }
  return null;
}
/* a piece of a longer sum or chain: the tail ends on an operator, the next line going on */
function tailPart(t) {
  const end = t.trimEnd(); if (!/(\+|\*|&&|\|\||\?|\?\?|%)$/.test(end) || /\+\+$/.test(end)) return null;
  for (const p of starts(t)) { const cut = end.slice(p); if (/^[+\-*%&|?]+$/.test(cut)) break;
    const a = tryParse('(' + cut + (end.endsWith('?') ? ' 0 : 0)' : ' 0)')); if (a) return { at: p, text: cut, n: 1, strong: true }; }
  return null;
}
/* shader code read as script: its types become `let`, its precision words go */
const asJs = (g) => g.replace(/\b(highp|mediump|lowp|uniform|varying|attribute|in|out|inout|flat|const)\s+/g, '').replace(/\b(float|int|uint|bool|[biu]?vec[234]|mat[234](x[234])?|sampler\w+)\s+(?=[A-Za-z_])/g, 'let ').replace(/\bdiscard\b/g, 'return');

/* a comment that opens again before it closes: a fault only where what stands before the second opening is CODE (a heading laid over an older heading, a
   mark quoted in prose, a path's star are not): the place of that code in the text, or -1 */
function openCode(t, css = false) { for (let i = t.indexOf('/*'); i >= 0; i = t.indexOf('/*', i + 2)) { const b = t.slice(0, i);
    if (css) { const m = b.match(/[^\s{}][^{}]*\{[^{}]*:[^{}]*\}\s*$/); if (m) return b.length - m[0].length; continue; }
    const r = tailCode(b); if (r && r.strong) return r.at;
    let at = 0; for (const ln of b.split('\n')) { const q = tailCode(ln); if (q && q.strong) return at + q.at; at += ln.length + 1; } } return -1; }

/* ------------------------------------------------------------------ one file */
const found = [], weak = [];
function lineStarts(s) { const L = [0]; for (let i = 0; i < s.length; i++) if (s[i] === '\n') L.push(i + 1); return L; }
function readJs(file, src, off = 0) {
  const comments = [], toks = []; let err = null;
  try { const T = acorn.tokenizer(src, { ...OPT, sourceType: 'script', allowHashBang: true, onComment: (block, text, s, e) => comments.push({ block, text, s, e }) });
    for (;;) { const k = T.getToken(); if (k.type === acorn.tokTypes.eof) break; toks.push({ t: k.type, v: k.value, s: k.start, e: k.end }); } }
  catch (e) { err = e; }
  if (err) { found.push({ file, line: 0, kind: 'parse', text: String(err.message) }); return; }
  const L = lineStarts(src), lineOf = (i) => { let a = 0, b = L.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (L[m] <= i) a = m; else b = m - 1; } return a; };
  const add = (c, kind, r) => (r.strong ? found : weak).push({ file, line: lineOf(c.s) + 1 + off, kind, text: r.text, before: src.slice(L[lineOf(c.s)], c.s).trim().slice(-60) });
  /* the brackets round every comment: what the code before it stands in */
  let ti = 0; const stack = [];
  comments.sort((a, b) => a.s - b.s);
  for (const c of comments) {
    while (ti < toks.length && toks[ti].e <= c.s) { const q = toks[ti], n = q.t.label;
      if (n === '{' || n === '[' || n === '(' || n === '${') { const pv = toks[ti - 1];
        /* (an object's brace, not a block's: after `=`, `(`, `,`, `:`, `[`, `return`, `=>(`, an operator) */
        stack.push(n === '{' ? (pv && (pv.t.label === '=' || pv.t.label === '(' || pv.t.label === ',' || pv.t.label === ':' || pv.t.label === '[' || pv.t.label === 'return' || pv.t.label === '?' || /^(\|\||&&|\?\?|_=)/.test(pv.t.label)) ? 'obj' : 'block') : n === '[' ? 'arr' : 'paren'); }
      else if (n === '}' || n === ']' || n === ')') stack.pop();
      ti++; }
    const ln = lineOf(c.s), prev = toks[ti - 1], codeBefore = !!prev && prev.e > L[ln] && prev.e <= c.s;
    const inside = stack[stack.length - 1];
    if (/^@@/.test(c.text)) continue;                                          // (the assembler's own mark, `//@@COPY 433-433 :: ...`: not a remark)
    if (!c.block) {
      if (codeBefore) { const r = tailCode(c.text); if (r) { add(c, 'line', r); continue; }
        const w = (inside === 'obj' || inside === 'arr') && prev.t.label === ',' ? tailRow(c.text, inside === 'obj') : null; if (w) { add(c, 'row', w); continue; }
        const o = tailPart(c.text); if (o && /^(\+|\*|&&|\|\||\?|%|\?\?|\+\/-|\*\/|,|\()/.test(prev.t.label) || (o && prev.t.binop != null)) add(c, 'part', o); }
      else { const r = tailCode(c.text); if (r && r.at > 0 && /[A-Za-z]{2,}/.test(c.text.slice(0, r.at))) add(c, 'whole', r); }
    } else {
      const at = openCode(c.text); if (at >= 0) { found.push({ file, line: ln + 1 + off, kind: 'open', text: c.text.slice(at, at + 160).replace(/\s+/g, ' ').trim() }); }
      const next = toks[ti], after = !!next && lineOf(next.s) === lineOf(c.e);
      if (codeBefore || after) { const r = tailCode(c.text); if (r) add(c, 'block', r); }
    }
  }
  /* the strings and templates that are shader code */
  const SHADER = /\b(vec[234]|float|mat[34]|sampler2D|texture2D|uniform|varying|gl_[A-Z]\w+|smoothstep|precision)\b/, isText = (k) => k && (k.t.label === 'string' || k.t.label === 'template');
  for (let i = 0; i < toks.length; i++) { const k = toks[i]; if (!isText(k)) continue;
    const v = String(k.v || ''); if (!v.includes('//') || !/[;{}]/.test(v)) continue;
    let shader = SHADER.test(v); for (let j = Math.max(0, i - 8); j < Math.min(toks.length, i + 9) && !shader; j++) if (isText(toks[j]) && SHADER.test(String(toks[j].v || ''))) shader = true;   // (one line of a shader's list says little by itself: its neighbours do)
    if (!shader) continue;
    for (let at = v.indexOf('//'); at >= 0; at = v.indexOf('//', at + 2)) {
      if (at > 0 && v[at - 1] === ':') continue;                              // (an address)
      const nl = v.indexOf('\n', at), rest = v.slice(at + 2, nl < 0 ? undefined : nl);
      const c = { s: k.s }, r = tailCode(asJs(rest));
      if (r) { add(c, 'glsl', { ...r, text: rest.trim() }); if (nl < 0) break; continue; }
      if (nl < 0) { const nx = toks[i + 1], joined = nx && (nx.t.label === '+/-' || nx.t.label === '${'); if (joined) add(c, 'glsl', { text: v.slice(at) + ' ... and what is joined after it', strong: true }); break; } } }
}
function readHtml(file, src) {
  /* its scripts, and its stylesheet's comments that open twice */
  for (const m of src.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) { if (!m[1].trim() || /^\/\*[A-Z_]+\*\/$/.test(m[1].trim())) continue;
    if (/type="(application|text)\/(?!javascript)/.test(m[0].slice(0, 200))) continue;
    readJs(file, m[1], src.slice(0, m.index + m[0].indexOf(m[1])).split('\n').length - 1); }
  for (const m of src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) { const base = m.index + m[0].indexOf(m[1]);
    for (const c of m[1].matchAll(/\/\*([\s\S]*?)\*\//g)) { const at = openCode(c[1], true); if (at >= 0) found.push({ file, line: src.slice(0, base + c.index).split('\n').length, kind: 'open', text: c[1].slice(at, at + 160).replace(/\s+/g, ' ').trim() }); } }
}

/* ------------------------------------------------------------------ --prove */
if (FLAG('--prove')) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'swallowscan-prove-'));
  fs.mkdirSync(path.join(tmp, 'src/chapters/e5'), { recursive: true }); fs.mkdirSync(path.join(tmp, 'masters/v0/parts'), { recursive: true });
  const real = fs.readFileSync(path.join(ROOT, 'src/chapters/e5/e5c3.js'), 'utf8');
  const lines = [
    ['line', 'the fault of build 166', 'a[0] = 1; a[1] = 2;      // (a whole number of 4096ths: the shader reads it back, below) a[2] = pvTone; a[3] = pvCrown || 0;'],
    ['line', 'a call after a remark that ends in a stop', 'let pv1 = 0;   // (R7) the lamp first. pvLampOn(3);'],
    ['line', 'a declaration', 'const pv2 = 4;  // the width of it const pvDeep = pv2 * 2;'],
    ['line', 'a return', 'if (pv1) pv1++; // twice at most return pvEarly(pv1);'],
    ['line', 'closers and what follows them', '[1, 2].forEach((q) => { a[q] = 0; // each once }); pvAfterwards();\n      });'],
    ['line', 'a condition', 'pv1 = 2; // held here if (pvHeld) { pvLetGo(); }'],
    ['line', 'behind a string with two strokes in it', "const pvUrl = 'https://x.y/z'; // the address pvFetch(pvUrl);"],
    ['row', 'a row of an object', 'const pvT = { one: 1, // the first two: 2, three: [3],\n        four: 4 };'],
    ['row', 'a row of a list', "const pvL = [[1, 2], // the door [3, 4], [5, 6],\n        [7, 8]];"],
    ['row', "a line of a shader's list", "const pvR = ['float z = 1.0;', // the depth 'z *= 2.0;',\n        'gl_FragColor = vec4(z);'];"],
    ['part', 'a piece of a sum', 'const pvS = pv1 + // the near one pvFar * 2 +\n        pv2;'],
    ['block', 'a block comment closed too late', 'a[4] = 1; /* the near one a[5] = pvNear(2); */ a[6] = 3;'],
    ['open', 'a block comment never closed', 'a[7] = 1; /* the first of the two\n      a[8] = 2; pvLost();\n      /* and the second */ a[9] = 3;'],
    ['glsl', 'in a shader, the rest of its line', "const pvG = 'float x = 1.0; // half of it x *= pvHalf;\\n gl_FragColor = vec4(x);';"],
    ['glsl', "in one line of a shader's list", "const pvH = ['float w = 1.0;', 'w += 1.0; // once more w *= pvTwice;', 'gl_FragColor = vec4(w);'].join('\\n');"],
    ['glsl', 'in a shader with no line end after it', "const pvG2 = 'float y = 1.0; // the depth' + ' y *= 2.0; gl_FragColor = vec4(y);';"],
    ['whole', 'a remark at the head of a line of code', '// (the second pass only) pvSecond = true; pvRun();']
  ];
  const quiet = ['a[1] = 0; // x = 3', 'a[2] = 0; // as before (v24.25)', "a[3] = 0; // the old way was `foo(1); bar(2);`: gone", 'a[4] = 0; // his word for it: "return"', "a[5] = 0; // (metres: w * 0.5 + 0.2)", 'a[6] = 0; // see https://threejs.org/docs/#api', '/* a remark in the middle */ a[7] = 0;'];
  const anchor = 'const BED_NAMES = ['; if (real.split(anchor).length !== 2) throw new Error('prove: anchor not unique');
  const body = 'function pvPlanted(a, pvTone, pvCrown) {\n      ' + lines.map(l => l[2]).join('\n      ') + '\n      ' + quiet.join('\n      ') + '\n    }\n    ';
  const planted = real.replace(anchor, body + anchor);
  fs.writeFileSync(path.join(tmp, 'src/chapters/e5/e5c3.js'), planted);
  fs.writeFileSync(path.join(tmp, 'masters/v0/parts/b_world.js'), '    ' + lines[0][2] + '\n    } })();\n');   // (a part is a fragment: it does not parse by itself)
  fs.writeFileSync(path.join(tmp, 'shell.html'), '<style>a{b:c} /* one\n b{c:d} /* two */ e{f:g}</style><script>\nlet q = 1; // the first q = pvHtml(2);\n</script>');
  const run = (extra = []) => { try { return execFileSync('node', [new URL(import.meta.url).pathname, ...extra], { env: { ...process.env, SWALLOWSCAN_ROOT: tmp }, encoding: 'utf8', maxBuffer: 1 << 26 }); } catch (e) { return e.stdout || ''; } };
  const out = run(), rows = out.split('\n').filter(l => /^FOUND/.test(l)); fs.rmSync(tmp, { recursive: true, force: true });
  const at0 = planted.slice(0, planted.indexOf('function pvPlanted')).split('\n').length; let ln = at0 + 1, miss = 0;
  const place = (n) => new RegExp('src/chapters/e5/e5c3\\.js:' + n + '\\b');
  for (const [kind, what, text] of lines) { const span = text.split('\n').length; let ok = false;
    for (let n = ln; n < ln + span; n++) if (rows.some(r => r.split(/\s+/)[1] === kind && place(n).test(r))) ok = true;
    if (!ok) miss++; console.log(`${ok ? 'caught' : 'MISSED'}  ${kind.padEnd(6)} ${what}`); ln += span; }
  for (const [kind, what, re] of [['line', 'in a part that does not parse by itself', /masters\/v0\/parts\/b_world\.js:1\b/], ['line', "in the page's own script", /line\s+shell\.html:3\b/], ['open', "in the page's stylesheet", /open\s+shell\.html:1\b/]]) {
    const ok = rows.some(r => re.test(r)); if (!ok) miss++; console.log(`${ok ? 'caught' : 'MISSED'}  ${kind.padEnd(6)} ${what}`); }
  let loud = 0; for (const q of quiet) { if (rows.some(r => place(ln).test(r))) { loud++; console.log('SAID WRONGLY   ' + q); } ln++; }
  const total = lines.length + 3;
  console.log(`swallowscan --prove: ${total - miss} of ${total} planted faults caught; ${loud} of ${quiet.length} remarks that only quote code were called a fault`);
  process.exit(miss || loud ? 1 : 0);
}

const files = sources();
if (FLAG('--dead')) {
  for (const file of files) { if (file.endsWith('.html')) continue; const src = fs.readFileSync(path.resolve(ROOT, file), 'utf8'); let ast = null;
    for (const sourceType of ['script', 'module']) { try { ast = acorn.parse(src, { ...OPT, sourceType, locations: true, allowHashBang: true }); break; } catch { /* a fragment */ } }
    if (!ast) continue;
    const lists = []; walk.full(ast, n => { if (n.type === 'Program' || n.type === 'BlockStatement' || n.type === 'StaticBlock') lists.push(n.body); else if (n.type === 'SwitchCase') lists.push(n.consequent); });
    for (const b of lists) { const i = b.findIndex(s => /^(Return|Throw|Break|Continue)Statement$/.test(s.type)); if (i < 0) continue;
      for (const s of b.slice(i + 1)) { if (s.type === 'FunctionDeclaration' || s.type === 'EmptyStatement' || (s.type === 'VariableDeclaration' && s.kind === 'var' && s.declarations.every(d => !d.init))) continue;
        console.log(`DEAD   ${file}:${s.loc.start.line}  ${src.slice(s.start, s.end).replace(/\s+/g, ' ').slice(0, 160)}`); break; } }
    /* a name counts as read wherever the parser's own tokens have it but as a property's (`a.name`); its declaration is one */
    const count = new Map(); let pv = ''; const T = acorn.tokenizer(src, { ...OPT, allowHashBang: true });
    for (;;) { const k = T.getToken(); if (k.type === acorn.tokTypes.eof) break; if (k.type.label === 'name' && pv !== '.' && pv !== '?.') count.set(k.value, (count.get(k.value) || 0) + 1); pv = k.type.label; }
    const seen = new Set();
    walk.full(ast, n => { if (n.type !== 'VariableDeclarator' || n.id.type !== 'Identifier' || seen.has(n.id.name)) return; seen.add(n.id.name);
      if (count.get(n.id.name) === 1) console.log(`UNREAD ${file}:${n.loc.start.line}  ${src.slice(n.start, n.end).replace(/\s+/g, ' ').slice(0, 140)}`); }); }
  process.exit(0);
}
for (const f of files) { const src = fs.readFileSync(path.resolve(ROOT, f), 'utf8'); if (f.endsWith('.html')) readHtml(f, src); else readJs(f, src); }
/* one swallowed text is one finding, with every file that carries it */
const group = (list) => { const m = new Map(); for (const r of list) { const k = r.kind + '|' + r.text; if (!m.has(k)) m.set(k, { ...r, at: [] }); m.get(k).at.push(r.file + ':' + r.line); } return [...m.entries()]; };
let bad = 0, kept = 0;
for (const [k, r] of group(found)) { const why = ALLOWED.get(k); if (why) { kept++; if (!ALL) continue; } else bad++;
  console.log(`${why ? 'KEPT ' : 'FOUND'} ${r.kind.padEnd(6)} ${r.at.join(' ')}\n        ${(r.before || '')}  // ...  ${r.text.slice(0, 400)}${why ? '\n        (' + why + ')' : ''}`); }
if (WEAK) for (const [, r] of group(weak)) console.log(`weak  ${r.kind.padEnd(6)} ${r.at.join(' ')}\n        ${(r.before || '')}  // ...  ${r.text.slice(0, 300)}`);
console.log(`swallowscan: ${files.length} files read; ${bad + kept} swallowed, ${bad} not yet read and kept${WEAK ? '; ' + group(weak).length + ' near ones' : ''}`);
process.exit(bad ? 1 : 0);
