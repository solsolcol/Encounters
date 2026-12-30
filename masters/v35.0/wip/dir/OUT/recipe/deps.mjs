// deps.mjs <live chapter> <new chapter> <root,...>: which names of the new chapter does a film need that the live chapter has not, or has otherwise
import fs from 'node:fs'; import * as acorn from '/home/user/Encounters/node_modules/acorn/dist/acorn.mjs'; import * as walk from '/home/user/Encounters/node_modules/acorn-walk/dist/walk.mjs';
export function read(file) {
  const src = fs.readFileSync(file, 'utf8'), ast = acorn.parse(src, { ecmaVersion: 2022, sourceType: 'script', allowReturnOutsideFunction: true });
  // the biggest function body: build(ctx)
  let best = null; walk.full(ast, n => { if (/Function/.test(n.type) && n.body && n.body.type === 'BlockStatement') { const k = n.body.body.length; if (!best || k > best.k) best = { k, n }; } });
  const top = new Map(), stm = [];
  const names = (id, out) => { if (!id) return out; if (id.type === 'Identifier') out.push(id.name); else if (id.type === 'ObjectPattern') id.properties.forEach(p => names(p.value || p.argument, out)); else if (id.type === 'ArrayPattern') id.elements.forEach(e => names(e, out)); else if (id.type === 'AssignmentPattern') names(id.left, out); else if (id.type === 'RestElement') names(id.argument, out); return out; };
  for (const s of best.n.body.body) {
    if (s.type === 'FunctionDeclaration') top.set(s.id.name, { name: s.id.name, kind: 'fn', node: s, a: s.start, b: s.end, text: src.slice(s.start, s.end) });
    else if (s.type === 'VariableDeclaration') for (const d of s.declarations) for (const n of names(d.id, [])) top.set(n, { name: n, kind: s.kind, node: d, st: s, a: d.start, b: d.end, text: s.kind + ' ' + src.slice(d.start, d.end) });
    else stm.push({ a: s.start, b: s.end, node: s, text: src.slice(s.start, s.end) });
  }
  // free names of each
  const free = (node) => { const out = new Set(); const sc = [new Set()];
    (function v(n, p) { if (!n || typeof n.type !== 'string') return;
      if (n.type === 'Identifier') { out.add(n.name); return; }
      for (const k in n) { if (k === 'type' || k === 'start' || k === 'end') continue; const c = n[k];
        if (n.type === 'MemberExpression' && k === 'property' && !n.computed) continue; if (n.type === 'Property' && k === 'key' && !n.computed) continue; if (n.type === 'MethodDefinition' && k === 'key') continue; if (n.type === 'LabeledStatement' && k === 'label') continue; if (/^(Break|Continue)Statement$/.test(n.type)) continue;
        if (Array.isArray(c)) c.forEach(x => x && typeof x.type === 'string' && v(x, n)); else if (c && typeof c.type === 'string') v(c, n); } })(node, null); return out; };
  for (const t of top.values()) { const f = free(t.node); f.delete(t.name); t.uses = [...f].filter(n => top.has(n) && n !== t.name); }
  for (const t of stm) t.uses = [...free(t.node)].filter(n => top.has(n));
  return { src, top, stm, body: best.n };
}
if (process.argv[1].endsWith('deps.mjs')) {
  const L = read(process.argv[2]), N = read(process.argv[3]), roots = process.argv[4].split(',');
  const norm = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '').replace(/\s+/g, ' ').trim();
  const diff = new Map(); for (const [n, t] of N.top) { const o = L.top.get(n); if (!o) diff.set(n, 'NEW'); else if (norm(o.text) !== norm(t.text)) diff.set(n, 'OTHER'); }
  const eff = new Map(diff); let ch = true; while (ch) { ch = false; for (const [n, t] of N.top) if (!eff.has(n) && t.uses.some(u => eff.has(u))) { eff.set(n, 'by ' + t.uses.find(u => eff.has(u))); ch = true; } }
  const seen = new Set(), from = new Map(), q = roots.slice(); roots.forEach(r => { if (!N.top.has(r)) console.log('NO ROOT', r); seen.add(r); });
  while (q.length) { const n = q.shift(), t = N.top.get(n); if (!t) continue; for (const u of t.uses) if (!seen.has(u)) { seen.add(u); from.set(u, n); q.push(u); } }
  let by = 0; const rows = [...seen].filter(n => eff.has(n)).map(n => [n, eff.get(n), N.top.get(n).text.length, from.get(n) || 'root']); rows.sort((a, b) => a[1].localeCompare(b[1]) || b[2] - a[2]);
  console.log('names of the new chapter', N.top.size, '· reached', seen.size, '· of them not as live', rows.length, '· letters', rows.reduce((s, r) => s + r[2], 0));
  for (const r of rows) console.log(r.join(' | '));
}
