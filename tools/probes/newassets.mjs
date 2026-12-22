/* newassets.mjs (v33.0, R69 of the finale) · A NEW ASSET TRIED WITHOUT A BUILD: swap.mjs serves another file for a key the build has; a
   key the build has never heard of is not in its list, so nothing asks for it. Here the engine's own list (the base64 map in its
   script) is given the new keys as it is served, and each new key's file is served beside it.
   NEW="<key>=<file>[;<key>=<file>...]"; unset, nothing is routed.
     import { newAssets } from './newassets.mjs'; ... const p = await ctx.newPage(); await newAssets(p, <the served dist's folder>); */
import fs from 'node:fs'; import path from 'node:path';
export async function newAssets(page, dist, spec = process.env.NEW || '') {
  const pairs = spec.split(';').map(s => s.trim()).filter(Boolean).map(s => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)]; }); if (!pairs.length) return;
  const dir = path.join(dist, 'assets'), rx = /JSON\.parse\(atob\((["'`])([A-Za-z0-9+/=]{200,})\1\)\)/, f = fs.readdirSync(dir).filter(n => n.endsWith('.js')).find(n => rx.test(fs.readFileSync(path.join(dir, n), 'utf8'))); if (!f) throw new Error('NEW: no engine script with the asset list in ' + dir);
  const src = fs.readFileSync(path.join(dir, f), 'utf8'), m = rx.exec(src), map = JSON.parse(Buffer.from(m[2], 'base64').toString('utf8'));
  for (const [k, file] of pairs) { if (!fs.existsSync(file)) throw new Error('NEW: no file ' + file); const ext = file.split('.').pop(); map[k] = `assets/new-${k}.${ext}`; const body = fs.readFileSync(file);
    await page.route(new RegExp('/assets/new-' + k + '\\.' + ext + '(\\?.*)?$'), (r) => r.fulfill({ status: 200, body, contentType: ext === 'glb' ? 'model/gltf-binary' : 'application/octet-stream' })); console.log('NEW', k, '<-', file, body.length + ' bytes'); }
  const out = src.replace(m[0], () => `JSON.parse(atob(${m[1]}${Buffer.from(JSON.stringify(map)).toString('base64')}${m[1]}))`);
  await page.route(new RegExp('/assets/' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\?.*)?$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: out }));
}
