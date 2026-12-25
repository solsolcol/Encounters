# lock.py <in dir> <out dir> <keys>: the blend: the model's whole face, its own lips' gap kept by the solve, and the rule for the closures: where the script says p b m the gap is brought to nothing 73 ms before the sound's mark (the actors' own time), only if the model had not
import sys; sys.path.insert(0,'port'); from solve2 import *
def bump(t,c,flat=0.030,ease=0.075): u=np.clip((np.abs(t-c)-flat)/ease,0,1); return 1-u*u*(3-2*u)
def locked(Z,P,lag=0.073,shut=-0.2):
    g=(Z['lip']-Z['lip0'])*10; t=np.arange(len(g))/60; n=0
    for p,tt,c in P:
        if not bil(p): continue
        m=(t>tt-0.19)&(t<tt+0.03); 
        if not m.any(): continue
        i=np.where(m)[0][np.argmin(g[m])]
        if g[i]>0.3: n+=1; c0=t[i] if g[i]<2.2 else tt-lag; h=g[np.argmin(np.abs(t-c0))]-shut; b=bump(t,c0); g=np.minimum(g,g*(1-b)+shut*b)
    return g/10+Z['lip0'],n
if __name__=='__main__':
    PH=json.load(open('out/phones.json')); a,o=sys.argv[1:3]; os.makedirs(o,exist_ok=True)
    for k in sys.argv[3:]:
        Z=dict(np.load(f'{a}/{k}.npz')); idn='Claire' if k.startswith('ch') else 'James'; g,n=locked(Z,PH[k]['p']) if k in PH else (Z['lip'],0); Z['lip']=g; W,A=lipLocked(Z,idn); np.savez_compressed(f'{o}/{k}.npz',w=W.astype(np.float32),names=np.array(A.names),lip=g,lip0=Z['lip0'],fps=60); print(k,'closures the rule had to finish:',n)
