/* THE NAME SCAN (v31.0, R25 of docs/V31.0-E5C3-PLAN.md: "what if you had accidentally broken other things before that you
   never discovered? ... Did you at least try to find if there are other such instances"). Finds every place in the game's
   code where ONE NAME IS GIVEN TWICE AND THE LATER SILENTLY REPLACES THE EARLIER, with no error from the browser or the
   build:
     fn    two function declarations of one name in one scope (the later wins for every caller, even those above it)
     var   a function declaration and a `var` of the same name in one scope (the var's assignment replaces the function)
     key   one key twice in one object literal (the later wins: a kit verb, a sound's row, an asset, a string)
     id    one element id twice in shell.html (getElementById returns the first; the second is never touched)
     kf    one @keyframes name twice in shell.html (the later wins for every animation naming it)
     pic   one piece of a how-to-play picture (a class inside #evDemo) SHOWN BY TWO PICTURES: each picture's rules then
           style the other's piece too, with no error (v32.0: the walk back's picture named two pieces as the timed
           kind's `wait` picture names its own, and stray dots stood in both)
     hide  a paint's stand-in word whose name hides in another's (the first put in place takes a piece of the second)
     py    one key twice in one dict literal in build.py (the later wins: an asset key)
     json  one key twice in one object of a src/*.json registry (JSON.parse keeps the later)
     ch    two chapter files registering one chapter key (the later replaces the whole chapter)
     verb  a chapter asking the engine's kit (kit.X, api.kit.X) or its context (ctx.X) for a name the engine does not
           have: every chapter guards such a call (`kit.x && kit.x()`), so a misspelt or removed verb does NOTHING, silently
   Beside the build's own checks (tools/probes/dupfuncs.mjs: two functions of one name, since v24.22; usebefore.mjs;
   undefscan.mjs), which it does not repeat but for the function check kept here as a second reading.
   Every finding is printed with both places, and whether the two values are the SAME text (harmless) or DIFFERENT (one
   of them is lost). Exit code 1 on any finding not in ALLOWED (a finding read, understood and kept, with its reason).
   Usage: node tools/namescan.mjs [--all]   (--all prints the allowed ones too) */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import * as acorn from 'acorn';
import * as walk from 'acorn-walk';

const ROOT = process.env.NAMESCAN_ROOT || path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ALL = process.argv.includes('--all');
/* findings read and kept: `file|kind|name` -> why (none yet: each is read before it is put here) */
const ALLOWED = new Map([
  /* (read 11 Dec 2026, R25: the probes' handle, window.__enc, names four things twice, each time the SAME object: the later
     copy replaces the earlier with itself. `renderer` is a getter beside a plain key, both answering the one const made at
     boot. Nothing a player reaches; the build's own warnings (esbuild duplicate-object-key) are these four) */
  ['src/main.js|key|handsRoot', 'the probes\' handle: both copies the same object'],
  ['src/main.js|key|vmCam', 'the probes\' handle: both copies the same object'],
  ['src/main.js|key|renderer', 'the probes\' handle: a getter and a plain key, both the one renderer made at boot'],
  ['src/main.js|key|stage', 'the probes\' handle: two identical getters'],
  /* (read 11 Dec 2026, R25: episode 5 chapter 1's WORLD_REUSE is a record of which models it reuses and where, read only for
     its keys (each pushed into the chapter's asset list once); the slippers model is placed in both places it names
     (her landing, his neighbour's door), and the first description is lost from the record, nothing from the game) */
  ['src/chapters/e5/e5c1.js|key|w5slippers', 'a record of reuse: one asset key, placed in both places; only a description lost'],
  /* (read 14 Dec 2026, v32.0: two pairs of how-to-play pictures share one piece ON PURPOSE, each written as one rule naming
     both pictures: the filling bar is the bar picture's and the rapid-tap picture's; the target is the beat picture's and
     the look picture's) */
  ['shell.html|pic|dbar', 'the bar picture and the rapid picture share the bar: one rule names both'],
  ['shell.html|pic|dtgt', 'the beat picture and the look picture share the target: one rule names both'],
  /* (read 21 Dec 2026, v33.0 build 130: the picture of ANSWER IT ON THE GLASS (echoglass, R33's C1) is the picture of ANSWER
     IT (echo) drawn again on its own pieces, each restyled under its own picture's name (#evDemo.echoglass .d5e1 ...): the
     line a small mirror, its dots the frost marks, the fingertip the same; no rule of either reaches the other) */
  ['shell.html|pic|d5el', 'the answer picture and the answer-on-the-glass picture share the line, the glass in the second'],
  ['shell.html|pic|d5e1', 'the answer picture and the answer-on-the-glass picture share the first dot, a mark in the second'],
  ['shell.html|pic|d5e2', 'the answer picture and the answer-on-the-glass picture share the second dot, a mark in the second'],
  ['shell.html|pic|d5e3', 'the answer picture and the answer-on-the-glass picture share the third dot, a mark in the second'],
  ['shell.html|pic|d5ef', 'the answer picture and the answer-on-the-glass picture share the fingertip']
]);

