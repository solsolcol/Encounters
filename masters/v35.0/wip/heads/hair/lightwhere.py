import sys,json,subprocess,os,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head
who,glb=sys.argv[1:3]; D='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/dump5/'+os.path.basename(glb)[:-4]+'/'; os.makedirs(D,exist_ok=True)
subprocess.run(['node','facedump.mjs',glb,D],cwd='/home/user/deps',stdout=subprocess.DEVNULL); subprocess.run(['node','/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/tools/face/faceraw.mjs',glb,D],stdout=subprocess.DEVNULL)
h=Head(who,D); q=h.P['face']; V=q['pos']/h.SC; T=q['ix'].astype(int); nor=q['nor']; g0=h.g('face_g0',3); names=h.X['pieces']['face']['names']; turn=h.X['pieces']['face']['turn']; B=lambda n,v:{n+'Left':v,n+'Right':v}
F={'anger':{**B('browDown',.9),**B('eyeSquint',.5),**B('noseSneer',.5),'jawOpen':.15},'fear':{**B('browInnerUp',.9),**B('browDown',.6),**B('eyeWide',.8),**B('mouthStretch',.5)}}
k=np.concatenate([np.round(V*32767),np.round(g0*127)],1).astype(np.int64); _,w=np.unique(k,axis=0,return_inverse=True); w=w.ravel()
def skin(P): f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); A=np.zeros((w.max()+1,3)); [np.add.at(A,w[T[:,j]],f) for j in range(3)]; return (A/np.maximum(np.linalg.norm(A,axis=1,keepdims=True),1e-30))[w]
R0=skin(V)
for f,K in F.items():
    d=np.zeros_like(V); l=np.zeros_like(V)
    for n,v in K.items(): i=names.index(n); d+=h.g('face_t%d'%i,3)*v; l+=h.g('face_n%d'%i,3)*v*turn.get(n,1)
    x=l+g0; x/=np.sqrt(np.maximum((x**2).sum(1,keepdims=True),0.04)); a=nor+x-g0; b=nor+skin(V+d)-R0; c=(a*b).sum(1)/np.maximum(np.linalg.norm(a,axis=1)*np.linalg.norm(b,axis=1),1e-9); e=np.degrees(np.arccos(np.clip(c,-1,1))); ok=nor[:,2]>=0.2; far=ok&(e>30); P=q['pos'][far]; print(f,'the hundredth %.1f, far %.2f%%'%(np.quantile(e[ok],.99),100*far.sum()/ok.sum())); H_,xe,ye=np.histogram2d(P[:,0],P[:,1],bins=[np.arange(-80,81,10),np.arange(640,780,8)]); [print('   x %d y %d: %d'%(xe[i],ye[j],H_[i,j])) for i,j in sorted(zip(*np.where(H_>6)),key=lambda q:-H_[q])[:14]]
