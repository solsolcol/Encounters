import sys
p=sys.argv[1]+'/net.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
rep("const Q = [...order], N = [0, 0]; await Promise.all(","const Q = [...order], N = [0, 0, 0]; await Promise.all(")
rep("const f = path.join(TMP, key + '.first.gz'); await step(key, f); if (!fs.existsSync(f)) { console.log(`${key}: not stepped`); N[1]++; continue; }","const f = path.join(TMP, key + '.first.gz'), no = await step(key, f); if (no || !fs.existsSync(f)) { console.log(`${key}: not stepped (${no || 'it wrote nothing'})`); N[2]++; continue; }")
rep("${N[1]} lines begun twice, in ${keys.length} chapters`); process.exit(N[1] ? 1 : 0); }","${N[1]} lines begun twice, in ${keys.length - N[2]} chapters${N[2] ? `; ${N[2]} NOT STEPPED` : ''}`); process.exit(N[1] || N[2] ? 1 : 0); }")
open(p,'w',encoding='utf-8').write(s); print('ok')
