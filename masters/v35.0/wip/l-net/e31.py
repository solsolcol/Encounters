import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("shaOf = (k) => { if (!sha.has(k)) sha.set(k, SCRIPT.has(k) ? crypto.createHash('sha1').update(fs.readFileSync(path.join(DIST, SCRIPT.get(k)))).digest('hex') : 'none'); return sha.get(k); };","""textOf = (k) => SCRIPT.has(k) ? fs.readFileSync(path.join(DIST, SCRIPT.get(k)), 'utf8') : '', numberOf = (t) => { const v = /build "\\s*\\+\\s*([\\w$]+)/.exec(t), m = v && new RegExp('(?<![\\\\w$])' + v[1].replace(/\\$/g, '\\\\$') + '\\\\s*=\\\\s*"(\\\\d+)"').exec(t); return m || null; },
    /* (the engine's file holds the build's number and the list of every file's name: neither is what a chapter runs on, and with them every build would be another engine to all twenty-five) */
    bareOf = (t) => { const m = numberOf(t); if (m) t = t.slice(0, m.index) + t.slice(m.index + m[0].length); return t.replace(/[A-Za-z0-9+\\/=]{400,}/g, q => /[\\w-]+\\.[0-9a-f]{10}\\.\\w+/.test(Buffer.from(q, 'base64').toString('utf8')) ? 'NAMES' : q); }, BUILT = (numberOf(textOf('game')) || [])[1] || '?', shaOf = (k) => { if (!sha.has(k)) sha.set(k, SCRIPT.has(k) ? crypto.createHash('sha1').update(k === 'game' ? bareOf(textOf(k)) : textOf(k)).digest('hex') : 'none'); return sha.get(k); };""")
rep("const n = (/build (\\d+)/.exec(html) || [])[1] || '', L = keys","const n = BUILT, L = keys")
rep("stamped as they are in build ${n || '?'}:","stamped as they are in build ${n}:")
rep("console.log(`against ${from}, build ${(/build (\\d+)/.exec(h.toString()) || [])[1] || '?'}: ${N.size} files, ${got} of them fetched`);","console.log(`build ${BUILT} against ${from}, build ${(numberOf(fs.readFileSync(path.join(as, [...N].find(n => /^game\\./.test(n))), 'utf8')) || [])[1] || '?'}: ${N.size} files, ${got} of them fetched`);")
open(p,'w',encoding='utf-8').write(s); print('ok')
