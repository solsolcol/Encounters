# strain.py <who>: how far each of the face's shapes squeezes or stretches the skin, triangle by triangle (the two principal stretches of the skin's own plane), region by region; and how far it moves it
import sys, json, numpy as np; sys.path.insert(0,'/home/user/Encounters/tools/face'); import facedraw as FD
who=sys.argv[1]; W='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof/'
H=FD.Head(W+who); q=H.P['face']; P=q['pos'].astype(float)*H.SC; M=q['m'].astype(float)*H.SC; ix=q['ix']; LM=np.load(W+who+'_lm.npy'); c=P[ix].mean(1)
def stretch(V):
    a,b,cc=(V0[ix[:,i]] for i in range(3)) if False else (P[ix[:,0]],P[ix[:,1]],P[ix[:,2]]); e1,e2=b-a,cc-a; n=np.cross(e1,e2); A=np.linalg.norm(n,axis=1); n=n/np.maximum(A,1e-15)[:,None]
    hx=np.array([1.,0,0])-n*n[:,[0]]; hx/=np.maximum(np.linalg.norm(hx,axis=1,keepdims=True),1e-9); hy=np.cross(n,hx); D0=np.stack([np.stack([(e1*hx).sum(1),(e2*hx).sum(1)],1),np.stack([(e1*hy).sum(1),(e2*hy).sum(1)],1)],1)
    f1,f2=V[ix[:,1]]-V[ix[:,0]],V[ix[:,2]]-V[ix[:,0]]; D1=np.stack([f1,f2],2); det=D0[:,0,0]*D0[:,1,1]-D0[:,0,1]*D0[:,1,0]; ok=np.abs(det)>1e-12; I=np.zeros_like(D0); I[ok]=np.linalg.inv(D0[ok]); F=D1@I; C=np.swapaxes(F,1,2)@F; w,v=np.linalg.eigh(C); return np.sqrt(np.maximum(w,1e-9)),v,A/2,ok
R={ 'forehead middle':(9,0,0.022,0.014,0.013),'forehead side L':(105,0.0,0.014,0.012,0.010),'forehead side R':(334,0.0,0.014,0.012,0.010),'between the brows':(9,0,0.0,0.009,0.011),'nose bridge':(6,0,0,0.010,0.007),'beside the eye L':(33,-0.011,0,0.008,0.009),'beside the eye R':(263,0.011,0,0.008,0.009),
    'under the eye L':(145,0,-0.008,0.012,0.005),'cheek L':(205,0,0,0.010,0.010),'nose-mouth fold L':(203,-0.004,-0.004,0.007,0.012),'nose-mouth fold R':(423,0.004,-0.004,0.007,0.012),'lips':(13,0,0,0.020,0.008),'chin':(199,0,0.004,0.012,0.007) }
out={}
for s in ('worry','browUp','smile','wide','press','round','jaw','lidUp'):
    i=H.names.index(s); V=P+M[:,i]; w,v,A,ok=stretch(V); mv=np.linalg.norm(M[:,i],axis=1)*1000; line=[]
    for r,(l,dx,dy,rx,ry) in R.items():
        p=LM[l]; m=ok&(np.abs(c[:,0]-p[0]-dx)<rx)&(np.abs(c[:,1]-p[1]-dy)<ry)&(np.abs(c[:,2]-np.nan_to_num(p[2],nan=c[:,2].max()-0.02))<0.03)
        if not m.any(): line.append('%s -'%r); continue
        a=A[m]; smin=np.exp((np.log(w[m,0])*a).sum()/a.sum()); smax=np.exp((np.log(w[m,1])*a).sum()/a.sum()); ang=np.degrees(np.arctan2(v[m,1,0],v[m,0,0])); am=0.5*np.degrees(np.arctan2((np.sin(2*np.radians(ang))*a).sum(),(np.cos(2*np.radians(ang))*a).sum())); vi=np.unique(ix[m]); 
        out[(s,r)]=(smin,smax,am,mv[vi].mean()); line.append('%s %+.1f%%/%+.1f%% @%d mv %.1f'%(r,(smin-1)*100,(smax-1)*100,am,mv[vi].mean()))
    print('==',s,'moves at most',round(float(mv.max()),1),'mm'); print('   '+'\n   '.join(line))
