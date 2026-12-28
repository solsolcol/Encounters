import json,numpy as np,cv2,sys
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/dump2/'
for who in sys.argv[1:]:
    D=H+who+'/'; X=json.load(open(D+'raw.json')); raw=open(D+'raw.bin','rb').read()
    def g(k,c):
        t,o,n=X['arrays'][k]; return np.frombuffer(raw,np.float32 if t=='f' else np.uint32,n,o).reshape(-1,c)
    S=cv2.imdecode(np.frombuffer(open(D+'sheet.img','rb').read(),np.uint8),1); h,w=S.shape[:2]; SC=json.load(open(D+'index.json'))['scale']*1000
    P=g('face_pos',3)*SC; U=g('face_uv',2); T=g('face_ix',3); names=X['pieces']['face']['names']; L=g('lid_pos',3)*SC; mx=np.median(L[:,0]); eL=L[L[:,0]>mx].mean(0); eR=L[L[:,0]<=mx].mean(0)
    rng=np.random.default_rng(1); A=np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1)/2; n=np.maximum(2,(A*30).astype(int)); i=np.repeat(np.arange(len(T)),n); r=rng.random((len(i),2)); s=np.sqrt(r[:,:1]); q=np.hstack([1-s,s*(1-r[:,1:]),s*r[:,1:]]); p=(P[T[i]]*q[:,:,None]).sum(1); u=(U[T[i]]*q[:,:,None]).sum(1)%1
    c=S[np.clip((u[:,1]*h).astype(int),0,h-1),np.clip((u[:,0]*w).astype(int),0,w-1)][:,::-1].astype(float); mxc=c.max(1); mnc=c.min(1); sat=(mxc-mnc)/np.maximum(mxc,1); odd=((c[:,2]>c[:,0]*1.04)|(c[:,1]>c[:,0]*1.04))&(mxc>45)&(sat>0.08)
    ap=A[i]/n[i]; print(who,'odd paint %.1f sq mm'%ap[odd].sum(),end=': '); todo=np.where(odd)[0]; out=[]
    while len(todo):
        a=todo[0]; m=np.linalg.norm(p[todo]-p[a],axis=1)<5; k=todo[m]; out.append((ap[k].sum(),p[k].mean(0),c[k].mean(0))); todo=todo[~m]
    out.sort(key=lambda o:-o[0]); print(' | '.join('%.1f sq mm at %s from his %s eye, colour %s'%(o[0],np.round(o[1]-(eL if abs(o[1][0]-eL[0])<abs(o[1][0]-eR[0]) else eR),0),'left' if abs(o[1][0]-eL[0])<abs(o[1][0]-eR[0]) else 'right',np.round(o[2])) for o in out[:7]))
