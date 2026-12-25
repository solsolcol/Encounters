/* tools/chapters.mjs · WHERE A CHAPTER IS KEPT, for any tool in JavaScript (tools/assemble.py's configs() for the Python ones; v35.0): read from the chapter.json files, so no tool holds a folder's name of its own.
     home('e5c4')   { key, out: 'src/chapters/e5/e5c4.js', dir: 'masters/v32.0', parts: 'masters/v32.0/parts' (null where it is not cut into parts yet) }
     tag('e5c4')    '54': what its own things are numbered by (w54bush, u54chant); 'ch3' is 13
     key('e5c4')    says no, by name, to what is no chapter */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); let all = null;
export function homes() { if (all) return all; all = {}; const M = path.join(ROOT, 'masters'), put = (d) => { const f = path.join(ROOT, d, 'chapter.json'); if (!fs.existsSync(f)) return; const J = JSON.parse(fs.readFileSync(f, 'utf8')), p = path.join(d, J.parts || 'parts'); all[J.key] = { key: J.key, out: J.out, dir: d, parts: fs.existsSync(path.join(ROOT, p)) ? p : null }; };
  for (const v of fs.readdirSync(M)) put('masters/' + v); if (fs.existsSync(path.join(M, 'up'))) for (const k of fs.readdirSync(path.join(M, 'up'))) put('masters/up/' + k); return all; }
export function home(k) { const h = homes()[k]; if (!h) throw new Error(`no chapter.json tells of ${k} (there are ${Object.keys(homes()).sort().join(', ')})`); return h; }
export const isKey = (k) => /^(ch|e\d+c)\d+$/.test(String(k)), tag = (k) => { const m = /^(?:ch|e(\d+)c)(\d+)$/.exec(k); if (!m) throw new Error(k + ' is no chapter'); return (m[1] || '1') + m[2]; };
