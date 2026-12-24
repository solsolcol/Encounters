# draw.py: the ICT face (MIT) moved by 52 ARKit weights, drawn without a graphics card: quads far to near, shaded by smooth normals
import numpy as np, cv2, os
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'; Z=np.load(S+'/ag/f-rig/ict/ict.npz'); V=Z['neutral'].astype(np.float64); Q=Z['quads']; Q=np.where(Q<0,Q[:,[2]],Q); E=Z['exp'].astype(np.float64); EN=[str(n) for n in Z['expN']]
AR={'browDownLeft':'browDown_L','browDownRight':'browDown_R','browOuterUpLeft':'browOuterUp_L','browOuterUpRight':'browOuterUp_R','cheekSquintLeft':'cheekSquint_L','cheekSquintRight':'cheekSquint_R','eyeBlinkLeft':'eyeBlink_L','eyeBlinkRight':'eyeBlink_R','eyeSquintLeft':'eyeSquint_L','eyeSquintRight':'eyeSquint_R','eyeWideLeft':'eyeWide_L','eyeWideRight':'eyeWide_R','noseSneerLeft':'noseSneer_L','noseSneerRight':'noseSneer_R'}
for k in ('eyeLookDown','eyeLookIn','eyeLookOut','eyeLookUp','mouthDimple','mouthFrown','mouthLowerDown','mouthPress','mouthSmile','mouthStretch','mouthUpperUp'):
    AR[k+'Left']=k+'_L'; AR[k+'Right']=k+'_R'
def toIct(w,names):
    x=np.zeros(len(EN))
    for v,n in zip(w,names):
        if n=='browInnerUp': x[EN.index('browInnerUp_L')]+=v; x[EN.index('browInnerUp_R')]+=v
        elif n=='cheekPuff': x[EN.index('cheekPuff_L')]+=v; x[EN.index('cheekPuff_R')]+=v
        else:
            m=AR.get(n,n)
            if m in EN: x[EN.index(m)]+=v
    return x
R=[(0,9409,'skin'),(9409,11248,'skin'),(11248,13294,'mouth'),(13294,14062,'skin'),(14062,17039,'skin')]
def parts():
    import re
    P=[]; s=open(S+'/ag/f-rig/ict/README.md').read()
    for m in re.finditer(r'\|\s*#(\d+)\s*\|\s*([^|]+?)\s*\|\s*\[(\d+):(\d+)\]\s*\|\s*\[(\d+):(\d+)\]',s): P.append((m.group(2),int(m.group(5)),int(m.group(6))))
    return P
PT=parts()
COL=np.zeros((len(Q),3)); VIS=np.zeros(len(Q),bool)
def setcol(name,c,vis=True):
    for n,a,b in PT:
        if n==name: COL[a:b+1]=c; VIS[a:b+1]=vis
SK=(150,172,205)
for n,c in (('Face',SK),('Head and Neck',SK),('Mouth socket',(60,50,120)),('Eye socket left',(90,80,130)),('Eye socket right',(90,80,130)),('Gums and tongue',(110,100,190)),('Teeth',(215,225,232)),('Eyeball left',(225,228,232)),('Eyeball right',(225,228,232))): setcol(n,c)
for n in ('Iris left','Iris right'): setcol(n,(48,62,88))
CORNEA=np.zeros(len(Q),bool)                      # the clear shell of each eye is left out; the ball inside it is painted: pupil, iris, white
for sd,ir in (('Sclera left','Iris left'),('Sclera right','Iris right')):
    a0,b0=[(a,b) for n,a,b in PT if n==sd][0]; a1,b1=[(a,b) for n,a,b in PT if n==ir][0]; CORNEA[a0:b0+1]=True; I=V[Q[a1:b1+1]].mean(1); c=I.mean(0); r=np.sqrt(((I[:,:2]-c[:2])**2).sum(1)); fr=I[:,2]>c[2]; COL[a1:b1+1]=np.where((fr&(r<0.24))[:,None],(24,22,24),np.where((fr&(r<0.60))[:,None],(44,60,92),(222,226,232)))
# eyebrows (the face has none): painted on the skin itself over the brow ridge, on quads cut four by four, so they go where the skin goes
def brow(x,y):
    u=(np.abs(x)-1.45)/3.85; uc=np.clip(u,0,1); m=5.35+0.62*np.sin(np.pi*uc**0.85*0.80)-0.10*uc; h=0.30*(1-0.55*uc**1.6)*np.clip(uc/0.12,0.35,1); k=1-np.abs(y-m)/h; return np.clip(k*2.2,0,1)*np.clip((u+0.02)/0.06,0,1)*np.clip((1.02-u)/0.10,0,1)
