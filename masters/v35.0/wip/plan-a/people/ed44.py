import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
f=load('feet.mjs')
f=ed(f,"  const longOf = () => { const s = h.distanceTo(k) + k.distanceTo(a); return Math.min(s * 0.9995, Math.max(s * UP, h.distanceTo(a))); };","  let UPX = UP; const longOf = () => { const s = h.distanceTo(k) + k.distanceTo(a); return Math.min(s * 0.9995, Math.max(s * UPX, h.distanceTo(a))); };      // (as straight as ten degrees of knee for whoever asks for it, `knee`)")
f=ed(f,"    const EPS = Math.max(1e-3, px);\n","    const EPS = Math.max(1e-3, px); UPX = X.o.knee ? 0.9945 : UP;\n")
save('feet.mjs',f); print('forty-four')
