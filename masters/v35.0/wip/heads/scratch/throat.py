import sys,os,json,subprocess,tempfile,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); import crack; from scipy.spatial.transform import Rotation as Ro
def full(f):
    T=tempfile.mkdtemp(); P=T+'/x'; subprocess.run(['node',crack.R+'/tools/clothio.mjs','read',f,P],check=True,env=dict(os.environ,ENC_DEPS='/home/user/deps',AGAIN='1'),stdout=subprocess.DEVNULL); J=json.load(open(P+'.json')); o=0; t=[]; uv=[]
    for n,p in enumerate(J['parts']): t.append(np.fromfile('%s.%d.idx'%(P,n),np.uint32).reshape(-1,3).astype(int)+o); o+=p['n']; uv.append(np.fromfile('%s.%d.uv'%(P,n),np.float32).reshape(-1,2) if os.path.exists('%s.%d.uv'%(P,n)) else np.zeros((p['n'],2),np.float32))
    im=cv2.imdecode(np.fromfile(P+'.img',np.uint8),cv2.IMREAD_COLOR) if os.path.exists(P+'.img') else None; subprocess.run(['rm','-rf',T]); return np.vstack(t),np.vstack(uv),im,J
for f in sys.argv[1:]:
    V,W,pt,jn,ibm,J=crack.read(f); T,UV,im,_=full(f); ix=jn.index; mm=1700/np.ptp(V[:,1]); X=V*mm; C=np.linalg.inv(ibm[ix('Head')].T)[:3,3]*mm; K=np.linalg.inv(ibm[ix('neck')].T)[:3,3]*mm; HD=[jn.index(k) for k in ('Head','head_end','headfront') if k in jn]; hh=W[:,HD].sum(1); nk=W[:,ix('neck')]
    print(os.path.basename(f),'head bone',C.round(),'neck bone',K.round(),'sheet',None if im is None else im.shape)
    L=X-C; z=(np.abs(L[:,0])<35)&(L[:,1]>-190)&(L[:,1]<-20)&(L[:,2]>20); Z=T[z[T].all(1)]
    def pose(yaw,pit,rol):
        r=Ro.from_euler('yxz',[yaw,pit,rol],degrees=True); Rn=Ro.from_rotvec(r.as_rotvec()*0.5).as_matrix(); R=r.as_matrix(); Pn=(X-K)@Rn.T+K; C2=(C-K)@Rn.T+K; Ph=(X-C)@R.T+C2; return X*(1-hh-nk)[:,None]+Pn*nk[:,None]+Ph*hh[:,None]
    ar=lambda Q,t: np.linalg.norm(np.cross(Q[t[:,1]]-Q[t[:,0]],Q[t[:,2]]-Q[t[:,0]]),axis=1)/2
    a0=ar(X,Z)
    for ps in ((0,-25,0),(0,-25,15),(0,25,0)):
        a1=ar(pose(*ps),Z); g=a1/np.maximum(a0,1e-3); o=np.argsort(-(a1-a0))[:8]; print('  pose',ps,'skin grown over twice: %.0f sq mm of %.0f; the most:'%(a1[g>2].sum(),a0.sum()),[(round(a0[k],2),round(a1[k],2))+tuple(int(v) for v in L[Z[k]].mean(0)) for k in o[:5]])
    # what colour is the paint there: dark points of the sheet on the throat
    if im is not None:
        c=UV[Z].mean(1); h_,w_=im.shape[:2]; px=im[np.clip((c[:,1]%1*h_).astype(int),0,h_-1),np.clip((c[:,0]%1*w_).astype(int),0,w_-1)].astype(int).sum(1)/3; dk=px<60; print('  triangles of dark paint at the throat:',dk.sum(),'area %.2f sq mm'%a0[dk].sum(),[tuple(int(v) for v in L[Z[k]].mean(0)) for k in np.where(dk)[0][:12]])