_f=[(a,b) for n,a,b in PT if n=='Face'][0]; _c=V[Q].mean(1); NB=np.zeros(len(Q),bool); NB[_f[0]:_f[1]+1]=True; NB&=(np.abs(np.abs(_c[:,0])-3.3)<2.5)&(np.abs(_c[:,1]-5.6)<1.1)&(_c[:,2]>5); BQ=Q[NB]; K=5
_g=np.linspace(0,1,K+1); _w=lambda u,v: np.stack([(1-u)*(1-v),u*(1-v),u*v,(1-u)*v],-1); BW=np.stack([np.stack([_w(_g[i],_g[j]),_w(_g[i+1],_g[j]),_w(_g[i+1],_g[j+1]),_w(_g[i],_g[j+1])]) for i in range(K) for j in range(K)]); BI=np.repeat(BQ,K*K,0); BWA=np.tile(BW,(len(BQ),1,1))
_n=np.einsum('qck,qkd->qcd',BWA,V[BI]).mean(1); _b=brow(_n[:,0],_n[:,1])*(0.86+0.14*np.sin(_n[:,0]*31+_n[:,1]*13)); BC=np.array(SK)[None]*(1-0.86*_b[:,None])+np.array((34,38,46))[None]*0.86*_b[:,None]
_on={}
def ON(n):
    if n not in _on: z=np.load(S+f'/ag/f-drive/out/on-{n}.npz'); _on[n]=(z['D'].astype(np.float64),[str(q) for q in z['names']])
    return _on[n]
def frame(w,names,size=520,yaw=0.0,crop=None,ss=2,on=None):
    X=V+(np.tensordot(toIct(w,names),E,1) if on is None else np.tensordot(np.array([w[names.index(k)] if k in names else 0.0 for k in ON(on)[1]]),ON(on)[0],1)/10); c,s=np.cos(yaw),np.sin(yaw); X=np.stack([X[:,0]*c+X[:,2]*s,X[:,1],-X[:,0]*s+X[:,2]*c],1)
    f=np.where(VIS&~CORNEA&~NB)[0]; q=Q[f]; P=X[q]; n=np.cross(P[:,2]-P[:,0],P[:,3]-P[:,1]); vn=np.zeros_like(X); [np.add.at(vn,q[:,i],n) for i in range(4)]; bn=np.cross(X[BQ][:,2]-X[BQ][:,0],X[BQ][:,3]-X[BQ][:,1]); [np.add.at(vn,BQ[:,i],bn) for i in range(4)]; vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9
    BP=np.einsum('qck,qkd->qcd',BWA,X[BI]); BN=np.einsum('qk,qkd->qd',BWA.mean(1),vn[BI]); N=np.concatenate([vn[q].mean(1),BN]); P=np.concatenate([P,BP]); C0=np.concatenate([COL[f],BC]); n=np.concatenate([n,np.repeat(bn,K*K,0)]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; front=n[:,2]>0; P,N,C0=P[front],N[front],C0[front]
    L1=np.array([-0.45,0.55,0.70]); L1/=np.linalg.norm(L1); L2=np.array([0.8,0.1,0.5]); L2/=np.linalg.norm(L2); H=L1+np.array([0,0,1]); H/=np.linalg.norm(H); sh=0.20+0.72*np.clip(N@L1,0,1)+0.22*np.clip(N@L2,0,1); sp=0.16*np.clip(N@H,0,1)**24
    col=C0*sh[:,None]+255*sp[:,None]*(C0[:,:1]>100); cx,cy,hh=crop or (0,-1.0,13.5); k=size*ss/(2*hh); W=int(size*ss*0.80); scr=np.stack([(P[:,:,0]-cx)*k+W/2,size*ss/2-(P[:,:,1]-cy)*k],2); o=np.argsort(P[:,:,2].mean(1)); img=np.full((size*ss,W,3),28,np.uint8); pts=np.round(scr*16).astype(np.int32)
    for i in o: cv2.fillConvexPoly(img,pts[i],col[i].clip(0,255).tolist(),cv2.LINE_AA,4)
    return cv2.resize(img,(W//ss,size),interpolation=cv2.INTER_AREA)
if __name__=='__main__':
    print(PT[:24]); print(V.min(0),V.max(0)); w=np.zeros(1); cv2.imwrite(S+'/ag/f-drive/out/ict0.png',frame(np.array([0.0]),['jawOpen'],700)); cv2.imwrite(S+'/ag/f-drive/out/ict1.png',frame(np.array([0.7]),['jawOpen'],700))
