# holes.py <who> ... : the moving face laid on the lighter body, its hole cut, posed and drawn from the front and aside: how much of the hole is seen past the face (square millimetres), and where
import sys,os,json,numpy as np,cv2; sys.path[:0]=['/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch','/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair']; import crack; from slit0 import tris; from draw import raster; from scipy.spatial.transform import Rotation as Ro
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; F={'benny':('p54benny','p54bennyhf'),'rose':('p54rose','p54rosehf'),'lily':('p53lily','p53lilyhf'),'jason':('p54jason','p54jasonhf'),'meiling':('p54meiling','p54meilinghf'),'desmond':('p53desmond','p53desmondhf'),'ryan':('p54ryan','p54ryanhf'),'mala':('p4mala','p4malahf'),'ravi':('p4ravi','p4ravihf')}
def ext(f):
    b=open(f,'rb').read(); J=json.loads(b[20:20+int.from_bytes(b[12:16],'little')]); return next(m['extras']['under'] for m in J['meshes'] if m.get('extras') and 'under' in m['extras'])
def body(f):
    V,W,pt,jn,ibm,J=crack.read(f); T=tris(f); ix=jn.index; mm=1700/np.ptp(V[:,1]); X=V*mm; at=lambda n: np.linalg.inv(ibm[ix(n)].T)[:3,3]*mm; HD=[jn.index(k) for k in ('Head','head_end','headfront') if k in jn]
    return dict(X=X,W=W,T=T,pt=pt,C=at('Head'),K=at('neck'),hh=W[:,HD].sum(1),nk=W[:,ix('neck')],J=J,sp=W[:,[jn.index(k) for k in jn if k.startswith('Spine') or k.startswith('spine')]].sum(1))
def pose(b,yaw,pit,rol,C,K):
    X=b['X']; r=Ro.from_euler('yxz',[yaw,pit,rol],degrees=True); Rn=Ro.from_rotvec(r.as_rotvec()*0.5).as_matrix(); R=r.as_matrix(); Pn=(X-K)@Rn.T+K; C2=(C-K)@Rn.T+K; Ph=(X-C)@R.T+C2; return X*(1-b['hh']-b['nk'])[:,None]+Pn*b['nk'][:,None]+Ph*b['hh'][:,None]
if __name__=='__main__':
    for who in sys.argv[1:]:
        lt,hd=F[who]; d=H+('final/' if os.path.exists(H+'final/'+lt+'.glb') else 'tree/assets/'); L=body(d+lt+'.glb'); N=body(H+'final/'+hd+'.glb'); U=ext(H+'final/'+hd+'.glb'); C,K=N['C'],N['K']
        # which skinned part the hole is cut in: the lighter body has one
        assert U[0]==len(L['T']),(U[0],len(L['T'])); keep=np.ones(U[0],bool); t=0
        for i,n in enumerate(U[1:]):
            if i%2==1: keep[t:t+n]=False
            t+=n
        isf=np.isin(N['pt'],['face']); FT=N['T'][isf[N['T']].all(1)]; dx=(L['C']-N['C']); print(who,'the hole:',(~keep).sum(),'triangles; head bones apart (mm)',dx.round(2),'lowest of the hole %.0f, of the face %.0f (from the head bone)'%((L['X'][L['T'][~keep]][...,1].min()-C[1]),(N['X'][FT][...,1].min()-C[1])))
        out=[]
        for ps in ((0,0,0),(0,-25,0),(0,-20,15),(0,-20,-15),(0,15,0),(35,-10,0),(-35,-10,0)):
            A=pose(L,*ps,C,K); B=pose(N,*ps,C,K); n0=len(A); V=np.vstack([A,B]); T=np.vstack([L['T'][keep],FT+n0,L['T'][~keep]]); k0=keep.sum(); k1=k0+len(FT)
            c=C; w=130; V2=V.copy(); 
            for yaw in (0,):
                m=(np.abs(V2[T].mean(1)[:,0]-c[0])<150)&(V2[T].mean(1)[:,1]>c[1]-230)&(V2[T].mean(1)[:,1]<c[1]+230); idx=np.where(m)[0]; vis=T[idx]
                Z,I,_=raster(V2,vis[idx<k1],2.0,c[0]-w,c[0]+w,c[1]-220,c[1]+200,yaw,0,c); Z2,I2,_=raster(V2,vis[idx>=k1],2.0,c[0]-w,c[0]+w,c[1]-220,c[1]+200,yaw,0,c)
                # the hole seen: where its dropped skin would be nearer the eye than whatever is drawn, by more than 6 mm (the inside of the head, or nothing)
                see=(I2>=0)&(Z2>Z+6); n=see.sum()/4; ys,xs=np.where(see); out.append((ps,round(float(n),1),(int(xs.mean()/2-w),int(200-ys.mean()/2)) if n else None))
        print('   ',out)