/* (files named on the command line, absolute, are read INSTEAD of the game's: the scan's own proof plants clashes in a
   throwaway copy and must see every one: tools/namescan.mjs --prove) */
const given = process.argv.slice(2).filter(a => !a.startsWith('--'));
/* --prove: THE SCAN'S OWN STRENGTH, by planted faults (v14.16: prove a check by breaking what it guards, on a throwaway
   copy): every kind laid in a copy of the game (hard links, the planted files written apart so the real ones are never
   touched), the scan run on it, and every planted one must be found */
if (process.argv.includes('--prove')) {
  const os = await import('node:os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'namescan-prove-'));
  execFileSync('cp', ['-al', path.join(ROOT, 'src'), path.join(ROOT, 'shell.html'), path.join(ROOT, 'build.py'), tmp]);
  const plant = (rel, fn) => { const f = path.join(tmp, rel), t = fs.readFileSync(f, 'utf8'); fs.rmSync(f); fs.writeFileSync(f, fn(t)); };
  const one = (t, a, b) => { if (t.split(a).length !== 2) throw new Error('prove: anchor not unique: ' + a); return t.replace(a, b); };
  plant('src/chapters/e5/e5c3.js', t => one(t, 'const BED_NAMES = [', 'const PROVE_K = { a: 1, b: 2, a: 3 };\n    function proveFn() { return 1; }\n    function proveFn() { return 2; }\n    var proveVar = 1;\n    function proveVar() {}\n    if (kit && kit.provEdge) kit.provEdge(); if (ctx.provLayer) {} { const PK = ctx.kit; if (PK.provAlias) {} }\n    const BED_NAMES = ['));
  plant('shell.html', t => one(t, '<div id="panic"></div>', '<div id="panic"></div><div id="panic"></div>').replace('</style>', '@keyframes proveKf{from{opacity:0}}@keyframes proveKf{from{opacity:1}}#evDemo.blow .provePic{display:block}#evDemo.tug .provePic{display:block}</style>'));
  plant('build.py', t => t + '\nPROVE = {"x": 1, "x": 2}\n');
  plant('src/hudlayout.json', t => t.replace(/^\{/, '{"proveKey": 1, "proveKey": 2,'));
  fs.writeFileSync(path.join(tmp, 'src/chapters/e5/zzprove.js'), fs.readFileSync(path.join(ROOT, 'src/chapters/e5/e5c3.js'), 'utf8'));
  let out = '';
  try { execFileSync('node', [new URL(import.meta.url).pathname], { env: { ...process.env, NAMESCAN_ROOT: tmp }, encoding: 'utf8' }); }
  catch (e) { out = e.stdout || ''; }
  fs.rmSync(tmp, { recursive: true, force: true });
  const want = [['key', 'PROVE_K', /key\s+src\/chapters\/e5\/e5c3\.js\s+"a"/], ['fn', 'proveFn', /fn\s+src\/chapters\/e5\/e5c3\.js\s+"proveFn"/],
    ['var', 'proveVar', /var\s+src\/chapters\/e5\/e5c3\.js\s+"proveVar"/], ['verb', 'kit.provEdge', /verb\s+src\/chapters\/e5\/e5c3\.js\s+"kit\.provEdge"/],
    ['verb', 'ctx.provLayer', /"ctx\.provLayer"/], ['verb', 'PK.provAlias', /"PK\.provAlias \(the kit\)"/], ['id', 'panic', /id\s+shell\.html\s+"panic"/], ['kf', 'proveKf', /kf\s+shell\.html\s+"proveKf"/], ['pic', 'provePic', /pic\s+shell\.html\s+"provePic"/],
    ['py', 'x', /py\s+build\.py\s+"x"/], ['json', 'proveKey', /json\s+src\/hudlayout\.json\s+"proveKey"/], ['ch', 'e5c3', /ch\s+src\/chapters\/e5\/(e5c3|zzprove)\.js\s+"e5c3"/]];
  let miss = 0;
  for (const [k, what, re] of want) { const ok = re.test(out); if (!ok) miss++; console.log(`${ok ? 'caught' : 'MISSED'}  ${k.padEnd(5)} ${what}`); }
  console.log(`namescan --prove: ${want.length - miss} of ${want.length} planted faults caught`);
  process.exit(miss ? 1 : 0);
}
const jsFiles = given.filter(f => f.endsWith('.js'));
const htmlFile = given.find(f => f.endsWith('.html')) || (given.length ? null : 'shell.html');
const pyFiles = given.length ? given.filter(f => f.endsWith('.py')) : ['build.py'];
if (!given.length) {
  for (const f of ['src/main.js', 'src/vision.js', 'src/strings.js', 'src/voicelines.js', 'src/fontpick.js']) if (fs.existsSync(path.join(ROOT, f))) jsFiles.push(f);
  const rec = (dir) => { for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) rec(p); else if (/\.m?js$/.test(e.name)) jsFiles.push(p); } };
  for (const e of fs.readdirSync(path.join(ROOT, 'src'), { withFileTypes: true })) { if (e.isDirectory()) rec('src/' + e.name); else if (e.name.endsWith('.mjs')) jsFiles.push('src/' + e.name); }      /* (1 Jan 2027: the modules of light, props, faces and people too; until then only the chapters' own files were read) */
}

