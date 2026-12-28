// compile.mjs <live chapter .js> <tree chapter .js> <root,...> <out.json> [suffix]: THE CODE ONE FILM NEEDS, AND NOTHING ELSE. Everything that film reaches in the tree's chapter that the live chapter has not, or has otherwise, statement by statement in the tree's order; what other films of the live chapter use under the same name keeps its name there and the new one gets a suffix
import fs from 'node:fs'; import { read } from './deps.mjs'; import * as acorn from '/home/user/Encounters/node_modules/acorn/dist/acorn.mjs'; import * as walk from '/home/user/Encounters/node_modules/acorn-walk/dist/walk.mjs';
const [, , LF, NF0, ROOTS, OUT, SUF = 'F'] = process.argv; let NF = NF0;
// CUT=<a table>:<its rows that belong to other films>,...: those rows are left out of the table before anything is read
if (process.env.CUT) { let src = fs.readFileSync(NF, 'utf8'); for (const w of process.env.CUT.split(';')) { const [name, keys] = w.split(':'), K = new Set(keys.split(',')), R = read(NF), t = R.top.get(name); if (!t) throw new Error('CUT: no ' + name); const props = t.node.init.properties.filter(p => K.has(p.key.name)); if (props.length !== K.size) throw new Error('CUT: ' + name); for (const p of props.sort((a, b) => b.start - a.start)) { let i = p.start, j = p.end; const before = src.slice(0, i), m = /(?:\/\*(?:(?!\*\/)[\s\S])*\*\/\s*)+$/.exec(before.slice(-3000)); if (m) i -= m[0].length; const after = /^\s*,/.exec(src.slice(j)); if (after) j += after[0].length; else { const c = /,\s*$/.exec(src.slice(0, i)); if (c) i -= c[0].length; } src = src.slice(0, i) + src.slice(j); } } NF = OUT + '.cut.js'; fs.writeFileSync(NF, src); }
const L = read(LF), N = read(NF), roots = ROOTS.split(','), SKIP = new Set((process.env.SKIP || '').split(',').filter(Boolean));
const norm = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '').replace(/\s+/g, ' ').trim();
const diff = new Map(); for (const [n, t] of N.top) { if (SKIP.has(n)) continue; const o = L.top.get(n); if (!o) diff.set(n, 'NEW'); else if (norm(o.text) !== norm(t.text)) diff.set(n, 'OTHER'); }
// what is reached
const reach = () => { const eff = new Map(diff); let ch = true; while (ch) { ch = false; for (const [n, t] of N.top) if (!eff.has(n) && !SKIP.has(n) && t.uses.some(u => eff.has(u))) { eff.set(n, 'by'); ch = true; } } const seen = new Set(roots), q = roots.slice(); while (q.length) { const t = N.top.get(q.shift()); if (!t) continue; for (const u of t.uses) if (!seen.has(u)) { seen.add(u); q.push(u); } } return new Set([...seen].filter(n => eff.has(n))); };
const LOOSE = N.stm.filter(s => !L.stm.some(o => norm(o.text) === norm(s.text)) && !(process.env.NOTLOOSE || '').split('|').filter(Boolean).some(w => s.text.includes(w)));
const need = reach(); { let more = true; while (more) { more = false; for (const s of LOOSE) if (s.uses.some(u => need.has(u))) for (const u of s.uses) if (!roots.includes(u) && !need.has(u) && (diff.has(u))) { roots.push(u); for (const x of reach()) if (!need.has(x)) { need.add(x); more = true; } } } }
// whole statements: a const line of several names comes whole or, where it can, one by one
const stOf = new Map(); for (const [n, t] of N.top) stOf.set(n, t.kind === 'fn' ? t.node : t.st);
// who uses a name in the live chapter
const usersL = new Map(); for (const [n, t] of L.top) for (const u of t.uses) { if (!usersL.has(u)) usersL.set(u, new Set()); usersL.get(u).add(n); } L.stm.forEach((t, i) => t.uses.forEach(u => { if (!usersL.has(u)) usersL.set(u, new Set()); usersL.get(u).add('#' + i); }));
// replaced in place: everybody who uses it there is itself replaced (or nobody does)
let R = new Set([...need].filter(n => L.top.has(n))), go = true; while (go) { go = false; for (const n of [...R]) { if (roots.includes(n)) continue; const U = [...(usersL.get(n) || [])]; if (U.some(u => !R.has(u))) { R.delete(n); go = true; } } }
const ren = new Map([...need].filter(n => L.top.has(n) && !R.has(n)).map(n => [n, n + SUF])); for (const v of ren.values()) if (N.top.has(v) || L.top.has(v)) throw new Error('the name is taken: ' + v);
// the old ones that nobody needs any more once R is gone (only ever used by what was replaced)
const gone = new Set(R); 
const alive = (() => { const seen = new Set(), q = []; const push = (u) => { if (!gone.has(u) && !seen.has(u) && L.top.has(u)) { seen.add(u); q.push(u); } }; return { seen, q, push }; })();
const deadBefore = new Set([...L.top.keys()].filter(n => !usersL.has(n)));
let dead = new Set(), more = true; while (more) { more = false; for (const n of L.top.keys()) { if (gone.has(n) || dead.has(n) || deadBefore.has(n)) continue; const U = [...(usersL.get(n) || [])]; if (U.length && U.every(u => gone.has(u) || dead.has(u))) { if (![...need].some(m => N.top.get(m).uses.includes(n) && !need.has(n))) { dead.add(n); more = true; } } } }
// a copied piece with its names changed, inner names of the same word watched for
function text(n) {
  const t = typeof n === 'string' ? N.top.get(n) : n, src = N.src.slice(t.a, t.b), base = t.a, ed = [];
  (function v(q, p, key) { if (!q || typeof q.type !== 'string') return;
    if (q.type === 'Identifier') { if (!ren.has(q.name)) return; if (p) { if (p.type === 'MemberExpression' && key === 'property' && !p.computed) return; if (p.type === 'Property' && key === 'key' && !p.computed && !p.shorthand) return; if (p.type === 'Property' && p.shorthand) { if (key === 'value') ed.push([q.start, q.end, q.name + ': ' + ren.get(q.name)]); return; } if (/^(LabeledStatement|BreakStatement|ContinueStatement)$/.test(p.type)) return;
        if ((p.type === 'VariableDeclarator' && key === 'id' && q !== t.node.id) || (/Function/.test(p.type) && (key === 'params' || (key === 'id' && p !== t.node)))) throw new Error('an inner name like an outer one: ' + q.name + ' in ' + n); } ed.push([q.start, q.end, ren.get(q.name)]); return; }
    for (const k in q) { if (k === 'type' || k === 'start' || k === 'end') continue; const c = q[k]; if (Array.isArray(c)) c.forEach(x => x && typeof x.type === 'string' && v(x, q, k)); else if (c && typeof c.type === 'string') v(c, q, k); } })(t.node, null, null);
  ed.sort((a, b) => b[0] - a[0]); let s = src; for (const [a, b, w] of ed) s = s.slice(0, a - base) + w + s.slice(b - base); return s;
}
// comments that stand before a statement
const lead = (st) => { let i = st.start; const before = N.src.slice(0, i), m = /(?:[ \t]*(?:\/\*(?:(?!\*\/)[\s\S])*\*\/|\/\/[^\n]*)\s*\n)*[ \t]*$/.exec(before.slice(-6000)); return m ? m[0].replace(/[ \t]*$/, '') : ''; };
const tail = (st) => { const m = /^;?[ \t]*(\/\/[^\n]*)?/.exec(N.src.slice(st.end)); return m && m[1] ? '      ' + m[1] : ''; };
const done = new Set(), out = []; for (const n of [...need].sort((a, b) => N.top.get(a).a - N.top.get(b).a)) { const st = stOf.get(n); if (done.has(st)) continue; done.add(st); const t = N.top.get(n);
  if (t.kind === 'fn') out.push({ names: [n], text: lead(st) + '    ' + text(n) + tail(st), at: st.start }); else { const mine = st.declarations.map(d => [...N.top.values()].find(x => x.node === d)).filter(x => x && need.has(x.name)); out.push({ names: mine.map(x => x.name), text: lead(st) + '    ' + t.kind + ' ' + mine.map(x => text(x.name)).join(', ') + ';' + tail(st), at: st.start }); } }
const lost = []; for (const s of LOOSE) { const hit = s.uses.filter(u => need.has(u)); if (!hit.length) { lost.push(norm(s.text).slice(0, 120)); continue; } out.push({ names: [], loose: hit, text: lead(s.node) + '    ' + text(s) + tail(s.node), at: s.a }); } out.sort((a, b) => a.at - b.at); if (lost.length) console.log('loose lines of mine that touch nothing of this film (left): ' + lost.join(' | '));
fs.writeFileSync(OUT, JSON.stringify({ out, ren: [...ren], replaced: [...R], dead: [...dead] }, null, 1));
console.log('needed', need.size, '· new names', [...need].filter(n => !L.top.has(n)).length, '· in the old one\'s place', R.size, '· beside the old one, renamed', ren.size, ':', [...ren.keys()].join(' ')); console.log('in place:', [...R].join(' ')); console.log('old ones nobody needs any more:', [...dead].join(' ')); console.log('letters', out.reduce((s, o) => s + o.text.length, 0));
