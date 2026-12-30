import fs from 'node:fs'; import zlib from 'node:zlib';
const src = fs.readFileSync('/home/user/Encounters/tools/net/net.mjs', 'utf8'), rd = (f) => JSON.parse(zlib.gunzipSync(fs.readFileSync(f)));
const evs = src.split('\n').find(l => l.startsWith('function events(')); const events = new Function(evs + '; return events;')();
const A = rd('/home/user/Encounters/tools/net/e5c3.json.gz'), B = rd(process.argv[2]), bare = (n) => n.replace(/ [#~]\d+$/, '');
for (const lab of ['opening', 'ending B', 'film door', 'film lift']) { const L = (K) => K.segs[lab].paint.filter(r => bare(K.ids[r[1]]) === 'the clouds, near (R16) 194 < the third floor').map(r => [r[0], K.ids[r[2]]]); const a = L(A), b = L(B), g = events(a, b, e => e[1], e => e[0], 10); console.log(lab, a.length, b.length, 'gone', g.gone.length, 'fresh', g.fresh.length, g.fresh.slice(0, 2).map(e => [e[0], e[1].slice(-16)])); }
