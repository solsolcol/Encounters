// stm1.mjs <chapter.js> <name,...>: the text of each name's own statement
import { read } from './deps.mjs'; const N = read(process.argv[2]); for (const n of process.argv[3].split(',')) { const t = N.top.get(n), st = t.kind === 'fn' ? t.node : t.st; console.log('=== ' + n + '\n' + N.src.slice(st.start, st.end)); }
