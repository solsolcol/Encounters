# every kind of open mouth the lines make, drawn from today's file: is anything as bright as skin inside the lips?
from wr import *
import itertools
F=Face('her','light_her_D_himD0_5.json'); H=F.H; worst=[]
for j,wd,rd in itertools.product((0.12,0.25,0.4,0.6,0.8),(0,0.35,0.7),(0,0.4,0.8)):
    if wd and rd: continue
    for yaw in (-30,0,30):
        k={'jaw':j,'wide':wd,'round':rd}; o=np.array(F.M['o']+[0.06]); K=8.0; w,h=520,420; a=np.radians(yaw); Rm=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Z=np.full(w*h,-1e9,np.float32); T=np.full(w*h,-1,np.int32); l0=np.zeros(w*h,np.float32); l1=l0.copy(); b=0; off={}
        for p in ('face','body','mouth'): V,N=H.posed(k,p); t=H.P[p]['ix']; Q=((V-o)@Rm.T*1000).astype(np.float32); FD.L_.ras(w,h,len(t),t,((Q[:,0]-8*np.sin(a))*K+w/2).astype(np.float32),(-(Q[:,1]+74)*K+h/2).astype(np.float32),np.ascontiguousarray(Q[:,2]),Z,T,l0,l1,b); off[p]=(b,t); b+=len(t)
        b0,t=off['mouth']; q=np.flatnonzero((T>=b0)&(T<b0+len(t))); tr=t[T[q]-b0]; col=H.P['mouth']['col']; c=(col[tr[:,0]]*l0[q][:,None]+col[tr[:,1]]*l1[q][:,None]+col[tr[:,2]]*(1-l0[q]-l1[q])[:,None]) if len(q) else np.zeros((0,3)); worst.append((float((c.mean(1)>0.45).sum()/K/K) if len(q) else 0,j,wd,rd,yaw,len(q)/K/K))
worst.sort(reverse=True); print('brightest mouths (sq mm lighter than 0.45 in the paint, of the sq mm of mouth seen):',[(round(a,1),b_,c_,d_,e_,round(f_,1)) for a,b_,c_,d_,e_,f_ in worst[:6]])
