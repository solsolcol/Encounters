import fs from 'node:fs'; import zlib from 'node:zlib';
const rd = (f) => JSON.parse(zlib.gunzipSync(fs.readFileSync(f)));
const K = rd('/home/user/Encounters/tools/net/e5c4.json.gz'), B = rd(process.argv[2]);
console.log('base?', JSON.stringify(K.base).slice(0, 300)); console.log('order', JSON.stringify(K.order).slice(0, 600)); console.log('segs', Array.isArray(K.segs) ? K.segs.length : Object.keys(K.segs).length, Object.keys(K.segs).slice(0, 30).join(' | '));
for (const [n, X] of [['today', K], ['new', B]]) for (const k in X.segs) { const g = X.segs[k], s = JSON.stringify(g.stand || g); const m = s.match(/char1 31233 < Armature\|[-\d]+\|[-\d]+\|[-\d]+/g); console.log(n, k, g.name || '', m ? m.join(' ; ') : '-'); }
