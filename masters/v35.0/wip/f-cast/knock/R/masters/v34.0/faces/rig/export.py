# export.py <who> · THE FINISHED HEAD, as a file any loader can take: out/<who>.npz (the refined skin, its paint places and directions, every movement as whole 1/64 mm steps for the points it touches, the inner mouth's own, the pairs' corrections) and one line a movement in out/<who>.txt
import sys,time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from expr import *; import os; os.makedirs(F+'/out',exist_ok=True)
who=sys.argv[1]; t0=time.time(); r=Full(who); f=r.f; Q=64000.0; n=len(f.V); o=dict(pos=f.V.astype(np.float32),ix=f.T.astype(np.uint32),nor=f.N.astype(np.float32),uv=f.uv.astype(np.float32),uv1=f.uv1.astype(np.float32),old=f.M.astype(np.float32),names=np.array(r.names2)); L=[]; tot=0; totm=0
for k in r.names2:
    if k.startswith(('eyeLook','eyeBlink')): continue
    d=r.X[r.new[k]]; m=np.linalg.norm(d,axis=1); i=np.where(m>4e-5)[0]; q=np.round(d[i]*Q).astype(np.int16); o['i_'+k]=i.astype(np.uint32); o['d_'+k]=q
    dm=r.Xm[r.new[k]] if r.new[k]<len(r.Xm) else np.zeros((1,3)); mi=np.where(np.linalg.norm(dm,axis=1)>4e-5)[0]; o['mi_'+k]=mi.astype(np.uint16); o['md_'+k]=np.round(dm[mi]*Q).astype(np.int16); b=len(i)*8; bm=len(mi)*8; tot+=b; totm+=bm
    L.append('%-18s most %5.1f mm | skin points %5d (%4.1f %%) | inner mouth %4d | %6.1f kB'%(k,m.max()*1000,len(i),100*len(i)/n,len(mi),(b+bm)/1024))
for (a,b),c in r.cm.items(): i=np.where(c<-3e-5)[0]; o['ci_%s+%s'%(a,b)]=i.astype(np.uint16); o['cd_%s+%s'%(a,b)]=np.round(c[i]*Q).astype(np.int16); totm+=len(i)*4
np.savez_compressed(F+'/out/%s.npz'%who,**o); sz=os.path.getsize(F+'/out/%s.npz'%who)
h=['%s: skin %d points, %d triangles (shipped %d); %d movements; %d corrections of the inner mouth; movements %.2f MB as whole numbers (skin) + %.2f MB (inner mouth and its corrections); this file %.2f MB; made in %.0f s'%(who,n,len(f.T),len(f.h.P['face']['ix']),len(L),len(r.cm),tot/1048576,totm/1048576,sz/1048576,time.time()-t0)]
open(F+'/out/%s.txt'%who,'w').write('\n'.join(h+L)+'\n'); print(h[0])
