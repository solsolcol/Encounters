/* tools/shadowscan.mjs (v32.0, 15 Dec 2026): A TABLE'S NAME DECLARED AGAIN IN A SCOPE INSIDE IT. Ending A's walk state was
   named WK inside a chapter's build(); the chapter's own WK (the tree's two model keys) stood outside it, and every use of
   WK inside build() met the new one before its line: "Cannot access 'WK' before initialization", the road unbuilt, builds 63
   to 66 (found by a boot check, not by namescan: two declarations in two scopes are legal JavaScript). This reads every
   chapter with a parser and lists each name in CAPITALS (a table, a constant, by this code's own habit) declared in a scope
   while a declaration of the same name stands in a scope round it. Exits 1 on any not in ALLOWED (each with its reason).
     node tools/shadowscan.mjs [files...]      (default: every chapter under src/chapters) */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as acorn from 'acorn';
const ALLOWED = new Set([
  'e5c4.js:L1',      // a leg's length inside the arm solver (its own block): never meant the road's lane
  'e5c4.js:THREE',   // a loader's own parameter, handed THREE by its caller
  'e5c4.js:P3',      // the copied film machinery's spline point, beside the films' place helper P3 (each in its own scope)
  'e5c5.js:THREE',   // a loader's own parameter, handed THREE by its caller (the people machinery copied from chapter 1, as e5c4's)
]);
const files = process.argv.slice(2).length ? process.argv.slice(2) : (function walk(d) { return readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.js') ? [p] : []; }); })('src/chapters');
const CAPS = /^[A-Z][A-Z0-9_]+$/;
let found = 0;
for (const f of files) {
  let ast; try { ast = acorn.parse(readFileSync(f, 'utf8'), { ecmaVersion: 'latest', sourceType: 'script', locations: true }); } catch (e) { console.log(f + ': not parsed (' + e.message + ')'); found++; continue; }
  const scopes = [];
  const declare = (name, node) => { if (!CAPS.test(name)) return; for (let i = scopes.length - 2; i >= 0; i--) if (scopes[i].has(name)) { const key = f.split('/').pop() + ':' + name;
      if (!ALLOWED.has(key)) { console.log(`${f}:${node.loc.start.line}: ${name} declared here shadows the ${name} of a scope round it (line ${scopes[i].get(name)})`); found++; } break; }
    scopes[scopes.length - 1].set(name, node.loc.start.line); };
  const names = (p, out = []) => { if (!p) return out; if (p.type === 'Identifier') out.push(p); else if (p.type === 'ObjectPattern') p.properties.forEach(q => names(q.value || q.argument, out)); else if (p.type === 'ArrayPattern') p.elements.forEach(e => names(e, out)); else if (p.type === 'RestElement') names(p.argument, out); else if (p.type === 'AssignmentPattern') names(p.left, out); return out; };
  /* a scope's own declarations first (so a use before its line is still its own), then its inner scopes */
  const visit = (node) => {
    if (!node || typeof node.type !== 'string') return;
    const isFn = /Function/.test(node.type), isBlock = node.type === 'BlockStatement' || node.type === 'Program';
    if (isFn || isBlock) {
      scopes.push(new Map());
      if (isFn) { if (node.params) node.params.forEach(p => names(p).forEach(id => declare(id.name, id))); }
      const body = isFn ? (node.body.type === 'BlockStatement' ? node.body.body : []) : node.body;
      for (const st of body) { if (st.type === 'VariableDeclaration') st.declarations.forEach(d => names(d.id).forEach(id => declare(id.name, id))); if (st.type === 'FunctionDeclaration' && st.id) declare(st.id.name, st.id); }
      const walkInner = (n) => { for (const k in n) { if (k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && visit(x)); else if (v && typeof v.type === 'string') visit(v); } };
      if (isFn) { if (node.body.type === 'BlockStatement') node.body.body.forEach(visit); else visit(node.body); } else node.body.forEach(visit);
      scopes.pop(); return;
    }
    for (const k in node) { if (k === 'loc') continue; const v = node[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && visit(x)); else if (v && typeof v.type === 'string') visit(v); }
  };
  visit(ast);
}
console.log(`shadowscan: ${files.length} chapter files read; ${found} table name(s) declared again inside their own scope`);
process.exit(found ? 1 : 0);
