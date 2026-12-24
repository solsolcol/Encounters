/* tools/filmcheck/chapter.mjs · THE MEASURES AND ONE CHAPTER'S TABLE, PUT TOGETHER (v35.0, 24 Dec 2026, docs/V35.0-STANDARD.md 2.3, move M10). page.js holds what is measured and is nobody's; films/<key>.js says which films a chapter has and what stands in them.
     pageFn('e5c4')   the one function a page evaluates inside the chapter's closure: (NAME, OPT) => JSON      (Python: pagefn.py)
     lists('e5c4')    the folder of that chapter's own lists: allow.json (meant), baseline.json (known, to be mended), pass.json, last.json. The finale's stand where they always stood, in tools/filmcheck itself
     filmFn('e5c4')   (NAME) => [film, times, clock]: one film alone, built as its table builds it, nothing measured (tools/face/lates/times.mjs)
     tables()         every chapter that has a table */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), MARK = '/*@@TABLE*/0';
export const tableFile = (CH) => path.join(HERE, 'films', CH + '.js');
export const tables = () => fs.readdirSync(path.join(HERE, 'films')).filter(f => /^(ch|e\d+c)\d+\.js$/.test(f)).map(f => f.slice(0, -3)).sort();
export const lists = (CH) => { const d = path.join(HERE, CH); return CH === 'e5c5' && !fs.existsSync(d) ? HERE : d; };
export function tableOf(CH) { const f = tableFile(CH); if (!fs.existsSync(f)) throw new Error(`${CH} has no table of its films for the motion check: write tools/filmcheck/films/${CH}.js (films/README.md says how; there are ${tables().join(', ')})`);
  const s = fs.readFileSync(f, 'utf8'), i = s.indexOf('\n(K) => {'); if (i < 0) throw new Error(`tools/filmcheck/films/${CH}.js does not hold "(K) => {" at the beginning of a line`); return s.slice(i + 1).trim(); }
export function pageFn(CH, plant = '') { const s = fs.readFileSync(path.join(HERE, 'page.js'), 'utf8'), fn = s.slice(s.indexOf('(NAME')); if (fn.split(MARK).length !== 2) throw new Error('page.js holds the mark of the table ' + (fn.split(MARK).length - 1) + ' times, not once'); let t = tableOf(CH);
  if (plant) { const p = fs.readFileSync(path.join(HERE, 'plant.js'), 'utf8'), w = p.slice(p.indexOf('\n(kind, C, K) =>') + 1).trim(); t = `(K) => (${w})(${JSON.stringify(plant)}, (${t})(K), K)`; }      // (plant.mjs: a fault put in on purpose)
  return fn.replace(MARK, () => t); }
export function filmFn(CH) { const f = pageFn(CH), i = f.indexOf('  if (OPT.what) return'); if (i < 0) throw new Error('page.js: where its films are built has moved'); return f.slice(0, i).replace('(NAME, OPT) =>', '(NAME, OPT = {}) =>') + '  return FILMS[NAME](); }'; }
