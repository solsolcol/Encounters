import fs from 'node:fs'; import path from 'node:path';
const m = fs.readFileSync('src/main.js', 'utf8'); let V = new Set();
for (const n of ['JAMES_TAKES', 'TEEN_TAKES', 'ADULT_TAKES', 'CAST_TAKES']) { const i = m.indexOf('const ' + n + ' = new Set('); let j = i, ok = null; for (;;) { j = m.indexOf(');', j + 1); try { ok = Function('return ' + m.slice(i + ('const ' + n + ' = ').length, j + 1))(); break; } catch { if (j < 0 || j - i > 90000) break; } } console.log(n, ok ? ok.size : 'not read'); if (ok) for (const q of ok) V.add(q); }
const files = [...fs.readdirSync('src/chapters').filter(f => f.endsWith('.js')).map(f => 'src/chapters/' + f), ...['e2', 'e3', 'e4', 'e5'].flatMap(d => fs.readdirSync('src/chapters/' + d).map(f => `src/chapters/${d}/${f}`))];
for (const f of files) { const s = fs.readFileSync(f, 'utf8'), k = path.basename(f, '.js'), line = (i) => s.slice(0, i).split('\n').length, L = [];
  for (const q of s.matchAll(/\b(?:sayLine|queueLine|say|sayNow)\(\s*'([A-Za-z0-9_]+)'/g)) if (!V.has(q[1]) && /\d/.test(q[1])) L.push('said, no voice: ' + q[1] + ' ' + line(q.index));
  for (const q of s.matchAll(/\b(\w+)\(\s*'([A-Za-z0-9_]+)'/g)) if (V.has(q[2]) && !/^(sfx|sayLine|queueLine|say|line|sayNow|beat|cap|lineAt|vo|sfxFade|has|includes|add|delete|get|push|indexOf|heard|endOf|secs|lenOf|secsOf|voice|speak|hear|warm|L|S|T|A|P|cut|at)$/.test(q[1])) L.push(q[1] + '(' + q[2] + ') ' + line(q.index));
  if (L.length) console.log(k, L.length, L.slice(0, 18).join(' · ')); }
