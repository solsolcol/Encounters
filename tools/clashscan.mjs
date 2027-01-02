/* THE CLASH SCAN (v33.0, 23 Dec 2026, R161 of docs/V33.0-E5C5-PLAN.md: "Also make sure there are no name, label, or code clashes
   like what happened in the past"). Everything in this game that is KNOWN BY A NAME shares a namespace with things written
   months apart; when two of them take one name the later wins, or one is drawn, heard or pressed for the other, and nothing
   says so. What has happened before, and what holds each since:
     two functions of one name (v23.0, v24.22) ........................ dupfuncs, namescan `fn`
     an engine verb given a name it had, kit.edge (v31.0, R24) ........ dupfuncs, namescan `key`, `verb`
     a name declared lower in a function read above it (v23.1) ........ usebefore
     a table's name declared again in a scope inside it (v32.0) ....... shadowscan (names in CAPITALS)
     two chapters under one key, an element id twice, one piece of a
       how-to-play picture in two pictures, one key twice in a table .. namescan `ch`, `id`, `pic`, `key`, `py`, `json`
     a stylesheet rule cut in two (v33.0, R30) ........................ hud/cssscan.py
     a sound's file installed over another chapter's (v7.1), the card
       lines' prefix (v11.0), an asset key that is a sound's name ..... the encoder, chaptertest, build.py's asserts
     code swallowed by a comment (v33.0) .............................. swallowscan
   THIS SCAN holds the namespaces none of those reads:
     prog    two DIFFERENT shader hooks (onBeforeCompile) answering one customProgramCacheKey: three.js keeps one program a key, so
             the second material is drawn with the first one's program
     bake    a hook that writes a value into its shader's TEXT that changes from material to material and is not in its key (or has
             no key of its own: three.js then keys it on the hook's source, the same text for all of them)
     glsl    one GLSL name (a uniform, varying, attribute, function, #define, or a variable laid in main) declared by two hooks that
             can sit on one material (one of them calls the hook before it), or by a hook and by three.js itself
     hide    a name in an inner scope that hides one of the chapter's own FUNCTIONS (or tables) and is then used as if it were that
             one: called though it holds a number or an object, or asked for a word only the hidden table has
     prop    a function laid on one property twice in one file, the later never calling the earlier: the earlier is lost
     window  a name written on `window`, or on the engine's own objects handed to a chapter (THREE, the kit, ctx, api), by two owners
     store   one saved-storage key under two names, or used by two files
     asset   one file under two asset keys; an asset key whose record (masters/<v>/<kind>/keys.json) names another file than build.py
     sound   a voice line's id twice; a bed's short name that is a sound's name (build.py reads a quoted word as a sound asked for)
     id      an element id made in code that the page already has, or made in code by two functions
     css     a custom property the code sets on the whole page that a piece of the page also sets for itself
     rule    one selector given two values for one property by two rules of the stylesheet: the later wins and the first is never seen
     hud     a HUD thing in two of the registry's lists that place it differently (src/hudlayout.json), a row's id twice
     label   two different things offered under one label, or one press key: the hotspots of a chapter, its own buttons, the tag mode's
             acts, the rails' hold, each against the engine's keys that are live in that chapter
     mark    one letter of the saved mark (`got('x')`) booked by two different functions
     sheet   a key of the string sheet that is the shape of a chapter's or a voice line's own row
     look    one name among a place's settings (src/place/looks.json, asked for as of('name') in src/place/index.mjs) read for two things, or a
             setting a chapter gives that nothing reads (2 Jan 2027: `body`, which had darkened people since 30 December, was taken a second time
             for how deep a body's shade lies on the grass, and everybody on the festival ground went dark; Chad's R397, R409, R427)
   Exit code 1 on any finding not in ALLOWED (read, understood and kept, with its reason).
     node tools/clashscan.mjs [--all] [--weak]
     node tools/clashscan.mjs [--with] <chapter.js or parts folder> ...     a chapter before it is built, alone with the engine (seconds), or --with the
                                                       rest of the game beside it; --all prints the kept ones too; --weak a reader's list of names hidden
     node tools/clashscan.mjs --prove                  plants every kind in a throwaway copy; every one must be caught
     node tools/clashscan.mjs --parts <base parts folder> <parts folder> ...     several at work on one chapter at once (R159): what each ADDS to the
                                                       base, every name two of them add, and every name one adds that the chapter already had */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import * as acorn from 'acorn';

const ROOT = process.env.CLASHSCAN_ROOT || path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SELF = new URL(import.meta.url).pathname, FLAG = (f) => process.argv.includes(f), ALL = FLAG('--all'), WEAK = FLAG('--weak');
const given = process.argv.slice(2).filter(a => !a.startsWith('--'));
const abs = (f) => path.resolve(ROOT, f), read = (f) => fs.readFileSync(abs(f), 'utf8');

/* findings read and kept: `kind|file or files|name` -> why */
const ALLOWED = new Map([
  ['prog|across|phoLookD:whole', "Grandmaster Pho's look, in episode 4 chapter 3 and as every chapter since writes it: for his whole face and hands the two write the same shader (the flecks' lines are only for the rest of him, under a key of their own)"],
  ['look|place/index.mjs|curve', "one thing read twice: whether a chapter's light was laid under the film's curve, where its lamps' burning is worked out and where its hours are"],
  ['label|e2/e2c3.js|prompt Hold the torch on him', "two men on the ground, each held in the torch in his turn: his own aim and the mark over the man say which"],
  ['mark|e4/e4c5.js|n', "the nine are first seen on one of two ways, at a place he presses or walking in on them: one event, booked by whichever comes first"],
  ['mark|e5/e5c2.js|v', "the letters are emptied as each phase begins: in 'close' it is his look at Darren, in 'safe' his look at him taken, and neither phase reads the other's"],
  ['rule|shell.html|.tagBtn.art .tgLbl left', "the pictured act's larger word (R120, 24 Nov 2026) over its first form: the later is the look he asked for"],
  ['rule|shell.html|.tagBtn.art .tgLbl right', 'the same (R120)'], ['rule|shell.html|.tagBtn.art .tgLbl bottom', 'the same (R120)'],
  ['rule|shell.html|#tagHud .tagBtn.call.art .tgLbl bottom', 'the same, of the act that calls in the middle (R120)'], ['rule|shell.html|#tagHud .tagBtn.call.art .tgLbl font-size', 'the same (R120)'], ['rule|shell.html|#tagHud .tagBtn.call.art .tgLbl letter-spacing', 'the same (R120)'],
  ['rule|shell.html|#tagCount left', "the same middle, with the HUD layout's own shift added to it (build 28)"],
  ['rule|shell.html|.tpTile.ask animation', "R72's brighter call over R50's, said in the comment between the two"],
  ['rule|shell.html|.slot.gear background', "the worn slots' glow over the flat tone before it: the look the bag has always had"],
  ['rule|shell.html|#nextBtn transition', "NOT AS MEANT, READ 23 Dec 2026: the card's button was to fade in (line 3753) and pops in instead, the shared button rule under it having taken its transition over; every chapter's card has it, so it is his to decide"],
  ['rule|shell.html|#retryBtn transition', 'the same, of the button that begins again'],
  ['rule|shell.html|#choose.out transition', "the choice window's slower fade as it leaves (v17.6's seal) over its first: the later is the one timed with the code"],
]);

