import sys
p=sys.argv[1]+'net.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
i=s.index("  /* the scripts and files a chapter was kept with, still the very same? */"); j=s.index("  let bad = 0, segs = 0,")
s=s[:i]+"""  /* the scripts and files a chapter runs on, in this build: one mark of them all. tools/net/stamps.json has the mark each chapter was last found the same with (`write` sets it, and `check --stamp`): the very same ones need no stepping */
  const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'), SCRIPT = new Map([...html.matchAll(/<script defer src="([^"]+)">/g)].map(m => [path.basename(m[1]).split('.')[0], m[1]])), stem = (f) => f.replace(/\\.[0-9a-f]{10}(\\.\\w+)$/, '$1'), HAVE = new Map(fs.readdirSync(path.join(DIST, 'assets')).map(f => [stem(f), f])), sha = new Map(), shaOf = (k) => { if (!sha.has(k)) sha.set(k, SCRIPT.has(k) ? crypto.createHash('sha1').update(fs.readFileSync(path.join(DIST, SCRIPT.get(k)))).digest('hex') : 'none'); return sha.get(k); };
  const mark = (K) => { const L = new Set(); for (const Q of [K, ...(K.parts || [])]) { for (const f of Q.files || []) L.add(shaOf(f.split('.')[0])); for (const f of Q.assets || []) L.add(HAVE.get(stem(f)) || 'gone ' + stem(f)); } return crypto.createHash('sha1').update([...L].sort().join('\\n')).digest('hex').slice(0, 16); }, STAMPS = path.join(KEPT, 'stamps.json'), stamps = () => { try { return JSON.parse(fs.readFileSync(STAMPS, 'utf8')); } catch { return {}; } }, stampOf = stamps(), untouched = (key, K) => (stampOf[key] || {}).mark === mark(K), setStamp = (file, key, K, build) => { let T = {}; try { T = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* the first */ } T[key] = { build, mark: mark(K) }; fs.writeFileSync(file, '{\\n' + KEYS.filter(k => T[k]).map(k => `  "${k}": ${JSON.stringify(T[k])}`).join(',\\n') + '\\n}\\n'); };
"""+s[j:]
rep("if (K && !has('all') && untouched(K)) { still++; continue; }","if (K && !has('all') && untouched(key, K)) { still++; continue; }")
rep("fs.renameSync(to + '.new', to); segs += count(K);","fs.renameSync(to + '.new', to); setStamp(path.join(opt('to', KEPT), 'stamps.json'), key, K, K.build); segs += count(K);")
rep("if (r.no) bad++; console.log((r.L.length ?","if (r.no) bad++; if (K && has('stamp') && !r.no && !r.yes && !opt('only')) setStamp(STAMPS, key, K, b.build); console.log((r.L.length ?")
rep("[--jobs n] [--all] [--words n]     steps the chapters","[--jobs n] [--all] [--stamp] [--words n]     steps the chapters")
rep("A chapter whose scripts and files are the very ones it was kept with is not stepped again (--all steps it).","A chapter whose scripts and files are the very ones it was last found the same with (stamps.json) is not stepped again (--all steps it; --stamp writes that down after a check that found nothing).")
open(p,'w',encoding='utf-8').write(s); print('ok')
