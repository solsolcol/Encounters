import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('arms.mjs')
s=ed(s,"arm[i].map(p => v.copy(p).sub(e)).map(z => [Math.abs(z.dot(fl)), Math.sqrt(Math.max(0, z.lengthSq() - z.dot(fl) ** 2))])","arm[i].map(p => { const z = v.copy(p).sub(e), y = z.dot(fl); return [Math.abs(y), Math.sqrt(Math.max(0, z.lengthSq() - y * y))]; })")
save('arms.mjs',s); print('thirty')