/* ================================================================== a file read as scopes and references */
const OPT = { ecmaVersion: 'latest', locations: true, allowHashBang: true, allowReturnOutsideFunction: true };
function parse(src) { /* (a chapter in halves, a merge with its marks still in it: said in one line, never a stack) */ try { return acorn.parse(src, { ...OPT, sourceType: 'script' }); } catch (e) { return acorn.parse(src, { ...OPT, sourceType: 'module' }); } }
const isFn = (n) => !!n && (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression');
function patNames(p, out = []) { if (!p) return out;
  if (p.type === 'Identifier') out.push(p); else if (p.type === 'ObjectPattern') for (const q of p.properties) patNames(q.type === 'RestElement' ? q.argument : q.value, out);
  else if (p.type === 'ArrayPattern') for (const e of p.elements) patNames(e, out); else if (p.type === 'AssignmentPattern') patNames(p.left, out); else if (p.type === 'RestElement') patNames(p.argument, out);
  return out; }
class File {
  constructor(name, src) { this.name = name; this.src = src; this.ast = parse(src); this.scopes = []; this.refs = []; this.nodes = new Map(); this.all = []; this.build(); }
  text(n) { return this.src.slice(n.start, n.end); }
  line(n) { return n.loc.start.line; }
  scope(node, parent, fn) { const s = { node, parent, fn, decl: new Map(), kids: [], depth: parent ? parent.depth + 1 : 0 }; this.scopes.push(s); if (parent) parent.kids.push(s); return s; }
  put(s, id, kind, init, node, from) { if (!s.decl.has(id.name)) s.decl.set(id.name, { name: id.name, kind, init, id, node, from: from || null, scope: s, refs: [] }); }
  build() {
    const top = this.scope(this.ast, null, true); this.top = top;
    const fnScope = (s) => { while (s && !s.fn) s = s.parent; return s; };
    /* a statement list's own names first (so a use above its line is still its own), then the walk */
    const hoist = (list, s) => { for (const st0 of list) { const st = st0 && (st0.type === 'ExportNamedDeclaration' ? st0.declaration : st0); if (!st) continue;
      if (st.type === 'FunctionDeclaration' && st.id) this.put(s, st.id, 'function', st, st);
      else if (st.type === 'ClassDeclaration' && st.id) this.put(s, st.id, 'class', st, st);
      else if (st.type === 'VariableDeclaration') for (const d of st.declarations) for (const id of patNames(d.id)) this.put(st.kind === 'var' ? fnScope(s) : s, id, st.kind, d.id.type === 'Identifier' ? d.init : null, d, d.init);
      else if (st.type === 'ImportDeclaration') for (const sp of st.specifiers) this.put(s, sp.local, 'import', null, sp); } };
    const isRef = (n, p) => { if (!p) return false;
      if ((p.type === 'MemberExpression' && p.property === n && !p.computed) || (p.type === 'Property' && p.key === n && !p.computed && !p.shorthand) || p.type === 'LabeledStatement' || p.type === 'BreakStatement' || p.type === 'ContinueStatement') return false;
      if ((p.type === 'MethodDefinition' || p.type === 'PropertyDefinition') && p.key === n && !p.computed) return false; return true; };
    const go = (n, s, p, declaring) => { if (!n || typeof n.type !== 'string') return; n.up = p; this.all.push(n);
      if (n.type === 'Identifier') { if (!declaring && isRef(n, p)) this.refs.push({ name: n.name, node: n, scope: s, up: p }); return; }
      if (isFn(n)) { const f = this.scope(n, s, true); if (n.type === 'FunctionExpression' && n.id) this.put(f, n.id, 'function', n, n);
        for (const pr of n.params) { for (const id of patNames(pr)) this.put(f, id, 'param', null, pr); go(pr, f, n, true); }
        if (n.body.type === 'BlockStatement') { n.body.up = n; hoist(n.body.body, f); for (const st of n.body.body) go(st, f, n.body); } else go(n.body, f, n); return; }
      if (n.type === 'Program') { hoist(n.body, s); for (const st of n.body) go(st, s, n); return; }
      if (n.type === 'BlockStatement') { const b = this.scope(n, s, false); hoist(n.body, b); for (const st of n.body) go(st, b, n); return; }
      if (n.type === 'SwitchStatement') { go(n.discriminant, s, n); const b = this.scope(n, s, false); for (const c of n.cases) hoist(c.consequent, b); for (const c of n.cases) { c.up = n; go(c.test, b, c); for (const st of c.consequent) go(st, b, c); } return; }
      if (n.type === 'ForStatement' || n.type === 'ForInStatement' || n.type === 'ForOfStatement') { const b = this.scope(n, s, false); const h = n.init || n.left; if (h && h.type === 'VariableDeclaration') hoist([h], b);
        for (const k of ['init', 'left', 'right', 'test', 'update', 'body']) go(n[k], b, n); return; }
      if (n.type === 'CatchClause') { const b = this.scope(n, s, false); for (const id of patNames(n.param)) this.put(b, id, 'catch', null, n); go(n.body, b, n); return; }
      if (n.type === 'VariableDeclarator') { go(n.id, s, n, true); go(n.init, s, n); return; }
      if (declaring && n.type === 'AssignmentPattern') { go(n.left, s, n, true); go(n.right, s, n); return; }
      if (declaring && n.type === 'Property') { if (n.computed) go(n.key, s, n); go(n.value, s, n, true); return; }
      for (const k in n) { if (k === 'up' || k === 'loc' || k === 'type' || k === 'start' || k === 'end') continue; const v = n[k];
        if (Array.isArray(v)) for (const c of v) go(c, s, n, declaring); else if (v && typeof v.type === 'string') go(v, s, n, declaring); }
    };
    go(this.ast, top, null);
    for (const r of this.refs) { r.decl = this.find(r.name, r.scope); if (r.decl) r.decl.refs.push(r); r.node.ref = r; }
    /* (every scope by its node, to ask of a place which scope it stands in) */
    for (const s of this.scopes) this.nodes.set(s.node, s);
  }
  find(name, s) { for (; s; s = s.parent) if (s.decl.has(name)) return s.decl.get(name); return null; }
  scopeAt(n) { for (let q = n; q; q = q.up) if (this.nodes.has(q)) return this.nodes.get(q); return this.top; }
  each(fn) { for (const n of this.all) fn(n); }
  /* what a text-valued expression can be: a list of strings; `HOLE` where it cannot be told */
  strs(n, s, d = 0) { if (!n || d > 9) return [HOLE]; const C = (a, b) => { const o = []; for (const x of a) for (const y of b) { if (o.length > 24) return o; o.push(x + y); } return o; };
    switch (n.type) {
      case 'Literal': return [n.value instanceof RegExp || n.regex ? HOLE : String(n.value)];
      case 'TemplateLiteral': { let o = ['']; n.quasis.forEach((q, i) => { o = C(o, [q.value.cooked]); if (n.expressions[i]) o = C(o, this.strs(n.expressions[i], s, d + 1)); }); return o; }
      case 'BinaryExpression': return n.operator === '+' ? C(this.strs(n.left, s, d + 1), this.strs(n.right, s, d + 1)) : [HOLE];
      case 'ConditionalExpression': return [...this.strs(n.consequent, s, d + 1), ...this.strs(n.alternate, s, d + 1)];
      case 'LogicalExpression': return [...this.strs(n.left, s, d + 1), ...this.strs(n.right, s, d + 1)];
      case 'ParenthesizedExpression': return this.strs(n.expression, s, d + 1);
      case 'ArrayExpression': return [n.elements.map(e => this.strs(e, s, d + 1)[0]).join('\n')];
      case 'CallExpression': { const c = n.callee; if (c.type === 'MemberExpression' && !c.computed && (c.property.name === 'join' || c.property.name === 'trim' || c.property.name === 'replace')) return this.strs(c.object, s, d + 1); return [HOLE]; }
      case 'Identifier': { const dl = n.ref ? n.ref.decl : this.find(n.name, s); if (dl && dl.init && !isFn(dl.init) && dl.kind !== 'param') return this.strs(dl.init, dl.scope, d + 1); return [HOLE]; }
      case 'MemberExpression': { const v = this.member(n, s, d); return v ? this.strs(v.node, v.scope, d + 1) : [HOLE]; }
      default: return [HOLE]; } }
  /* `A.b.c` read through the object literals it was declared with */
  obj(n, s, d = 0) { if (!n || d > 9) return null;
    if (n.type === 'ObjectExpression') return { node: n, scope: s };
    if (n.type === 'Identifier') { const dl = n.ref ? n.ref.decl : this.find(n.name, s); return dl && dl.init && !isFn(dl.init) ? this.obj(dl.init, dl.scope, d + 1) : null; }
    if (n.type === 'MemberExpression') { const v = this.member(n, s, d); return v ? this.obj(v.node, v.scope, d + 1) : null; }
    if (n.type === 'LogicalExpression') return this.obj(n.left, s, d + 1) || this.obj(n.right, s, d + 1);
    if (n.type === 'CallExpression' && /^Object\.(assign|freeze)$/.test(this.text(n.callee))) { for (const a of n.arguments) { const o = this.obj(a, s, d + 1); if (o && o.node.properties.length) return o; } }
    return null; }
  member(n, s, d = 0) { if (n.computed && n.property.type !== 'Literal') return null; const o = this.obj(n.object, s, d + 1); if (!o) return null; const want = n.computed ? String(n.property.value) : n.property.name;
    for (const p of o.node.properties) if (p.type === 'Property' && !p.computed && keyOf(p) === want) return { node: p.value, scope: o.scope }; return null; }
}
const HOLE = '\u25a1', keyOf = (p) => p.key.type === 'Identifier' ? p.key.name : String(p.key.value);
/* source as its tokens, comments and spacing gone: two hooks are the same when these are */
const tokText = (t) => { const o = []; try { for (const k of acorn.tokenizer(t, { ecmaVersion: 'latest' })) o.push(k.type.label === 'template' || k.type.label === 'string' ? JSON.stringify(k.value) : k.value === undefined ? k.type.label : String(k.value instanceof RegExp || (k.value && k.value.pattern !== undefined) ? k.value.pattern : k.value)); } catch (e) { return t.replace(/\s+/g, ' '); } return o.join(' '); };

/* ================================================================== the shader hooks */
/* the names a piece of GLSL declares outside any brace: `global` (uniform, varying, attribute, #define, function), `local` (a variable: laid in main) */
function glslNames(t) { const g = new Set(), l = new Set(); t = t.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ');
  for (const m of t.matchAll(/^[ \t]*#define\s+(\w+)/gm)) g.add(m[1]); t = t.replace(/^[ \t]*#[^\n]*/gm, ' ');
  let depth = 0, par = 0, cur = ''; const TY = '(?:void|float|int|uint|bool|[biu]?vec[234]|mat[234](?:x[234])?|sampler\\w+|isampler\\w+)';
  const stmt = (s, open) => { s = s.trim(); let m;
    if ((m = s.match(new RegExp('^(?:highp |mediump |lowp )?' + TY + '\\s+(\\w+)\\s*\\($|^(?:highp |mediump |lowp )?' + TY + '\\s+(\\w+)\\s*\\(', ''))) && open) { g.add(m[1] || m[2]); return; }
    if ((m = s.match(new RegExp('^(?:layout\\s*\\([^)]*\\)\\s*)?(?:flat\\s+)?(uniform|varying|attribute|in|out)\\s+(?:highp\\s+|mediump\\s+|lowp\\s+)?(?:' + TY + ')\\s+(.+)$')))) { for (const p of m[2].split(',')) { const q = p.match(/^\s*(\w+)/); if (q) g.add(q[1]); } return; }
    if ((m = s.match(new RegExp('^(?:const\\s+)?(?:highp\\s+|mediump\\s+|lowp\\s+)?' + TY + '\\s+(\\w+\\s*(?:\\[[^\\]]*\\])?\\s*(?:=|,|$).*)$', 's')))) { let dp = 0, w = ''; const parts = []; for (const ch of m[1]) { if (ch === '(' || ch === '[') dp++; if (ch === ')' || ch === ']') dp--; if (ch === ',' && !dp) { parts.push(w); w = ''; } else w += ch; } parts.push(w); for (const p of parts) { const q = p.match(/^\s*(\w+)/); if (q) l.add(q[1]); } } };
  for (const ch of t) { if (ch === '{') { if (!depth && !par) stmt(cur, true); depth++; cur = ''; continue; } if (ch === '}') { depth = Math.max(0, depth - 1); cur = ''; continue; }
    if (depth) continue; if (ch === '(') par++; if (ch === ')') par = Math.max(0, par - 1); if (ch === ';' && !par) { stmt(cur, false); cur = ''; } else cur += ch; }
  g.delete('main'); return { g, l }; }
/* the hooks of a file: where, the function, its key, what it declares, whether it calls the hook before it */
function hooksOf(F) { const out = [];
  F.each((n) => { if (n.type !== 'AssignmentExpression' || n.left.type !== 'MemberExpression' || n.left.computed || n.left.property.name !== 'onBeforeCompile') return;
    let fn = n.right, s = F.scopeAt(n); if (fn.type === 'Identifier') { const d = F.find(fn.name, s); fn = d && isFn(d.init) ? d.init : null; } if (!isFn(fn)) return;
    const objT = F.text(n.left.object).replace(/\s+/g, ''); let host = n; while (host.up && !isFn(host.up)) host = host.up; host = host.up || F.ast;
    /* its key: the nearest assignment to the same thing's customProgramCacheKey in the same function */
    let key = null, best = 1e9; const look = (q) => { if (!q || typeof q.type !== 'string' || (isFn(q) && q !== host)) return;
      if (q.type === 'AssignmentExpression' && q.left.type === 'MemberExpression' && !q.left.computed && q.left.property.name === 'customProgramCacheKey' && F.text(q.left.object).replace(/\s+/g, '') === objT && Math.abs(q.start - n.start) < best) { best = Math.abs(q.start - n.start); key = q; }
      for (const k in q) { if (k === 'up' || k === 'loc' || k === 'ref') continue; const v = q[k]; if (Array.isArray(v)) v.forEach(c => c && look(c)); else if (v && typeof v.type === 'string') look(v); } }; look(host);
    let keyExpr = null; if (key && isFn(key.right)) { const b = key.right.body; keyExpr = b.type === 'BlockStatement' ? (b.body.find(x => x.type === 'ReturnStatement') || {}).argument : b; }
    const ks = keyExpr ? F.strs(keyExpr, F.scopeAt(keyExpr)) : null;
    /* its shader text, each stage, through the helpers it calls and the strings it names */
    const st = { v: '', f: '' }, seen = new Set(), used = new Set(); let chains = false;
    const strings = (q, stage) => { if (!q || typeof q.type !== 'string') return;
      if (q.type === 'AssignmentExpression' && q.left.type === 'MemberExpression' && !q.left.computed) { const p = q.left.property.name; if (p === 'vertexShader') stage = 'v'; else if (p === 'fragmentShader') stage = 'f'; }
      if (q.type === 'Literal' && typeof q.value === 'string') { if (stage) st[stage] += '\n' + q.value; return; }
      if (q.type === 'TemplateLiteral') { if (stage) st[stage] += '\n' + q.quasis.map(x => x.value.cooked).join(' '); q.expressions.forEach(e => strings(e, stage)); return; }
      if (q.type === 'Identifier' && q.ref && q.ref.decl) { const dl = q.ref.decl; used.add(dl); if (!seen.has(dl) && dl.kind !== 'param' && dl.init) { seen.add(dl);
          if (!isFn(dl.init)) { if (stage) for (const v of F.strs(dl.init, dl.scope)) if (v !== HOLE) st[stage] += '\n' + v; if (dl.init.type === 'MemberExpression' && dl.init.property.name === 'onBeforeCompile') chains = true; }
          else if (q.up && q.up.type === 'CallExpression' && q.up.callee === q) strings(dl.init.body, stage); } return; }
      for (const k in q) { if (k === 'up' || k === 'loc' || k === 'ref') continue; const v = q[k]; if (Array.isArray(v)) v.forEach(c => c && strings(c, stage)); else if (v && typeof v.type === 'string') strings(v, stage); } };
    for (const pr of fn.params) if (pr.type === 'Identifier') { const d = F.nodes.get(fn).decl.get(pr.name); if (d) seen.add(d); }
    strings(fn.body, null);
    const eff = tokText(F.text(fn)) + '\u0001' + st.v + '\u0001' + st.f;
    /* the chunks of three.js it takes out whole (`.replace('#include <x>', text without that include)`), and the uniforms it hands over */
    const gone = new Set(), unis = new Map(); eachIn(fn, (q) => { if (q.type === 'CallExpression' && q.callee.type === 'MemberExpression' && !q.callee.computed && q.callee.property.name === 'replace' && q.arguments.length === 2) { const a = q.arguments[0], m = a.type === 'Literal' && typeof a.value === 'string' && /^#include <(\w+)>$/.exec(a.value.trim()); if (m && !F.strs(q.arguments[1], F.scopeAt(q)).join('\n').includes('#include <' + m[1] + '>')) gone.add(m[1]); }
      if (q.type === 'AssignmentExpression' && q.left.type === 'MemberExpression' && !q.left.computed && q.left.object.type === 'MemberExpression' && !q.left.object.computed && q.left.object.property.name === 'uniforms') unis.set(q.left.property.name, F.text(q.right)); });
    out.push({ file: F.name, line: F.line(n), F, node: n, fn, objT, keyExpr, keys: ks, st, names: { v: glslNames(st.v), f: glslNames(st.f) }, chains, eff, used, host, gone, unis }); });
  return out; }
/* three.js's own names, read from the installed copy's chunks: `_pars` files and common are outside main, the rest are laid in it */
let KEYLISTS = 0;      // (how many lists of asset keys were read: said in the last line, so that a machine that has none says so)
let T3 = null; function threeNames() { if (T3) return T3; T3 = { v: { g: new Map(), l: new Map() }, f: { g: new Map(), l: new Map() } }; const lay = (m, n, c) => { if (!m.has(n)) m.set(n, new Set()); m.get(n).add(c); };
  const D = path.join(path.resolve(path.dirname(SELF), '..'), 'node_modules/three/src/renderers/shaders/ShaderChunk'); if (!fs.existsSync(D)) return T3;
  for (const f of fs.readdirSync(D)) { const t = fs.readFileSync(path.join(D, f), 'utf8').replace(/^export default \/\* glsl \*\/\s*`/, '').replace(/`;\s*$/, ''), N = glslNames(t), pars = /_pars|^common|^bsdfs|packing|cube_uv|_functions|tonemapping|dithering_pars/.test(f);
    const stages = /vertex/.test(f) ? ['v'] : /fragment|lights_|bsdfs|cube_uv|tonemapping/.test(f) ? ['f'] : ['v', 'f']; for (const s of stages) { for (const n of N.g) lay(T3[s].g, n, f.replace(/\.glsl\.js$/, '')); for (const n of N.l) lay(T3[s][pars ? 'g' : 'l'], n, f.replace(/\.glsl\.js$/, '')); } }
  const L = path.join(D, '../ShaderLib'); for (const f of ['meshbasic', 'meshlambert', 'meshphysical']) { if (!fs.existsSync(path.join(L, f + '.glsl.js'))) continue; const t = fs.readFileSync(path.join(L, f + '.glsl.js'), 'utf8');
    for (const [s, re] of [['v', /export const vertex = [^`]*`([\s\S]*?)`/], ['f', /export const fragment = [^`]*`([\s\S]*?)`/]]) { const m = re.exec(t); if (!m) continue; const at = m[1].indexOf('void main()'), out = glslNames(m[1].slice(0, at)), body = glslNames(m[1].slice(at).replace(/^[^{]*\{/, '').replace(/\}\s*$/, '')); for (const n of out.g) lay(T3[s].g, n, f); for (const n of body.l) lay(T3[s].l, n, f); } }
  return T3; }

/* ================================================================== the findings */
const findings = []; const add = (kind, file, name, line, what, weak) => findings.push({ kind, file, name, line, what, weak: !!weak });
const short = (f) => f.replace(/^src\/chapters\//, '').replace(/^src\//, '');

function shaderChecks(files, own) {
  const H = files.flatMap(F => hooksOf(F)); const by = new Map();
  for (const h of H) for (const k of h.keys || []) { if (k.includes(HOLE)) continue; if (!by.has(k)) by.set(k, []); by.get(k).push(h); }
  for (const [k, L] of by) { const kinds = new Map(); for (const h of L) { if (!kinds.has(h.eff)) kinds.set(h.eff, []); kinds.get(h.eff).push(h); } if (kinds.size < 2) continue;
    const at = [...kinds.values()].map(g => short(g[0].file) + ':' + g[0].line + (g.length > 1 ? ' (and ' + (g.length - 1) + ' the same)' : ''));
    const inOne = new Map(); for (const h of L) { if (!inOne.has(h.file)) inOne.set(h.file, new Set()); inOne.get(h.file).add(h.eff); }
    add('prog', [...inOne.values()].some(s => s.size > 1) ? short([...inOne].find(([, s]) => s.size > 1)[0]) : 'across', k, L[0].line, `${kinds.size} different hooks answer the key '${k}': ${at.join('; ')}`); }
  for (const h of H) { const F = h.F;
    /* a value that changes from material to material, written into the text and absent from the key */
    const closure = chapterScope(F); const loopOrFn = (d) => d.scope !== closure && d.scope !== F.top && !insideOf(d.scope.node, h.fn) && d.scope.depth > closure.depth;
    const inKey = new Set(); if (h.keyExpr) eachIn(h.keyExpr, (q) => { if (q.type === 'Identifier' && q.ref && q.ref.decl) inKey.add(q.ref.decl); });
    const bad = new Set(); for (const stageNode of stageWrites(h.fn)) eachIn(stageNode, (q) => { if (q.type !== 'Identifier' || !q.ref || !q.ref.decl) return; const d = q.ref.decl; if (!loopOrFn(d) || inKey.has(d)) return;
      if (d.init && F.strs(d.init, d.scope).every(v => v !== HOLE) && !(d.init.type === 'ConditionalExpression')) return;            // (a constant of its own function: the same for every material it makes)
      if (d.init && d.init.type === 'MemberExpression' && d.init.property.name === 'onBeforeCompile') return; bad.add(d.name); });
    if (bad.size && h.keyExpr && /\bString\(|toString\(\)|\bpk\b|\bkey\b/.test(F.text(h.keyExpr)) && [...bad].every(b => new RegExp('\\b' + b + '\\b').test(F.text(h.keyExpr)))) bad.clear();
    if (bad.size && h.keyExpr) { const M = [...bad].map(b => F.find(b, F.scopeAt(h.fn))).filter(Boolean), host = M.length && M.every(d => d.kind === 'param' && d.scope === M[0].scope) ? M[0].scope.node : null, K = host && [...inKey].find(d => d.kind === 'param' && d.scope === M[0].scope);
      const nm = host && (host.id || (host.up && host.up.type === 'VariableDeclarator' && host.up.id)), maker = nm && nm.type === 'Identifier' && F.find(nm.name, F.scopeAt(host.up || host));
      if (K && maker) { const at = (d) => host.params.findIndex(p => p.type === 'Identifier' && p.name === d.name), by = new Map(); for (const r of maker.refs) if (r.up && r.up.type === 'CallExpression' && r.up.callee === r.node) { const a = r.up.arguments, k = a[at(K)] ? F.text(a[at(K)]) : '', t = M.map(d => a[at(d)] ? tokText(F.text(a[at(d)])) : '').join('|'); if (!by.has(k)) by.set(k, new Set()); by.get(k).add(t); }
        const two = [...by].find(([, v]) => v.size > 1); if (!two && by.size) bad.clear(); else if (two) { add('bake', short(h.file), nm.name + ' ' + two[0], h.line, `${nm.name}(...) is given ${two[1].size} different ${[...bad].join(', ')} under one key, ${two[0]}: the second is drawn with the first one's program`); bad.clear(); } } }
    if (bad.size) add('bake', short(h.file), [...bad].join(','), h.line, `the hook on ${h.objT} writes ${[...bad].join(', ')} into its shader's text and ${h.keyExpr ? 'its key does not say which' : 'has no customProgramCacheKey: every material it makes is drawn with the first one\'s program'}`);
    for (const s of ['v', 'f']) { const T = threeNames()[s], N = h.names[s], still = (m, n) => m.has(n) ? [...m.get(n)].filter(c => !h.gone.has(c) && !/^transmission/.test(c)) : [];   // (transmission: glass that bends light, a material this game has none of)
      for (const n of N.g) { const c = still(T.g, n); if (c.length) add('glsl', short(h.file), n, h.line, `the hook declares ${n}, which three.js declares itself in ${c[0]} (${s === 'v' ? 'vertex' : 'fragment'} shader)`); }
      for (const n of N.l) { const c = still(T.l, n); if (c.length) add('glsl', short(h.file), n, h.line, `the hook lays a variable ${n} in main, where three.js's ${c[0]} has one of that name (${s === 'v' ? 'vertex' : 'fragment'} shader)`); } } }
  /* two hooks that can stand on one material: in one file (the engine's with every chapter's), one of them calling the hook before it */
  const eng = H.filter(h => !own(h.file)), ch = new Map(); for (const h of H) if (own(h.file)) { if (!ch.has(h.file)) ch.set(h.file, []); ch.get(h.file).push(h); }
  for (const [file, L0] of ch.size ? ch : [['src/vision.js', eng]]) { const L = ch.size ? [...L0, ...eng.filter(h => !L0.includes(h))] : eng;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (!a.chains && !b.chains) continue; if (a.eff === b.eff) continue;
      for (const s of ['v', 'f']) { const both = [...a.names[s].g].filter(n => b.names[s].g.has(n)).concat([...a.names[s].l].filter(n => b.names[s].l.has(n)));
        for (const n of new Set(both)) add('glsl', short(file), n, a.line, `${n} is declared by two hooks that can stand on one material (${s === 'v' ? 'vertex' : 'fragment'} shader): line ${a.line} (${a.objT}) and ${b.file === file ? 'line' : short(b.file)} ${b.line} (${b.objT})`); }
      for (const [n, t] of a.unis) if (b.unis.has(n) && b.unis.get(n) !== t) add('glsl', short(file), n, a.line, `the uniform ${n} is handed two owners by hooks that can stand on one material: ${t.slice(0, 40)} at line ${a.line} and ${b.unis.get(n).slice(0, 40)} at ${b.file === file ? 'line' : short(b.file)} ${b.line}`); } }
  return H; }
const insideOf = (n, a) => { for (let q = n; q; q = q.up) if (q === a) return true; return false; };
const eachIn = (n, fn) => { const go = (q) => { if (!q || typeof q.type !== 'string') return; fn(q); for (const k in q) { if (k === 'up' || k === 'loc' || k === 'ref') continue; const v = q[k]; if (Array.isArray(v)) v.forEach(c => c && go(c)); else if (v && typeof v.type === 'string') go(v); } }; go(n); };
const stageWrites = (fn) => { const o = []; eachIn(fn, (q) => { if (q.type === 'AssignmentExpression' && q.left.type === 'MemberExpression' && !q.left.computed && /^(vertex|fragment)Shader$/.test(q.left.property.name)) o.push(q.right); }); return o; };
/* the closure a chapter is written in: the function with the most of its own names (build's), else the file */
function chapterScope(F) { if (F.closure) return F.closure; let best = F.top; for (const s of F.scopes) if (s.fn && s.decl.size > best.decl.size) best = s; return (F.closure = best); }

const NOTFN = new Set(['Literal', 'TemplateLiteral', 'ObjectExpression', 'ArrayExpression', 'NewExpression', 'BinaryExpression', 'UnaryExpression', 'UpdateExpression']);
function scopeChecks(F) {
  for (const s of F.scopes) for (const d of s.decl.values()) { if (!s.parent) continue; const o = F.find(d.name, s.parent); if (!o) continue;
    const oFn = o.init && isFn(o.init);
    if (oFn && d.init && NOTFN.has(d.init.type)) for (const r of d.refs) if (r.up && r.up.type === 'CallExpression' && r.up.callee === r.node) { add('hide', short(F.name), d.name, F.line(r.node), `${d.name}(...) is called at line ${F.line(r.node)}, where ${d.name} is a value declared at line ${F.line(d.id)}: it hides the function of that name at line ${F.line(o.id)}`); break; }
    if (!oFn && o.init && o.init.type === 'ObjectExpression' && d.init && d.init.type === 'ObjectExpression') { const K = (n) => n.properties.every(p => p.type === 'Property' && !p.computed) ? new Set(n.properties.map(keyOf)) : null, ok = K(o.init), dk = K(d.init);
      if (ok && dk) { const set = new Set(d.refs.filter(r => r.up && r.up.type === 'MemberExpression' && r.up.object === r.node && !r.up.computed && r.up.up && r.up.up.type === 'AssignmentExpression' && r.up.up.left === r.up).map(r => r.up.property.name));
        for (const r of d.refs) if (r.up && r.up.type === 'MemberExpression' && r.up.object === r.node && !r.up.computed && ok.has(r.up.property.name) && !dk.has(r.up.property.name) && !set.has(r.up.property.name)) { add('hide', short(F.name), d.name + '.' + r.up.property.name, F.line(r.node), `${d.name}.${r.up.property.name} at line ${F.line(r.node)} asks the inner ${d.name} (line ${F.line(d.id)}) for a word only the outer one has (line ${F.line(o.id)})`); break; } } }
    if (WEAK && d.name.length > 3 && o.scope === chapterScope(F) && d.kind !== 'param' && (oFn || (o.init && /Object|Array/.test(o.init.type)))) add('hide', short(F.name), d.name, F.line(d.id), `${d.kind} ${d.name} at line ${F.line(d.id)} hides the chapter's own ${oFn ? 'function' : 'table'} of that name (line ${F.line(o.id)})`, true); }
  /* a function laid on one property twice, the later without the earlier */
  const props = new Map(); F.each((n) => { if (n.type !== 'AssignmentExpression' || n.operator !== '=' || n.left.type !== 'MemberExpression' || n.left.computed || !isFn(n.right)) return; if (!n.up || n.up.type !== 'ExpressionStatement') return;
    const base = n.left.object; if (base.type !== 'Identifier' || !base.ref || !base.ref.decl) return; const k = base.ref.decl, id = n.left.property.name; if (/^on[a-z]+$|^onBeforeCompile$|^customProgramCacheKey$|^onBeforeRender$|^onAfterRender$|^frame$|^onload$|^onerror$/.test(id)) return;
    if (!props.has(k)) props.set(k, new Map()); const m = props.get(k); if (!m.has(id)) m.set(id, []); m.get(id).push(n); });
  for (const [d, m] of props) for (const [id, L] of m) { if (L.length < 2) continue; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], same = tokText(F.text(a.right)) === tokText(F.text(b.right)); const box = (n) => { let q = n; while (q && !isFn(q)) q = q.up; return q; };
      if (same || box(a) !== box(b) || new RegExp('\\b' + d.name + '\\s*\\.\\s*' + id + '\\b').test(F.text(b.right))) continue; let bl = a.up.up, br = b.up.up; if (bl !== br) continue;
      add('prop', short(F.name), d.name + '.' + id, F.line(b), `${d.name}.${id} is given a function at line ${F.line(a)} and another at line ${F.line(b)}: the first is lost`); } } }

/* ------------------------------------------------------------------ the namespaces the whole game shares */
function gameChecks(files, own) {
  /* window, and the engine's own objects handed to a chapter */
  const win = new Map(); for (const F of files) F.each((n) => { if (n.type !== 'AssignmentExpression' || n.left.type !== 'MemberExpression' || n.left.computed || n.left.object.type !== 'Identifier') return; const o = n.left.object.name, p = n.left.property.name;
    if (o === 'window' && !(n.left.object.ref && n.left.object.ref.decl)) { if (p === '__CHAPTERS__') return; if (!win.has(p)) win.set(p, new Map()); win.get(p).set(F.name, F.line(n)); return; }
    if (!own(F.name)) return; const d = n.left.object.ref && n.left.object.ref.decl; if (!d) return; const engine = (o === 'THREE' || o === 'kit' || o === 'ctx' || o === 'api') && (d.kind === 'param' || (d.from && /\bctx\b|\bapi\b/.test(F.text(d.from)))) && !(d.from && /getContext/.test(F.text(d.from)));
    if (engine && !(o === 'ctx' && CANVAS.test(p))) add('window', short(F.name), o + '.' + p, F.line(n), `the chapter writes ${p} on the engine's own ${o}`); });
  for (const [p, m] of win) if (m.size > 1) add('window', 'across', p, 0, `window.${p} is written by ${[...m].map(([f, l]) => short(f) + ':' + l).join(' and ')}`);
  /* saved storage: every call's key, resolved to its text */
  const st = new Map(); for (const F of files) F.each((n) => { if (n.type !== 'CallExpression' || n.callee.type !== 'MemberExpression' || !/^(local|session)Storage$/.test(F.text(n.callee.object)) || !/^(get|set|remove)Item$/.test(n.callee.property.name)) return;
    const a = n.arguments[0], v = F.strs(a, F.scopeAt(n))[0]; if (v === HOLE) return; if (!st.has(v)) st.set(v, new Map()); st.get(v).set(F.name + '|' + F.text(a), F.line(n)); });
  for (const [v, m] of st) if (m.size > 1) add('store', 'across', v, 0, `the saved key '${v}' is reached as ${[...m].map(([k, l]) => { const [f, t] = k.split('|'); return t + ' in ' + short(f) + ':' + l; }).join(' and ')}`);
  return { store: st }; }
/* the settings of a place: one name, one meaning, and nothing given that nobody reads */
const GRADES = ['name', 'k', 'keep', 'at', 'films', 'fine', 'sky', 'mirror', 'shadow', 'high'];
function lookChecks() { const P = 'src/place/index.mjs', L = 'src/place/looks.json'; if (!fs.existsSync(abs(P)) || !fs.existsSync(abs(L))) return; const t = read(P), at = new Map(); for (const m of t.matchAll(/\bof\('([A-Za-z0-9_]+)'/g)) { if (!at.has(m[1])) at.set(m[1], []); at.get(m[1]).push(t.slice(0, m.index).split('\n').length); }
  for (const [k, l] of at) if (l.length > 1) add('look', 'place/index.mjs', k, l[1], `the setting '${k}' is asked for in ${l.length} places (lines ${l.join(' and ')}): one name for two things, or one thing read twice`);
  const num = (read('src/main.js').match(/const GRADE_NUM = \[([^\]]*)\]/) || ['', ''])[1].split(',').map(q => q.trim().replace(/'/g, '')), known = new Set([...at.keys(), ...num, ...GRADES]); if (at.size < 10 || num.length < 5) add('look', 'place/index.mjs', '(the reader)', 0, 'the settings could not be read: this check looks at nothing');
  const walk = (c, o) => { for (const k in o) { if ((k === 'at' || k === 'films') && o[k] && typeof o[k] === 'object') { for (const a in o[k]) if (o[k][a] && typeof o[k][a] === 'object') walk(c, o[k][a]); } else if (!known.has(k)) add('look', 'place/looks.json', c + ':' + k, 0, `${c} gives the setting '${k}', which nothing reads`); } }; const J = JSON.parse(read(L)); for (const c in J) if (J[c] && typeof J[c] === 'object') walk(c, J[c]); }
const CANVAS = /^(fillStyle|strokeStyle|lineWidth|lineCap|lineJoin|font|textAlign|textBaseline|globalAlpha|globalCompositeOperation|shadow\w+|filter|imageSmoothing\w+|miterLimit|lineDashOffset|direction|letterSpacing|fontKerning)$/;

/* the page: ids made in code, custom properties, the HUD's registry */
function pageChecks(files, html, hud) {
  const stat = new Set([...html.matchAll(/<[a-zA-Z][^>]*?\sid="([^"]+)"/g)].map(m => m[1])), dyn = new Map();
  for (const F of files) F.each((n) => { let v = null; if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression' && !n.left.computed && n.left.property.name === 'id' && n.right.type === 'Literal' && typeof n.right.value === 'string') { const b = n.left.object; const d = b.type === 'Identifier' && b.ref && b.ref.decl; if (d && d.init && /createElement/.test(F.text(d.init)) || (b.type === 'Identifier' && createdIn(F, n, b.name))) v = n.right.value; }
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name === 'setAttribute' && n.arguments[0] && n.arguments[0].value === 'id' && n.arguments[1] && n.arguments[1].type === 'Literal') v = String(n.arguments[1].value);
    if (v == null) return; if (!dyn.has(v)) dyn.set(v, []); dyn.get(v).push({ F, n }); });
  for (const [v, L] of dyn) { if (stat.has(v)) add('id', short(L[0].F.name), v, L[0].F.line(L[0].n), `an element is made in code with the id '${v}', which the page already has`);
    const hosts = new Set(L.map(({ F, n }) => { let q = n; while (q && !isFn(q)) q = q.up; return F.name + '|' + (q ? q.start : 0); })); if (hosts.size > 1) add('id', 'across', v, 0, `two functions each make an element with the id '${v}': ${L.map(({ F, n }) => short(F.name) + ':' + F.line(n)).join(' and ')}`); }
  /* custom properties: set by code on the whole page, and set by a rule or by code for one piece of it */
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, ''), decl = new Map();
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const q of m[2].matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) { if (!decl.has(q[1])) decl.set(q[1], new Set()); decl.get(q[1]).add(m[1].trim().replace(/\s+/g, ' ').slice(-60)); }
  const js = new Map(); for (const F of files) F.each((n) => { if (n.type !== 'CallExpression' || n.callee.type !== 'MemberExpression' || n.callee.property.name !== 'setProperty' || !n.arguments[0]) return; const v = F.strs(n.arguments[0], F.scopeAt(n))[0]; if (!v.startsWith('--') || v.includes(HOLE)) return;
    const whole = /documentElement|document\.body|^root(Style)?\b|^doc(El)?\b|^html\b/.test(F.text(n.callee.object)); if (!js.has(v)) js.set(v, { whole: new Set(), piece: new Set() }); js.get(v)[whole ? 'whole' : 'piece'].add(short(F.name) + ':' + F.line(n)); });
  for (const [v, o] of js) { const rules = [...(decl.get(v) || [])].filter(s => !/(^|,)\s*(:root|html|body)\b[^ ]*\s*$/.test(s)); if (o.whole.size && (rules.length || o.piece.size)) add('css', 'shell.html', v, 0, `${v} is set by code on the whole page (${[...o.whole].slice(0, 3).join(', ')}) and for one piece of it (${[...rules.slice(0, 2), ...[...o.piece].slice(0, 2)].join('; ')})`); }
  /* one selector given two values for one property in two rules of the same block: the later always wins, and the earlier is a style nobody sees
     (a shared style for several things and then one of them's own is how a stylesheet is written, and is no clash) */
  { const T = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => [html.slice(0, m.index).split('\n').length + m[0].slice(0, m[0].indexOf(m[1])).split('\n').length - 1, m[1].replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, ' '))]), R = new Map();
    for (const [l0, t] of T) { const stack = []; let from = 0; const lineAt = (k) => l0 + t.slice(0, k).split('\n').length - 1; for (let k = 0; k < t.length; k++) { const c = t[k]; if (c === '{') { const sel = t.slice(from, k).trim().replace(/\s+/g, ' '); if (sel.startsWith('@')) { stack.push(sel); from = k + 1; continue; } const e = t.indexOf('}', k), ctx = stack.join(' & '); if (!/keyframes|font-face/.test(ctx)) { const list = sel.split(/,(?![^(]*\))/).map(x => x.trim()), P = new Map(); for (const d of t.slice(k + 1, e).split(/;(?![^(]*\))/)) { const q = /^\s*([\w-]+)\s*:\s*([\s\S]+)$/.exec(d); if (q) P.set(q[1], q[2].trim().replace(/\s+/g, ' ')); }
              for (const o of list) { const key = ctx + '|' + o; if (!R.has(key)) R.set(key, []); R.get(key).push({ line: lineAt(k), P, list }); } } k = e; from = e + 1; } else if (c === '}') { stack.pop(); from = k + 1; } else if (c === ';' && !stack.length) from = k + 1; } }
    for (const [key, L] of R) for (let j = 1; j < L.length; j++) for (const [p, v] of L[j].P) { const a = L.slice(0, j).reverse().find(x => x.P.has(p)); if (!a || a.P.get(p) === v || /!important/.test(a.P.get(p))) continue; if (a.list.length > L[j].list.length && L[j].list.every(x => a.list.includes(x))) continue; const [ctx, sel] = key.split('|');
      add('rule', 'shell.html', `${ctx ? ctx + ' ' : ''}${sel} ${p}`, L[j].line, `${sel}${ctx ? ' in ' + ctx : ''} is given ${p} twice: ${a.P.get(p).slice(0, 60)} (line ${a.line}), then ${v.slice(0, 60)} (line ${L[j].line}): the first is never seen`); } }
  /* the HUD's registry: one thing, one list that places it; a row's id once */
  const place = new Map(), ids = new Map(); const one = (sel, list) => { for (const s of String(sel).split(',').map(x => x.trim())) { if (!place.has(s)) place.set(s, []); place.get(s).push(list); } };
  for (const s of hud.fixed || []) one(typeof s === 'string' ? s : s.sel || s.items, 'fixed'); for (const s of hud.world || []) one(typeof s === 'string' ? s : s.sel, 'world');
  for (const r of hud.fit || []) { one(r.box || r.items || r.host, 'fit:' + r.id); if (ids.has(r.id)) add('hud', 'src/hudlayout.json', r.id, 0, `two rows of the registry's fit list carry the id '${r.id}'`); ids.set(r.id, r); }
  for (const [s, L] of place) if (L.length > 1) add('hud', 'src/hudlayout.json', s, 0, `${s} stands in ${L.join(' and ')} of the HUD's registry: placed two ways`); }
/* `el = document.createElement(..)` written to a name declared earlier, before this place in the same function */
function createdIn(F, n, name) { let q = n; while (q && !isFn(q)) q = q.up; const t = F.src.slice(q ? q.start : 0, n.start); return new RegExp('\\b' + name + '\\s*=\\s*document\\.createElement').test(t); }

/* a chapter's labels, keys and saved letters */
const ENGINE_KEYS = { KeyF: 'the torch', KeyV: 'Spirit Vision', KeyE: 'the hand', KeyI: 'the bag', KeyM: 'the menu', Escape: 'close', KeyW: 'walk', KeyA: 'walk', KeyS: 'walk', KeyD: 'walk', ArrowUp: 'walk', ArrowDown: 'walk', ArrowLeft: 'walk', ArrowRight: 'walk', ShiftLeft: 'walk', ShiftRight: 'walk' };
function labelChecks(F, strings) {
  const prop = (o, k) => { for (const p of o.properties) if (p.type === 'Property' && !p.computed && keyOf(p) === k) return p.value; return null; }, val = (n) => n ? F.strs(n, F.scopeAt(n)).filter(v => !v.includes(HOLE)) : [];
  const spots = []; const spot = (o) => { const id = val(prop(o, 'id'))[0], pr = prop(o, 'prompt'), en = prop(o, 'enabled'), on = prop(o, 'onInteract'); if (id == null) return; const acts = []; if (on) eachIn(on, (q) => { if (q.type === 'CallExpression' && q.callee.type === 'Identifier') acts.push(q.callee.name); });
    spots.push({ id, prompt: val(pr), phases: new Set([...(en ? F.text(en) : '').matchAll(/phase\s*===\s*'(\w+)'/g)].map(m => m[1])), act: acts.sort().join(' '), line: F.line(o) }); };
  const apart = (a, b) => (a.phases.size && b.phases.size && ![...a.phases].some(p => b.phases.has(p))) || (a.act && a.act === b.act);
  F.each((n) => { if (n.type === 'VariableDeclarator' && n.id.name === 'hotspots' && n.init && n.init.type === 'ArrayExpression') for (const e of n.init.elements) { const o = e && F.obj(e, F.scopeAt(e)); if (o) spot(o.node); }
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name === 'push' && F.text(n.callee.object) === 'hotspots') for (const e of n.arguments) { const o = F.obj(e, F.scopeAt(e)); if (o) spot(o.node); } });
  const ids = new Map(), pr = new Map(); for (const h of spots) { if (ids.has(h.id)) add('label', short(F.name), 'hotspot ' + h.id, h.line, `two hotspots of the chapter carry the id '${h.id}' (lines ${ids.get(h.id).line} and ${h.line})`); ids.set(h.id, h);
    for (const t of h.prompt) { if (!t) continue; if (!pr.has(t)) pr.set(t, []); const o = pr.get(t).find(q => q.id !== h.id && !apart(q, h)); if (o) add('label', short(F.name), 'prompt ' + t, h.line, `the hotspots '${o.id}' (line ${o.line}) and '${h.id}' (line ${h.line}) do different things and can both be offered as "${t}"`); pr.get(t).push(h); } }
  /* what presses what: the chapter's own buttons, the rails' hold, the tag mode's acts; and which of the engine's keys are live here */
  const has = (re) => re.test(F.src), live = { ...ENGINE_KEYS }; if (!has(/\bvision:\s*[{(A-Z]/)) delete live.KeyV; if (has(/\bweapon:\s*\{/)) Object.assign(live, { Space: 'fire', KeyR: 'reload', KeyQ: 'aim' });
  const btn = []; F.each((n) => { if (n.type !== 'CallExpression' || n.callee.type !== 'MemberExpression' || n.callee.property.name !== 'button' || !/kit$/i.test(F.text(n.callee.object)) || !n.arguments[1] || n.arguments[1].type !== 'ObjectExpression') return; const o = n.arguments[1], key = val(prop(o, 'key'))[0], lab = val(prop(o, 'label')); if (key || lab.length) btn.push({ id: val(n.arguments[0])[0], key, lab, line: F.line(n) }); });
  const keys = new Map(); for (const b of btn) { if (b.key && live[b.key]) add('label', short(F.name), 'key ' + b.key, b.line, `the chapter's button '${b.id}' is pressed by ${b.key}, which is ${live[b.key]} in this chapter`);
    if (b.key) { if (keys.has(b.key) && keys.get(b.key) !== b.id) add('label', short(F.name), 'key ' + b.key, b.line, `two of the chapter's buttons, '${keys.get(b.key)}' and '${b.id}', are pressed by ${b.key}`); keys.set(b.key, b.id); }
    for (const t of b.lab) if (t && strings.has(t.toLowerCase())) add('label', short(F.name), 'button ' + t, b.line, `the chapter's button '${b.id}' reads "${t}", as the engine's own ${strings.get(t.toLowerCase())} does`); }
  /* the tag mode: one key an act for one body */
  F.each((n) => { if (n.type !== 'Property' || n.computed || keyOf(n) !== 'acts' || n.value.type !== 'ArrayExpression') return; const m = new Map(); for (const e of n.value.elements) { if (!e || e.type !== 'ObjectExpression') continue; const k = val(prop(e, 'key'))[0], id = val(prop(e, 'id'))[0]; if (!k) continue; if (m.has(k)) add('label', short(F.name), 'act key ' + k, F.line(e), `the acts '${m.get(k)}' and '${id}' of one body share the key ${k}`); m.set(k, id); if (k === (F.src.match(/keys:\s*\{\s*switch:\s*'(\w+)'/) || [])[1]) add('label', short(F.name), 'act key ' + k, F.line(e), `the act '${id}' has the key that changes who is played, ${k}`); } });
  /* the saved letters: got('x') in two functions */
  const L = new Map(), via = new Map(), host = (n) => { let q = n; while (q && !(isFn(q) && (q.type === 'FunctionDeclaration' || !q.up || q.up.type === 'VariableDeclarator'))) q = q.up; return q; }, book = (v, q, line) => { if (!L.has(v)) L.set(v, new Map()); L.get(v).set(q ? q.start : 0, line); };
  F.each((n) => { if (n.type !== 'CallExpression' || n.callee.type !== 'Identifier' || n.callee.name !== 'got' || !n.arguments[0]) return; const q = host(n), a = n.arguments[0]; if (a.type === 'Literal') { book(String(a.value), q, F.line(n)); return; }
    let id = null; eachIn(a, (x) => { if (x.type === 'Identifier' && x.ref && x.ref.decl && x.ref.decl.kind === 'param') id = x.ref.decl; }); if (id && q && q.id) { const i = q.params.findIndex(p => p.type === 'Identifier' && p.name === id.name); if (i >= 0) via.set(q, i); } });
  F.each((n) => { if (n.type !== 'CallExpression' || n.callee.type !== 'Identifier' || !n.callee.ref || !n.callee.ref.decl) return; const f = n.callee.ref.decl.init; if (!via.has(f)) return; const a = n.arguments[via.get(f)]; if (a && a.type === 'Literal') book(String(a.value), f, F.line(n)); });
  for (const [v, m] of L) if (m.size > 1) add('mark', short(F.name), v, [...m.values()][0], `the saved letter '${v}' is booked in ${m.size} functions (lines ${[...m.values()].join(' and ')})`); }

/* the registries of build.py, the masters' key records, the voice lines, the beds, the string sheet */
function registryChecks(chapFiles) {
  const py = `
import ast, json, sys
t = ast.parse(open(sys.argv[1], encoding='utf-8').read()); out = {}
for n in t.body:
    if isinstance(n, ast.Assign) and getattr(n.targets[0], 'id', '') == 'ASSETS' and isinstance(n.value, ast.Dict):
        for k, v in zip(n.value.keys, n.value.values):
            if isinstance(k, ast.Constant) and isinstance(v, ast.Tuple) and isinstance(v.elts[0], ast.Constant): out[k.value] = v.elts[0].value
print(json.dumps(out))`;
  const A = JSON.parse(execFileSync('python3', ['-I', '-c', py, abs('build.py')], { encoding: 'utf8' })), byFile = new Map();
  for (const k in A) { if (!byFile.has(A[k])) byFile.set(A[k], []); byFile.get(A[k]).push(k); } for (const [f, ks] of byFile) if (ks.length > 1) add('asset', 'build.py', ks.join('+'), 0, `one file, ${f}, under ${ks.length} asset keys: ${ks.join(', ')}`);
  /* the lists are those the PROJECT has, laid out here or not: the machine that makes the releases keeps some folders of it and no others (tools/gpu/up.sh), had none of these, and said nothing until 25 Dec 2026 */
  const M = abs('masters'), rec = new Map(), LISTS = new Map(); if (fs.existsSync(M)) for (const v of fs.readdirSync(M)) for (const kind of ['props', 'people', 'light']) { const f = path.join(M, v, kind, 'keys.json'); if (fs.existsSync(f)) LISTS.set('masters/' + v + '/' + kind + '/keys.json', () => fs.readFileSync(f, 'utf8')); }
  try { const g = (...a) => execFileSync('git', ['-C', abs('.'), ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); for (const f of g('ls-files', 'masters/*/keys.json').split('\n')) if (/^masters\/[^/]+\/(props|people|light)\/keys\.json$/.test(f) && !LISTS.has(f)) LISTS.set(f, () => g('show', ':' + f)); } catch { /* a folder that is no copy of the project: what lies there is read */ }
  KEYLISTS = LISTS.size;
  for (const [f, get] of [...LISTS].sort()) { const [, v, kind] = f.split('/'); let J; try { J = JSON.parse(get()); } catch (e) { add('asset', 'masters', f, 0, `${f} could not be read: ${String(e.message).split('\n')[0].slice(0, 120)}`); continue; }
    for (const r of Array.isArray(J) ? J : J.keys || []) { if (!r || !r.key || !r.file) continue; const file = String(r.file).startsWith('assets/') ? r.file : 'assets/' + r.file, w = v + '/' + kind; if (rec.has(r.key) && rec.get(r.key).file !== file) add('asset', 'masters', r.key, 0, `the asset key ${r.key} is ${rec.get(r.key).file} in ${rec.get(r.key).w} and ${file} in ${w}`); rec.set(r.key, { file, w }); if (A[r.key] && A[r.key] !== file) add('asset', 'masters', r.key, 0, `the asset key ${r.key} is ${A[r.key]} in build.py and ${file} in ${w}`); } }
  const snd = new Set(fs.existsSync(abs('assets/audio')) ? fs.readdirSync(abs('assets/audio')).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)) : []);
  if (fs.existsSync(abs('src/voicelines.js'))) { const F = new File('src/voicelines.js', read('src/voicelines.js')), seen = new Map(); F.each((n) => { if (n.type !== 'ObjectExpression') return; const id = n.properties.find(p => p.type === 'Property' && !p.computed && keyOf(p) === 'id'), tx = n.properties.find(p => p.type === 'Property' && !p.computed && keyOf(p) === 'text'); if (!id || !tx || id.value.type !== 'Literal') return; const v = id.value.value; if (seen.has(v)) add('sound', 'voicelines.js', v, F.line(n), `the voice line ${v} has two rows (lines ${seen.get(v)} and ${F.line(n)})`); seen.set(v, F.line(n)); }); }
  for (const F of chapFiles) F.each((n) => { if (n.type !== 'VariableDeclarator' || n.id.name !== 'BED_NAMES' || !n.init || n.init.type !== 'ArrayExpression') return; for (const e of n.init.elements) if (e && e.type === 'Literal' && snd.has(e.value)) add('sound', short(F.name), 'bed ' + e.value, F.line(e), `the bed '${e.value}' has the name of a sound: build.py counts the chapter as asking for it`); });
  /* the string sheet: a chapter's rows begin with its key, a voice line's with voice. */
  const keys = chapFiles.map(F => path.basename(F.name, '.js')), S = new File('src/strings.js', read('src/strings.js')), lab = new Map();
  S.each((n) => { if (n.type !== 'Property' || n.computed || n.value.type !== 'Literal' || typeof n.value.value !== 'string') return; const k = keyOf(n); if (/^voice\./.test(k) || keys.some(c => k.startsWith(c + '.'))) add('sheet', 'strings.js', k, S.line(n), `the string '${k}' has the shape of a ${/^voice/.test(k) ? 'voice line' : 'chapter'}'s own row in the sheet`);
    if (/^hud\.(torch|vision|bag|menu|sound|fire|reload|aim|items|inventory|help|eye)\w*$/i.test(k) && n.value.value.length < 16) lab.set(n.value.value.toLowerCase(), k); });
  return lab; }

/* a chapter's parts joined in name order as its assembler joins them (its copied ranges laid in, its voice table left out: an unfinished folder is
   read too, before its new models have their rows), each line remembering its part */
const VER = process.env.CLASHSCAN_V || 'v33.0', ASM = path.join(ROOT, 'masters', VER, 'assemble.py'), COPIED = fs.existsSync(ASM) ? (fs.readFileSync(ASM, 'utf8').match(/COPY_FROM\s*=\s*\{[\s\S]*?'COPY'\s*:\s*\(\s*'([^']+)'/) || [])[1] : null, PIN = COPIED ? read(COPIED).split('\n') : [];
function join(d) { const out = [], at = [], files = fs.readdirSync(d).filter(f => f.endsWith('.js')).sort();
  for (const f of files) fs.readFileSync(path.join(d, f), 'utf8').split('\n').forEach((l, i) => { const m = /^\/\/@@COPY (\d+)-(\d+) :: /.exec(l); if (m) for (let k = +m[1]; k <= +m[2]; k++) { out.push(PIN[k - 1] || ''); at.push('a copied line of ' + path.basename(COPIED || '') + ':' + k); } else { out.push(l); at.push(f + ':' + (i + 1)); } });
  return { src: out.join('\n'), at, files }; }

/* ================================================================== several at work on one chapter: --parts */
if (FLAG('--parts')) {
  const dirsOf = process.argv.slice(2).filter(a => !a.startsWith('--')).map(d => path.resolve(d)), [base, ...dirs] = dirsOf; if (!base || !dirs.length) { console.error('clashscan --parts <base parts folder> <parts folder> ...'); process.exit(2); }
  const nameOf = (d) => path.basename(d) === 'parts' ? (path.basename(path.dirname(d)) === 'v33.0' ? 'the tree' : path.basename(path.dirname(d))) : path.basename(d);
  const load = (d) => { const { src, at, files } = join(d);
    let F; try { F = new File(nameOf(d), src); } catch (e) { console.log(`  ${nameOf(d)}: does not parse yet: ${e.message}${e.loc ? ' at ' + at[e.loc.line - 1] : ''}`); return null; }
    const C = chapterScope(F), topN = new Map(), inner = new Map(), words = new Map(), gl = new Map(), pos = (n) => at[F.line(n) - 1];
    for (const s of F.scopes) for (const q of s.decl.values()) { if (s === C || s === F.top || (s.fn && s.decl.size > 60 && s.depth <= C.depth + 1)) topN.set(q.name, { at: pos(q.id), kind: q.init && isFn(q.init) ? 'function' : q.kind }); else if (q.kind !== 'param') { if (!inner.has(q.name)) inner.set(q.name, []); inner.get(q.name).push(pos(q.id)); } }
    F.each((n) => { if (n.type === 'Literal' && typeof n.value === 'string' && /^[wpu]\d{2}[a-z0-9]+$|^(ch|zv|ck|dr|tv)\d{2}\w+$/.test(n.value)) words.set("key '" + n.value + "'", pos(n)); if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression' && !n.left.computed && n.left.property.name === 'name' && n.right.type === 'Literal') words.set("thing named '" + n.right.value + "'", pos(n));
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && /^(place|group|room)$/.test(n.callee.name) && n.arguments[0] && n.arguments[0].type === 'Literal') words.set(n.callee.name + " '" + n.arguments[0].value + "'", pos(n)); });
    const hooks = hooksOf(F); for (const h of hooks) { for (const k of h.keys || []) if (!k.includes(HOLE)) words.set("program key '" + k + "'", at[h.line - 1]); for (const s of ['v', 'f']) for (const x of h.names[s].g) gl.set(x, at[h.line - 1]); }
    const rows = src.split('\n'); return { n: nameOf(d), F, topN, inner, words, gl, files: new Map(files.map(f => [f, f])), at, row: (a) => (rows[at.indexOf(a)] || '').trim() }; };
  const B = load(base); if (!B) process.exit(2); const X = dirs.map(load).filter(Boolean); let bad = 0; const said = new Set(), say = (s) => { if (said.has(s)) return; said.add(s); bad++; console.log('CLASH ' + s); };
  const plus = (m, b) => new Map([...m].filter(([k]) => !b.has(k)));
  for (const x of X) { x.aTop = plus(x.topN, B.topN); x.aWords = plus(x.words, B.words); x.aGl = plus(x.gl, B.gl); x.aFiles = plus(x.files, B.files); x.aInner = new Map([...x.inner].filter(([k, L]) => L.length > (B.inner.get(k) || []).length));
    const names = [...x.aTop.keys()]; console.log(`  ${x.n}: ${x.aTop.size} new names of the chapter's own${ALL ? ' (' + names.join(', ') + ')' : ''}, ${x.aWords.size} new keys and things, ${x.aGl.size} new shader names${x.aFiles.size ? '; new part ' + [...x.aFiles.keys()].join(', ') : ''}`);
    /* its new names against the names the chapter's inner scopes already have, and its new inner names against the chapter's own: only where the
       inner one is then used as the outer one is (`hide`), or, for a function, listed with --weak */
    const f0 = findings.length; scopeChecks(x.F); const now = findings.splice(f0).filter(f => f.kind === 'hide' && !f.weak); const b0 = findings.length; if (now.length) { scopeChecks(B.F); } const was = new Set(findings.splice(b0).filter(f => f.kind === 'hide').map(f => f.name)); for (const f of now) if (!was.has(f.name)) say(`${x.n}: ${f.what.replace(/line (\d+)/g, (m, l) => x.at[l - 1])}`);
    if (WEAK) for (const [k, v] of x.aTop) if (k.length > 2 && v.kind === 'function' && B.inner.has(k)) console.log(`  weak  ${x.n}: its new function ${k} (${v.at}) has a name inner scopes of the chapter use (${B.inner.get(k).slice(0, 3).join(', ')})`);
    if (WEAK) for (const [k, L] of x.aInner) if (k.length > 3 && B.topN.has(k) && B.topN.get(k).kind === 'function') console.log(`  weak  ${x.n}: a new inner ${k} (${L.filter(l => !(B.inner.get(k) || []).includes(l))[0]}) hides the chapter's own function (${B.topN.get(k).at})`); }
  const HAVE = new Set([...read('build.py').matchAll(/['"](\w+)['"]\s*:\s*\(\s*['"]assets\//g)].map(m => m[1])), models = new Map(); for (const x of X) for (const [k, v] of x.aWords) { const m = /^key '([wp]\w+)'$/.exec(k); if (!m) continue; if (!models.has(m[1])) models.set(m[1], []); models.get(m[1]).push(x.n + ' ' + v); }
  for (const [k, L] of models) console.log(`  model '${k}': ${HAVE.has(k) ? 'the game has it already (one file, one meaning)' : 'NEW, needs its row in keys.json'}; asked for by ${L.join(', ')}${L.length > 1 && HAVE.has(k) ? ': name it once in a_head.js' : ''}`);
  for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) { const a = X[i], b = X[j], two = (kind, A, C, same) => { for (const [k, v] of A) if (C.has(k)) { const w = C.get(k); if (same && same(k)) continue; say(`${a.n} and ${b.n} both add ${kind} ${k} (${typeof v === 'string' ? v : v.at} and ${typeof w === 'string' ? w : w.at})`); } };
    /* (the same text added by both is one change carried twice, a mend one of them took from the tree: no clash) */
    const srcOf = (x, k) => { const q = [...x.F.scopes].map(s => s.decl.get(k)).find(Boolean); return q && q.init ? tokText(x.F.text(q.init)) : null; };
    two('the name', a.aTop, b.aTop, (k) => { const s = srcOf(a, k), t = srcOf(b, k); return s && s === t; }); two('the', a.aWords, b.aWords, (k) => { const m = /^key '(\w+)'$/.exec(k); return (m && HAVE.has(m[1])) || a.row(a.aWords.get(k)) === b.row(b.aWords.get(k)); }); two('the shader name', a.aGl, b.aGl); two('the part', a.aFiles, b.aFiles);
    for (const [p, q] of [[a, b], [b, a]]) for (const [k, v] of p.aTop) if (k.length > 2 && v.kind === 'function' && q.aInner.has(k) && !q.aTop.has(k)) { const L = q.inner.get(k).filter(l => !(B.inner.get(k) || []).includes(l)); say(`${p.n} adds the function ${k} (${v.at}); ${q.n} uses that name for something of its own inside a scope (${L[0]})`); } }
  console.log(`clashscan --parts: ${X.length} of ${dirs.length} folders against ${nameOf(base)}; ${bad} clashes`); process.exit(bad ? 1 : 0);
}

/* ================================================================== --prove */
if (FLAG('--prove')) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clashscan-prove-')); fs.mkdirSync(path.join(tmp, 'src/chapters/e5'), { recursive: true }); fs.mkdirSync(path.join(tmp, 'assets/audio'), { recursive: true }); fs.mkdirSync(path.join(tmp, 'masters/v0/props'), { recursive: true }); fs.mkdirSync(path.join(tmp, 'src/place'), { recursive: true });
  for (const f of ['src/main.js', 'src/vision.js', 'src/fontpick.js', 'src/strings.js', 'src/voicelines.js', 'src/hudlayout.json', 'shell.html', 'build.py', 'src/place/index.mjs', 'src/place/looks.json']) if (fs.existsSync(abs(f))) fs.copyFileSync(abs(f), path.join(tmp, f));
  for (const f of fs.readdirSync(abs('assets/audio'))) if (/^u55b/.test(f)) fs.writeFileSync(path.join(tmp, 'assets/audio', f), '');
  const put = (rel, a, b) => { const p = path.join(tmp, rel), t = fs.readFileSync(p, 'utf8'); if (t.split(a).length !== 2) throw new Error('prove: anchor not unique in ' + rel + ': ' + a.slice(0, 60)); fs.writeFileSync(p, t.replace(a, () => b)); };
  const real = read('src/chapters/e5/e5c5.js'); fs.writeFileSync(path.join(tmp, 'src/chapters/e5/e5c5.js'), real); fs.writeFileSync(path.join(tmp, 'src/chapters/e5/e5c4.js'), read('src/chapters/e5/e5c4.js'));
  const anchor = 'const BED_NAMES = ['; put('src/chapters/e5/e5c5.js', anchor, `
    function pvHooks(m, m2, k) {
      m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nfloat pvOne() { return 1.0; }'); }; m.customProgramCacheKey = () => 'pvkey';
      m2.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nfloat pvTwo() { return 2.0; }'); }; m2.customProgramCacheKey = () => 'pvkey'; }
    function pvBake(m, k) { m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nconst float pvK = ' + k + ';'); }; }
    function pvChain(m) { const prev = m.onBeforeCompile; m.onBeforeCompile = function (sh, r) { prev.call(this, sh, r); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nuniform float uWlK2; float pvOne() { return 3.0; }'); }; m.customProgramCacheKey = () => 'pvchain'; }
    function pvThree(m) { m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nuniform vec3 diffuse;'); }; m.customProgramCacheKey = () => 'pvthree'; }
    const pvMk = (m, text, key) => { m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', text); }; m.customProgramCacheKey = () => key; }; pvMk(1, 'float a;', 'pvm'); pvMk(2, 'float b;', 'pvm');
    function pvPaint(x) { return x; } function pvHide() { const pvPaint = 4; return pvPaint(2); }
    const pvTable = { near: 1, far: 2 }; function pvHide2() { const pvTable = { near: 3 }; return pvTable.far; }
    const pvObj = {}; pvObj.tick = function () { return 1; }; pvObj.tick = function () { return 2; };
    window.pvShared = 1; kit.pvVerb = () => 1; THREE.pvThing = 2;
    const PVSAVE = 'mz.encounters.checkpoint'; localStorage.setItem(PVSAVE, '1');
    { const pvEl = document.createElement('div'); pvEl.id = 'hud'; }
    { const pvA = document.createElement('div'); pvA.id = 'pvBox'; }
    function pvOther() { const pvB = document.createElement('div'); pvB.id = 'pvBox'; }
    document.documentElement.style.setProperty('--pvW', '1'); 
    kit.button('pv1', { label: 'PV', key: 'KeyF', onPress: () => {} }); kit.button('pv2', { label: 'PV2', key: 'KeyG', onPress: () => {} }); kit.button('pv3', { label: 'PV3', key: 'KeyG', onPress: () => {} });
    const pvTag = { acts: [{ id: 'one', key: 'Space' }, { id: 'two', key: 'Space' }] };
    function pvMarkA() { got('Q'); } function pvMarkB() { got('Q'); }
    hotspots.push({ id: 'rack', prompt: 'Press the planted thing', onInteract() { return pvMarkA(); } }, { id: 'pvh', prompt: 'Press the planted thing', onInteract() { return pvMarkB(); } });
    const BED_NAMES = [`);
  put('src/place/index.mjs', "of('gleam', 0.6)", "of('gleam', 0.6) + 0 * of('lee', 0)"); { const p = path.join(tmp, 'src/place/looks.json'), J = JSON.parse(fs.readFileSync(p, 'utf8')); J.ch1.pvNobody = 1; fs.writeFileSync(p, JSON.stringify(J)); }
  put('src/chapters/e5/e5c5.js', "'ac', 'cor', 'city',", "'ac', 'u55bac', 'cor', 'city',");
  fs.appendFileSync(path.join(tmp, 'src/chapters/e5/e5c4.js'), '\nwindow.pvShared = 2;\n');
  put('shell.html', '</style>', '#hud .pvPiece{--pvW:2;color:red}#hud .pvTwice{left:3px}#hud .pvTwice,#hud .pvOther{left:5px}</style>');
  { const p = path.join(tmp, 'src/hudlayout.json'), J = JSON.parse(fs.readFileSync(p, 'utf8')); J.fixed.push(J.fit.find(r => r.box).box); J.fit.push({ ...J.fit[0] }); fs.writeFileSync(p, JSON.stringify(J)); }
  { const p = path.join(tmp, 'build.py'), t = fs.readFileSync(p, 'utf8'), m = t.match(/\n    '(\w+)': \('(assets\/[^']+)'/); fs.writeFileSync(p, t.replace('\nASSETS = {\n', `\nASSETS = {\n    'pvtwin': ('${m[2]}', False, False),\n`)); fs.writeFileSync(path.join(tmp, 'masters/v0/props/keys.json'), JSON.stringify([{ key: m[1], file: 'pvother.glb' }])); }
  { const p = path.join(tmp, 'src/voicelines.js'), t = fs.readFileSync(p, 'utf8'), m = t.match(/\n(\s*)\{ id: "(\w+)", who: "(\w+)"/); fs.writeFileSync(p, t.replace(m[0], `\n${m[1]}{ id: "${m[2]}", who: "${m[3]}", ch: "ch1", where: "planted", text: "planted", secs: 1 },` + m[0])); }
  { const p = path.join(tmp, 'src/strings.js'), t = fs.readFileSync(p, 'utf8'), m = t.match(/\n(\s*)'([a-z]+\.[A-Za-z.]+)': '/); fs.writeFileSync(p, t.replace(m[0], `\n${m[1]}'e5c5.pvRow': 'x',` + m[0])); }
  let out = ''; try { out = execFileSync('node', [SELF], { env: { ...process.env, CLASHSCAN_ROOT: tmp }, encoding: 'utf8', maxBuffer: 1 << 26 }); } catch (e) { out = (e.stdout || '') + (e.stderr || ''); }
  fs.rmSync(tmp, { recursive: true, force: true });
  const want = [['prog', "the key 'pvkey'", /prog .*'pvkey'/], ['bake', 'a value in the text, no key', /bake .*writes k into/], ['bake', 'two texts under the key a caller gives', /bake .*pvMk\(\.\.\.\) is given 2 different text/], ['glsl', 'two hooks on one material', /glsl .*pvOne.*two hooks/], ['glsl', "three.js's own name", /glsl .*declares diffuse, which three/], ['hide', 'a function hidden and called', /hide .*pvPaint\(\.\.\.\) is called/],
    ['hide', 'a table hidden and asked', /hide .*pvTable\.far/], ['prop', 'a function laid twice', /prop .*pvObj\.tick/], ['window', 'one name on window, two files', /window .*window\.pvShared/], ['window', "a verb written on the engine's kit", /window .*writes pvVerb/], ['window', 'a thing written on three.js', /window .*writes pvThing/],
    ['store', 'the save key again', /store .*mz\.encounters\.checkpoint.*PVSAVE/], ['id', "the page's own id made in code", /id .*'hud', which the page already has/], ['id', 'one id made by two functions', /id .*two functions each make.*'pvBox'/], ['css', 'a property of the page and of a piece', /css .*--pvW/], ['rule', 'a style written over by another', /rule .*pvTwice is given left twice/], ['hud', 'a thing placed two ways', /hud .*placed two ways/], ['hud', "a row's id twice", /hud .*two rows/],
    ['asset', 'one file, two keys', /asset .*pvtwin/], ['asset', 'a record that names another file', /asset .*pvother\.glb/], ['sound', 'a voice line twice', /sound .*has two rows/], ['sound', "a bed with a sound's name", /sound .*bed 'u55bac'/], ['label', 'the torch key on a button', /label .*'pv1' is pressed by KeyF/], ['label', 'one key, two buttons', /label .*'pv2' and 'pv3', are pressed by KeyG/],
    ['label', "a hotspot's id twice", /label .*carry the id 'rack'/], ['label', 'two things under one prompt', /label .*both be offered as "Press the planted thing"/], ['label', 'one key, two acts', /label .*'one' and 'two' of one body/], ['mark', 'a saved letter booked twice', /mark .*'Q' is booked in 2/], ['sheet', "a string shaped as a chapter's", /sheet .*e5c5\.pvRow/], ['look', 'a setting read for two things', /look .*'lee' is asked for in 2/], ['look', 'a setting nothing reads', /look .*pvNobody/]];
  let miss = 0; for (const [k, what, re] of want) { const ok = out.split('\n').some(l => re.test(l)); if (!ok) miss++; console.log(`${ok ? 'caught' : 'MISSED'}  ${k.padEnd(6)} ${what}`); }
  console.log(`clashscan --prove: ${want.length - miss} of ${want.length} planted clashes caught`); if (miss && ALL) console.log(out.slice(0, 6000)); process.exit(miss ? 1 : 0);
}

/* ================================================================== the run */
const recJs = (dir, out = []) => { if (fs.existsSync(abs(dir))) for (const e of fs.readdirSync(abs(dir), { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) recJs(p, out); else if (e.name.endsWith('.js')) out.push(p); } return out; };
const engine = ['src/main.js', 'src/vision.js', 'src/fontpick.js'].filter(f => fs.existsSync(abs(f))), shipped = recJs('src/chapters');
/* (a chapter's own file, or its parts folder, in its shipped file's place: by the file's name, or the chapter the version's assembler writes) */
const OUTKEY = fs.existsSync(ASM) ? (fs.readFileSync(ASM, 'utf8').match(/^KEY\s*=\s*'(\w+)'/m) || [])[1] || 'e5c5' : 'e5c5', K = [], WHERE = new Map();
process.on('uncaughtException', (e) => { console.log(e instanceof SyntaxError ? `clashscan: a file does not parse: ${e.message}` : String(e.stack || e).split('\n').slice(0, 4).join('\n')); process.exit(2); });
for (const g of given) { const q = path.resolve(g); if (fs.statSync(q).isDirectory()) { const J = join(q), F = new File(shipped.find(f => path.basename(f) === OUTKEY + '.js') || 'src/chapters/' + OUTKEY + '.js', J.src); WHERE.set(short(F.name), J.at); K.push(F); } else K.push(new File(shipped.find(f => path.basename(f) === path.basename(q)) || (path.relative(ROOT, q).startsWith('..') ? 'src/chapters/' + path.basename(q) : path.relative(ROOT, q)), fs.readFileSync(q, 'utf8'))); }
if (!given.length || FLAG('--with')) { const mine = new Set(K.map(F => path.basename(F.name))); for (const f of shipped) if (!mine.has(path.basename(f))) K.push(new File(f, read(f))); }
const E = engine.map(f => new File(f, read(f))), files = [...E, ...K], own = (f) => K.some(F => F.name === f);
shaderChecks(files, own); for (const F of files) scopeChecks(F); gameChecks(files, own); if (!given.length) lookChecks();
const labels = registryChecks(K); pageChecks(files, read('shell.html'), JSON.parse(read('src/hudlayout.json'))); for (const F of K) labelChecks(F, labels);
let bad = 0, kept = 0; const seen = new Set();
for (const f of findings) { const id = `${f.kind}|${f.file}|${f.name}`; if (f.weak) { console.log(`weak  ${f.kind.padEnd(6)} ${f.file}${f.line ? ':' + f.line : ''}  ${f.what}`); continue; } if (seen.has(id + f.what)) continue; seen.add(id + f.what); const why = ALLOWED.get(id) || ALLOWED.get(`${f.kind}|*|${f.name}`); if (why) { kept++; if (!ALL) continue; } else bad++;
  const at = WHERE.get(f.file); if (at && f.line) f.what = f.what.replace(/\b(line|lines|and) (\d+)\b/g, (m, w, l) => at[l - 1] && +l > 20 ? `${w === 'and' ? 'and ' : ''}${at[l - 1]}` : m);
  console.log(`${why ? 'KEPT ' : 'FOUND'} ${f.kind.padEnd(6)} ${at && f.line ? at[f.line - 1] : f.file + (f.line ? ':' + f.line : '')}  ${f.what}${why ? '\n         (' + why + ')' : ''}`); }
console.log(`clashscan: ${files.length} JS files, shell.html, build.py, the registries and ${KEYLISTS} lists of asset keys read; ${bad + kept} clashes found, ${bad} not yet read and kept`);
process.exit(bad ? 1 : 0);
