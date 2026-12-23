/* chroute.mjs (v33.0, R157) · A CHAPTER SERVED OVER A BUILT SNAPSHOT, WITH A DOOR INTO ITS CLOSURE WHERE ASKED. The snapshot's own chapter script, or CHFILE's (a chapter assembled
   and not built), is served in its place; `door: true` adds window.__labEval (code evaluated inside the chapter's own scope) and F1.curFilm (the film playing), as tools/lab/labhook.py
   does, so a probe can stand the lens anywhere. With neither CHFILE nor door nothing is routed.
     import { routeChapter } from './chroute.mjs'; ... const p = await ctx.newPage(); await routeChapter(p, <the served dist's folder>, 'e5c5', { door: true }); */
import fs from 'node:fs'; import path from 'node:path';
export async function routeChapter(page, dist, ch, { door = false, file = process.env.CHFILE || '' } = {}) {
  if (!file && !door) return null;
  const rx = new RegExp('^' + ch + '\\.[0-9a-f]+\\.js$'), dir = path.join(dist, 'assets'), own = fs.readdirSync(dir).find(n => rx.test(n));
  if (!own) throw new Error('no ' + ch + ' script in ' + dir);
  let s = fs.readFileSync(file || path.join(dir, own), 'utf8');
  if (door && !s.includes('window.__labEval')) {
    const a = "FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }", b = 'X.frame = (t) => { const r = f0.call(X, t);';
    if (s.split(a).length !== 2 || s.split(b).length !== 2) throw new Error('the door has no place in this chapter');
    s = s.replace(a, () => a + '\n    window.__labEval = (src) => eval(src);\n').replace(b, () => 'F1.curFilm = X; ' + b);
  }
  await page.route(new RegExp('/assets/' + ch + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: s }));
  return { from: file || own, bytes: s.length };
}
