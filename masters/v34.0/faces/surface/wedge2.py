# the white wedge seen between her lips in a phone picture of 23 Dec 17:21 (D_himD0_5): is it in the file of that hour, and is it in today's? (mouth area lighter than the teeth's own shade, by pose, at the picture's turn)
from wr import *
import itertools
F=Face('her','light_her_D_himD0_5.json'); o=np.array(F.M['o']+[0.06]); K=8.0; w,h=520,420
def view(H,k,yaw):
    a=np.radians(yaw); Rm=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Z=np.full(w*h,-1e9,np.float32); T=np.full(w*h,-1,np.int32); l0=np.zeros(w*h,np.float32); l1=l0.copy(); b=0; off={}
    for p in ('face','body','mouth'): V,N=H.posed(k,p); t=H.P[p]['ix']; Q=((V-o)@Rm.T*1000).astype(np.float32); FD.L_.ras(w,h,len(t),t,((Q[:,0]-8*np.sin(a))*K+w/2).astype(np.float32),(-(Q[:,1]+74)*K+h/2).astype(np.float32),np.ascontiguousarray(Q[:,2]),Z,T,l0,l1,b); off[p]=(b,t); b+=len(t)
    im=np.full((w*h,3),0.35,np.float32); b0,t=off['mouth']; q=np.flatnonzero((T>=b0)&(T<b0+len(t))); tr=t[T[q]-b0]; col=H.P['mouth']['col'][:,:3]; c=col[tr[:,0]]*l0[q][:,None]+col[tr[:,1]]*l1[q][:,None]+col[tr[:,2]]*(1-l0[q]-l1[q])[:,None]; im[q]=c; return im.reshape(h,w,3),len(q)/K/K,float((c.mean(1)>0.40).sum()/K/K) if len(q) else 0.0
rows=[]
for nm in ('herold','her'):
    H=FD.Head(W+nm); q=H.P['mouth']; print(nm,'mouth points',len(q['pos']),'triangles',len(q['ix'])); best=[]
    for j,wd,rd,sm in itertools.product((0.06,0.12,0.2,0.3,0.45),(0,0.35,0.7),(0,0.4),(0,0.5)):
        if wd and rd: continue
        k={'jaw':j,'wide':wd,'round':rd,'smile':sm}; im,area,lite=view(H,k,28.6); best.append((lite/max(area,1),lite,area,j,wd,rd,sm))
    best.sort(reverse=True); print('  lightest share of the opening:',[(round(a,2),round(b_,1),round(c_,1),j,wd,rd,sm) for a,b_,c_,j,wd,rd,sm in best[:4]]); rows.append(tuple(view(H,{'jaw':j,'wide':wd,'round':rd,'smile':sm},28.6)[0] for j,wd,rd,sm in ((0.12,0.35,0,0),(0.2,0.35,0,0),(0.3,0,0.4,0),(0.45,0.35,0,0))))
save(W+'wedge2.png',*rows,gap=4)
