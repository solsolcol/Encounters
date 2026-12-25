import sys
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(sys.argv[1]+'/hsame.mjs',[("fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify(meta));","if (!SMALL) fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify(meta));")])
ed(sys.argv[1]+'/changed.py',[("else {f[:-5] for f in os.listdir(d) if f.endswith('.json')}","else {f[:-5] for f in os.listdir(d) if f.endswith('.json') and f!='meta.json'}")])
print('ok')
