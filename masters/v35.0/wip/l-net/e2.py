import sys
D=sys.argv[1]
p=D+'net.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
# what of a thing is otherwise: its place, its turn, its shape, its paint
rep("const D = [], put = (seg, kind, sign, who, from, to, size, words) => D.push({ seg, kind, sign, who, from, to, size: r1(size || 0), say: words });","const D = [], put = (seg, kind, sign, who, from, to, size, words, of = '') => D.push({ seg, kind, sign, who, from, to, size: r1(size || 0), say: words, of });")
rep("note = (sign, name, what, size, sig) => {","note = (sign, name, what, size, sig, of = '') => {")
rep("else tell.set(k, { sign, name, what, size, n: 1 }); };","else tell.set(k, { sign, name, what, size, n: 1, of }); };")
rep("note('changed', x[0], w.join(', '), d, x.join('|') + '>' + y.join('|')); }","note('changed', x[0], w.join(', '), d, x.join('|') + '>' + y.join('|'), [d > 1.8 && 'place', x[4] !== y[4] && 'turn', x[5] !== y[5] && 'shape', x[6] !== y[6] && 'paint'].filter(Boolean).join(' ')); }")
rep("put(seg, 'thing', t.sign, t.name, 0, 0, t.size, `${t.name}${t.n > 1 ? ' (' + t.n + ' of them)' : ''} ${t.what}`); };","put(seg, 'thing', t.sign, t.name, 0, 0, t.size, `${t.name}${t.n > 1 ? ' (' + t.n + ' of them)' : ''} ${t.what}`, t.of); };")
# a mover's size: centimetres or degrees, the larger
rep("add('changed', x, lo, hi + 1, W[0], W[0] > 1.8 ||","add('changed', x, lo, hi + 1, Math.max(W[0], tw), W[0] > 1.8 ||")
# held loosely: up to half as much again and two centimetres
rep("const O = a.loose || []; return O.length ? D.filter(d => !O.some(([g, k, w, z, n]) => k === d.kind && w === bare(String(d.who)) && z === d.sign && (g === '*' || g === d.seg) && d.size <= n * 1.5 + 0.5)) : D; }","const O = a.loose || []; return O.length ? D.filter(d => !O.some(([g, k, w, z, n, of]) => k === d.kind && w === bare(String(d.who)) && z === d.sign && (g === '*' || g === d.seg) && d.size <= n * 1.5 + 2 && d.of.split(' ').every(q => !q || (of || '').split(' ').includes(q)))) : D; }")
rep("const m = M.get(k); m.set(d.seg, Math.max(m.get(d.seg) || 0, d.size)); } const L = [];","const m = M.get(k), q = m.get(d.seg) || [0, '']; m.set(d.seg, [Math.max(q[0], d.size), [...new Set((q[1] + ' ' + d.of).split(' ').filter(Boolean))].join(' ')]); } const L = [], all = (V, i) => i ? [...new Set(V.flatMap(q => q[1].split(' ')))].filter(Boolean).join(' ') : Math.max(...V.map(q => q[0]));")
rep("if (m.size >= 3) L.push(['*', kind, who, sign, Math.max(...m.values())]); else for (const [seg, n] of m) L.push([seg, kind, who, sign, n]); } return L; }","if (m.size >= 3) L.push(['*', kind, who, sign, all([...m.values()], 0), all([...m.values()], 1)]); else for (const [seg, [n, of]] of m) L.push([seg, kind, who, sign, n, of]); } return L; }")
# jsdom on a shelf of its own
i=s.index("  /* jsdom is not the project's own"); j=s.index("  const RULES = ")
s=s[:i]+"""  /* jsdom is not the project's own, and laid beside other packages npm would sweep those away: it has a shelf of its own (~/.cache/enc-net, once), and the page's stand-in is read from there */
  const SHELF = process.env.NET_SHELF || path.join(os.homedir(), '.cache', 'enc-net'), PAGE = path.join(SHELF, 'page.mjs'); if (!process.env.NET_PAGE) { fs.mkdirSync(SHELF, { recursive: true }); if (!fs.existsSync(path.join(SHELF, 'node_modules', 'jsdom'))) { console.log('jsdom is fetched, once, to ' + SHELF); const r = spawnSync('npm', ['i', '--no-save', '--no-audit', '--no-fund', '--ignore-scripts', '--prefix', SHELF, 'jsdom@31.3.0'], { encoding: 'utf8' }); if (r.status) { console.error('jsdom could not be fetched: ' + (r.stderr || '').slice(-300)); process.exit(2); } } fs.copyFileSync(path.join(ROOT, 'masters/v34.0/faces/cast/run/page.mjs'), PAGE + '.' + process.pid); fs.renameSync(PAGE + '.' + process.pid, PAGE); }
"""+s[j:]
rep("env: { ...process.env, ENC_DIST: DIST, ENC_ROOT: ROOT }","env: { ...process.env, ENC_DIST: DIST, ENC_ROOT: ROOT, NET_PAGE: process.env.NET_PAGE || PAGE }")
open(p,'w',encoding='utf-8').write(s); print('ok')
