# fair.py: every method on the shapes its numbers were made for, on one face: closures, opening, speed, shake, the lips' path between sounds
import sys,json,os; sys.path.insert(0,'port'); import numpy as np, draw as d; from ictgap import gap,up,lo; from scipy.signal import welch
from lib import wav,loud,isv,rpw
PH=json.load(open('out/align.json')); PO=json.load(open('out/phones.json')); V=d.V*10; reg=np.where((np.abs(V[:,0])<30)&(np.abs(V[:,1]+34.9)<15)&(V[:,2]>95)&(np.arange(len(V))<9409))[0]
def move(W,N,on):
    if on: D,K=d.ON(on); M=np.array([[w[N.index(k)] if k in N else 0 for k in K] for w in W])
    else: D=d.E*10; M=np.stack([d.toIct(w,N) for w in W])
    u=V[up,1]+M@D[:,up,1]; l=V[lo,1]+M@D[:,lo,1]; X=V[reg]+np.einsum('tk,kvd->tvd',M,D[:,reg]); return u.min(1)-l.max(1),X,(V[up,1].min()-V[lo,1].max())
print(len(reg),'lip points')
for name,dd,on in (('ours now','l55',None),('the rules alone','rule',None),('LAM','lam',None),('NVIDIA, its 52 as given','fin','x'),('SHIP: NVIDIA + lips kept + the script\'s p b m','ship','x')):
    a=[0,0];op=[];sp=[];hf=[];md=[];R=[];lr=[];pz=[]
    for k in ('ch55k3','ch55m3','ch55c3','zv55m1','ck55o1','zv55l1'):
        f=f'out/{dd}/{k}.npz'
        if not os.path.exists(f): print('no',f); continue
        Z=np.load(f); N=[str(q) for q in Z['names']]; g,X,g0=move(Z['w'],N,('Claire' if k.startswith('ch') else 'James') if on else None); g=g-g0; t=np.arange(len(g))/60; r=[float(g[(t>q[1]-0.15)&(t<q[1]+0.03)].min()) for q in PH[k]['p'] if q[0] in 'pbm']; a[0]+=sum(x<1 for x in r); a[1]+=len(r); op.append(np.percentile(g,95)); sp.append(np.percentile(np.abs(np.diff(g))*60,95)); v=np.diff(g); fr,p=welch(v-v.mean(),60,nperseg=min(128,len(v))); hf.append(p[fr>12].sum()/p.sum()); md.append(p[(fr>5)&(fr<=12)].sum()/p.sum()); R+=[q[1] for q in rpw(X,t,[tuple(q) for q in PO[k]['p']])]; e=loud(wav(k),t); lr.append(np.corrcoef(g,e)[0,1]); pz.append(np.median(g[e<0.05*e.max()]) if (e<0.05*e.max()).sum()>12 else np.nan)
    print(f'{name:46s} shut {a[0]}/{a[1]}  opens {np.mean(op):.1f} mm  speed {np.mean(sp):.0f} mm/s  over 12 a second {np.mean(hf)*100:.1f} %  5 to 12 a second {np.mean(md)*100:.0f} %  path {np.median(R):.3f} ({len(R)})  loudness r {np.mean(lr):.2f}  in silence {np.nanmean(pz):.1f} mm open')