const findings = [];
const add = (file, kind, name, a, b, same, note) => findings.push({ file, kind, name, a, b, same, note });

for (const file of jsFiles) {
  const src = fs.readFileSync(path.resolve(ROOT, file), 'utf8');
  let ast;
  const opts = { ecmaVersion: 'latest', locations: true, allowHashBang: true, allowReturnOutsideFunction: true };
  try { ast = acorn.parse(src, { ...opts, sourceType: 'module' }); }
  catch (e1) { try { ast = acorn.parse(src, { ...opts, sourceType: 'script' }); } catch (e2) { add(file, 'parse', '-', e2.loc ? e2.loc.line : 0, 0, false, e2.message); continue; } }
  const text = (n) => src.slice(n.start, n.end);
  /* a statement list's own declarations: function names and var names declared directly in it */
  const lists = [];
  walk.full(ast, (n) => {
    if (n.type === 'Program' || n.type === 'BlockStatement' || n.type === 'StaticBlock') lists.push(n.body);
    else if (n.type === 'SwitchCase') lists.push(n.consequent);
  });
  for (const body of lists) {
    const fns = new Map(), vars = new Map();
    for (const st of body) {
      if (st.type === 'FunctionDeclaration' && st.id) {
        const nm = st.id.name;
        if (fns.has(nm)) { const p = fns.get(nm); add(file, 'fn', nm, p.loc.start.line, st.loc.start.line, text(p) === text(st)); }
        else fns.set(nm, st);
      } else if (st.type === 'VariableDeclaration' && st.kind === 'var') {
        for (const d of st.declarations) if (d.id && d.id.type === 'Identifier') vars.set(d.id.name, d);
      }
    }
    for (const [nm, f] of fns) if (vars.has(nm)) add(file, 'var', nm, f.loc.start.line, vars.get(nm).loc.start.line, false);
  }
  /* one key twice in one object literal (a getter beside its setter is not a pair) */
  walk.full(ast, (n) => {
    if (n.type !== 'ObjectExpression') return;
    /* (a getter and its setter are one property; any other second use of a name replaces the first: a getter after a plain
       key, or a plain key after a getter, included. The first version kept getters apart and missed "renderer", which the
       build's own warning had: two methods that must agree) */
    const seen = new Map();
    for (const pr of n.properties) {
      if (pr.type !== 'Property' || pr.computed) continue;
      const k = pr.key.type === 'Identifier' ? pr.key.name : pr.key.type === 'Literal' ? String(pr.key.value) : null;
      if (k == null) continue;
      const kinds = seen.get(k);
      if (kinds) {
        const pairOk = kinds.length === 1 && ((kinds[0].kind === 'get' && pr.kind === 'set') || (kinds[0].kind === 'set' && pr.kind === 'get'));
        if (!pairOk) { const p = kinds[0]; add(file, 'key', k, p.loc.start.line, pr.loc.start.line, text(p.value) === text(pr.value) && p.kind === pr.kind); }
        kinds.push(pr);
      } else seen.set(k, [pr]);
    }
  });
}

