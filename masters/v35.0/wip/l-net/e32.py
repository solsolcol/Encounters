import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("const shot = async (name, t, film) => {","""const take = async (name) => { if (process.env.EVAL) { log(name, '\\n' + await p.evaluate(js => String((0, eval)(js)), fs.readFileSync(process.env.EVAL, 'utf8'))); n++; return; } const s = await p.evaluate(() => window.__shot()); fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(s.pic, 'base64')); fs.writeFileSync(path.join(OUT, name + '.bones'), Buffer.from(s.bones, 'base64')); meta[name] = { bones: s.n, cam: s.cam, bars: s.bars, calls: s.calls, tris: s.tris, black: s.black }; n++; };
const shot = async (name, t, film) => {""")
i=s.index(" if (process.env.EVAL) { log(name, '\\n' + await p.evaluate(js => String((0, eval)(js)), fs.readFileSync(process.env.EVAL, 'utf8'))); return; }\n"); j=s.index("n++; };\nconst spread",i)
s=s[:i]+" await take(name); };"+s[j+len("n++; };"):]
rep("const nm = w.replace(/[^\\w.-]+/g, '_') + '-' + t.toFixed(2).padStart(6, '0'), s = await p.evaluate(() => window.__shot()); fs.writeFileSync(path.join(OUT, nm + '.png'), Buffer.from(s.pic, 'base64')); fs.writeFileSync(path.join(OUT, nm + '.bones'), Buffer.from(s.bones, 'base64')); meta[nm] = { bones: s.n, cam: s.cam, bars: s.bars, calls: s.calls, tris: s.tris, black: s.black }; n++; }","await take(w.replace(/[^\\w.-]+/g, '_') + '-' + t.toFixed(2).padStart(6, '0')); }")
open(p,'w',encoding='utf-8').write(s); print('ok')
