/* cutdepth.mjs: every cut of the sixteen tables against the file's own grammar: does it stand between two statements of the closure or of build(), or inside one? */
import fs from 'node:fs'; import * as acorn from '/home/user/Encounters/node_modules/acorn/dist/acorn.mjs';
const T = process.argv[2]; let odd = 0, n = 0;
for (const k of fs.readdirSync(T + '/masters/up')) { const C = JSON.parse(fs.readFileSync(`${T}/masters/up/${k}/chapter.json`, 'utf8')), src = fs.readFileSync(T + '/' + C.out, 'utf8'), ast = acorn.parse(src, { ecmaVersion: 2022, sourceType: 'script' });
  const clo = ast.body.find(s => s.type === 'ExpressionStatement' && s.expression.type === 'CallExpression'), body = clo.expression.callee.body, build = body.body.find(s => s.type === 'FunctionDeclaration' && s.id.name === 'build');
  for (const f of C.order.slice(1)) { n++; const w = Array.isArray(C.cuts[f]) ? C.cuts[f].join('\n') : C.cuts[f]; let at = src.indexOf('\n' + w) + 1; const inside = (list) => list.find(s => s.start < at && s.end > at); let s = inside(body.body), where = 'closure'; if (s === build) { where = 'build'; s = inside(build.body.body); } if (s) { odd++; console.log(k, f, 'stands INSIDE', s.type, (s.id && s.id.name) || src.slice(s.start, s.start + 50).replace(/\s+/g, ' '), '(' + where + ')'); } } }
console.log(n, 'cuts,', odd, 'inside a statement');