/* shell.html: an id twice; a @keyframes name twice */
if (htmlFile) {
  const file = htmlFile, src = fs.readFileSync(path.resolve(ROOT, file), 'utf8');
  const lineOf = (i) => src.slice(0, i).split('\n').length;
  const ids = new Map();
  for (const m of src.matchAll(/<[a-zA-Z][^>]*?\sid="([^"]+)"/g)) {
    const at = lineOf(m.index);
    if (ids.has(m[1])) add(file, 'id', m[1], ids.get(m[1]), at, false); else ids.set(m[1], at);
  }
  /* (a @keyframes inside an @media block replaces the outer one only where that media holds: the phone's own, a short
     page's, reduced motion's. That is CSS's way to vary an animation and is meant: two of one name in the SAME block are
     the fault. The first version flagged all six such variants, each read and found deliberate) */
  const kfs = new Map(), stack = [];
  let depth = 0;
  const tok = /@media([^{]*)\{|@keyframes\s+([A-Za-z0-9_-]+)\s*\{|\{|\}/g;
  const kfDepth = [];
  for (const m of src.matchAll(tok)) {
    if (m[1] !== undefined) { stack.push({ cond: m[1].trim(), depth }); depth++; continue; }
    if (m[2] !== undefined) {
      const ctxKey = stack.map(x => x.cond).join(' & ') + '|' + m[2], at = lineOf(m.index);
      if (kfs.has(ctxKey)) add(file, 'kf', m[2] + (stack.length ? ' (in @media ' + stack.map(x => x.cond).join(' & ') + ')' : ''), kfs.get(ctxKey), at, false);
      else kfs.set(ctxKey, at);
      depth++; continue;
    }
    if (m[0] === '{') { depth++; continue; }
    depth--; if (stack.length && stack[stack.length - 1].depth === depth) stack.pop();
  }
}

/* shell.html: a piece of a how-to-play picture shown by two pictures (`#evDemo.<picture> .<piece>{display:block}`) */
if (htmlFile) {
  const file = htmlFile, src = fs.readFileSync(path.resolve(ROOT, file), 'utf8');
  const lineOf = (i) => src.slice(0, i).split('\n').length;
  const shown = new Map();
  for (const m of src.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!m[1].includes('#evDemo.') || !/display\s*:\s*(block|flex|inline-block)/.test(m[2])) continue;
    for (const one of m[1].split(',')) { const q = /#evDemo\.([A-Za-z0-9_-]+)\s+\.([A-Za-z0-9_-]+)/.exec(one); if (!q) continue;
      if (!shown.has(q[2])) shown.set(q[2], new Map()); if (!shown.get(q[2]).has(q[1])) shown.get(q[2]).set(q[1], lineOf(m.index)); }
  }
  for (const [cls, pics] of shown) if (pics.size > 1) { const L = [...pics.entries()]; add(file, 'pic', cls, L[0][1], L[1][1], false, 'shown by the pictures ' + L.map(x => x[0]).join(' and ')); }
}

/* build.py: one key twice in one dict literal (python's own parser) */
{
  const py = `
import ast, json, sys
src = open(sys.argv[1], encoding='utf-8').read()
out = []
for n in ast.walk(ast.parse(src)):
    if isinstance(n, ast.Dict):
        seen = {}
        for k, v in zip(n.keys, n.values):
            if isinstance(k, ast.Constant):
                if k.value in seen:
                    p = seen[k.value]
                    out.append([str(k.value), p[0], k.lineno, ast.get_source_segment(src, p[1]) == ast.get_source_segment(src, v)])
                else:
                    seen[k.value] = (k.lineno, v)
print(json.dumps(out))
`;
  for (const file of pyFiles) {
    const res = JSON.parse(execFileSync('python3', ['-I', '-c', py, path.resolve(ROOT, file)], { encoding: 'utf8' }));
    for (const [k, a, b, same] of res) add(file, 'py', k, a, b, same);
  }
}

/* src/*.json: one key twice in one object (python's parser hands every pair to a hook) */
if (!given.length) {
  const py2 = `
import json, sys
out = []
def hook(pairs):
    seen = set()
    for k, v in pairs:
        if k in seen: out.append(k)
        seen.add(k)
    return dict(pairs)
json.load(open(sys.argv[1], encoding='utf-8'), object_pairs_hook=hook)
print(json.dumps(out))
`;
  for (const f of fs.readdirSync(path.join(ROOT, 'src')).filter(f => f.endsWith('.json'))) {
    const res = JSON.parse(execFileSync('python3', ['-I', '-c', py2, path.join(ROOT, 'src', f)], { encoding: 'utf8' }));
    for (const k of res) add('src/' + f, 'json', k, 0, 0, false);
  }
}
/* the chapters' own keys, and what they ask of the engine */
if (!given.length) {
  const msrc = fs.readFileSync(path.join(ROOT, 'src/main.js'), 'utf8');
  const mast = acorn.parse(msrc, { ecmaVersion: 'latest', sourceType: 'module' });
  const keysOf = (name) => { let out = null;
    walk.full(mast, (n) => { if (n.type === 'VariableDeclarator' && n.id.name === name && n.init && n.init.type === 'ObjectExpression')
      out = new Set(n.init.properties.filter(p => p.type === 'Property' && !p.computed).map(p => p.key.name || String(p.key.value))); });
    return out; };
  const KIT = keysOf('KIT'), CTX = keysOf('CHCTX');
  if (!KIT || !CTX) add('src/main.js', 'verb', !KIT ? 'KIT' : 'CHCTX', 0, 0, false, 'the engine\'s object was not found: the verb check could not run');
  const chKey = new Map();
  for (const file of jsFiles.filter(f => f.startsWith('src/chapters/'))) {
    const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const m = src.match(/__CHAPTERS__ \|\| \{\}\)\.([A-Za-z0-9_]+)\s*=|__CHAPTERS__\.([A-Za-z0-9_]+)\s*=|__CHAPTERS__\[['"]([A-Za-z0-9_]+)['"]\]\s*=/);
    const key = m ? (m[1] || m[2] || m[3]) : null;
    if (!key) add(file, 'ch', '(none)', 0, 0, false, 'no chapter key found');
    else if (chKey.has(key)) add(file, 'ch', key, 0, 0, false, 'also ' + chKey.get(key)); else chKey.set(key, file);
    if (!KIT || !CTX) continue;
    const ast = acorn.parse(src, { ecmaVersion: 'latest', locations: true, sourceType: 'script', allowReturnOutsideFunction: true });
    /* WHICH `kit` and WHICH `ctx`: a chapter also names its own drawing canvas `ctx` and once a 3D group `kit`. Each name is
       resolved to its nearest declaration (a parameter, or a var/let/const in the enclosing function or block): a `kit`
       counts as the engine's only where it was taken from one (`ctx.kit`, `api.kit`, or a parameter of that name); a
       `ctx` counts as the engine's unless it was made from a canvas (`getContext`) or what is read of it is a canvas's
       own drawing word (a helper given a canvas as `ctx`) */
    const binds = [];
    const fnLike = (n) => n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression';
    walk.fullAncestor(ast, (n, _st, anc) => {
      if (fnLike(n)) for (const prm of n.params) {
        const id = prm.type === 'AssignmentPattern' ? prm.left : prm;
        if (id.type === 'Identifier' && (id.name === 'kit' || id.name === 'ctx')) binds.push({ name: id.name, s: n.start, e: n.end, how: 'param' });
      }
      /* (and any other name taken straight from one: `const K = api.kit`, the films' short name for it) */
      if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.id.name !== 'kit' && n.id.name !== 'ctx' && n.init
          && n.init.type === 'MemberExpression' && !n.init.computed && n.init.property.name === 'kit') {
        let sc = null; for (let k = anc.length - 2; k >= 0; k--) { const a = anc[k]; if (fnLike(a) || a.type === 'Program') { sc = a; break; } }
        binds.push({ name: n.id.name, s: sc ? sc.start : 0, e: sc ? sc.end : src.length, how: 'alias', alias: true });
      }
      if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && (n.id.name === 'kit' || n.id.name === 'ctx')) {
        let sc = null; for (let k = anc.length - 2; k >= 0; k--) { const a = anc[k]; if (fnLike(a) || a.type === 'Program') { sc = a; break; } }
        binds.push({ name: n.id.name, s: sc ? sc.start : 0, e: sc ? sc.end : src.length, how: n.init ? src.slice(n.init.start, n.init.end) : '' });
      }
    });
    const aliases = new Set(binds.filter(b => b.alias).map(b => b.name));
    const bindOf = (name, at) => { let best = null;
      for (const b of binds) if (b.name === name && b.s <= at && at <= b.e && (!best || b.e - b.s < best.e - best.s)) best = b; return best; };
    const CANVAS = new Set(('fillStyle strokeStyle lineWidth lineCap lineJoin font textAlign textBaseline globalAlpha globalCompositeOperation '
      + 'shadowColor shadowBlur shadowOffsetX shadowOffsetY filter imageSmoothingEnabled imageSmoothingQuality miterLimit lineDashOffset '
      + 'direction letterSpacing fontKerning wordSpacing fillRect strokeRect clearRect fillText strokeText measureText beginPath closePath '
      + 'moveTo lineTo arc arcTo bezierCurveTo quadraticCurveTo rect roundRect ellipse fill stroke clip save restore translate rotate scale '
      + 'transform setTransform resetTransform getTransform createLinearGradient createRadialGradient createConicGradient createPattern '
      + 'drawImage getImageData putImageData createImageData setLineDash getLineDash isPointInPath isPointInStroke canvas').split(' '));
    const seenV = new Set();
    walk.full(ast, (n) => {
      if (n.type !== 'MemberExpression' || n.computed || n.property.type !== 'Identifier') return;
      const o = n.object, prop = n.property.name;
      let miss = null;
      if (o.type === 'Identifier' && o.name === 'kit') {
        const b = bindOf('kit', n.start);
        const engine = !b || b.how === 'param' || /\.kit\b/.test(b.how) || /^null$|^undefined$|^$/.test(b.how);
        if (engine && !KIT.has(prop)) miss = 'kit.' + prop;
      } else if (o.type === 'MemberExpression' && !o.computed && o.property.name === 'kit' && !KIT.has(prop)) miss = 'kit.' + prop;
      else if (o.type === 'Identifier' && aliases.has(o.name)) {
        const b = bindOf(o.name, n.start);
        if (b && b.alias && !KIT.has(prop)) miss = o.name + '.' + prop + ' (the kit)';
      }
      else if (o.type === 'Identifier' && o.name === 'ctx') {
        const b = bindOf('ctx', n.start);
        const canvas = (b && /getContext/.test(b.how)) || CANVAS.has(prop);
        if (!canvas && !CTX.has(prop)) miss = 'ctx.' + prop;
      }
      if (miss && !seenV.has(miss)) { seenV.add(miss); add(file, 'verb', miss, n.loc.start.line, 0, false, 'not a name the engine gives'); }
    });
  }
}

/* hide  (1 Jan 2027) a stand-in word of a paint (`WORD9`, put in place by .replace) WHOSE NAME HIDES IN ANOTHER'S: `RADIANCE9` was replaced first and took the end of `IRRADIANCE9` with it, "IR" stood in front of the sum, and every mirror-bright thing of the faster
         paint did not exist at all: no error but the browser's own, in a mode only the proof turns on. Every two stand-ins of one file, held against each other */
for (const file of jsFiles) {
  const t = fs.readFileSync(path.join(ROOT, file), 'utf8'), words = [...new Set([...t.matchAll(/\.replace\(\s*'([A-Z][A-Z0-9_]*9)'/g)].map(m => m[1]))];
  for (const a of words) for (const b of words) if (a !== b && b.includes(a)) { const at = t.slice(0, t.indexOf(`'${b}'`)).split('\n').length; findings.push({ file, kind: 'hide', name: a, a: at, b: at, same: false, note: `hides in ${b}` }); }
}

let bad = 0;
for (const f of findings) {
  const id = `${f.file}|${f.kind}|${f.name}`, why = ALLOWED.get(id);
  if (why && !ALL) continue;
  if (!why) bad++;
  console.log(`${why ? 'KEPT ' : 'FOUND'} ${f.kind.padEnd(5)} ${f.file}  "${f.name}"  lines ${f.a} and ${f.b}  ${f.same ? 'same text' : 'DIFFERENT'}${f.note ? '  ' + f.note : ''}${why ? '  (' + why + ')' : ''}`);
}
console.log(`namescan: ${jsFiles.length} JS files, shell.html and build.py read; ${findings.length} found, ${bad} not yet read and kept`);
process.exit(bad ? 1 : 0);
