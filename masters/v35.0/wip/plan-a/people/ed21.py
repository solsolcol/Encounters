import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"if (Math.abs(r.x) > 3.1 && Math.abs(r.z) > 3.1 && r.order === 'XYZ') { r.set(0, Math.PI - r.y, 0); X.did = true; }","X.flip = Math.abs(r.x) > 3.13 && Math.abs(r.z) > 3.13 && r.order === 'XYZ'; if (X.flip) { r.set(0, Math.PI - r.y, 0); X.did = true; }")
s=ed(s,"if (o === X.group && !lazy) o.rotation.y = v[5] + (o.rotation.y - v[5]) * k; else","if (o === X.group && !lazy) { const y0 = X.flip ? Math.PI - v[5] : v[5]; o.rotation.y = y0 + (o.rotation.y - y0) * k; } else")
save('index.mjs',s); print('twentyone')
