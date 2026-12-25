// CITY's look: node look.mjs <dir> : ONE page, borrowed from the pool (or opened), every job in <dir>/in done in order, the page given back. CHFILE = the cut it opens with; a job's own `lay` lays another. What a job is: { lay, js, shots: [{ film, t, out, lens, lead }] }
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { openChapter, lay, textOf } from '/root/city/enc/tools/gpu/open.mjs';
const src = fs.readFileSync('/root/city/lab.mjs', 'utf8'), body = src.slice(src.indexOf('const D = process.argv[2]')).replace("if (!f) { await new Promise(r => setTimeout(r, 150)); continue; }", 'if (!f) break;');
fs.writeFileSync('/root/city/look.run.mjs', src.slice(0, src.indexOf('const D = process.argv[2]')) + body);
await import('/root/city/look.run.mjs');
