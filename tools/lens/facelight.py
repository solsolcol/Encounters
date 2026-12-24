# facelight.py <name=picture> ... [--json out.json] [--draw folder] [--ring 0.8] : HOW A FACE IS LIT, AS NUMBERS, the same for another game's frame and ours (24 Dec 2026, H-LIGHT; docs/research/V34.0-LIGHT-MEASURED.md). Everything in LINEAR light: a picture's values taken back through the screen's curve.
#   lit        how bright the lit skin is (the 85th of a hundred of the skin: eyes, brows, mouth and hair left out)       ratio   that against the shaded skin (the 15th)      cheeks  the brighter cheek against the darker
#   dark4, dark10   the share of the face under a quarter and under a tenth of the lit skin        socket, socketLit, jaw   the darker and the lighter eye's socket, the throat under the chin, against the lit skin
#   hairEdge, clothEdge   the brightest fifth of the outline of hair and of cloth against the lit skin; ..Rim against what is just inside it; ..Wall against what stands beside it
#   ring       the skin right round an eye (1.7 to 2.6 cm from its middle) against the cheek under it (3.6 to 5 cm), the darker of the two eyes: read on seven pictures with the fault and the same seven mended (24 Dec 2026: the edge light's two discs, "a black eye", in the live game unseen by every check): 0.48 to 0.67 with it, 0.95 to 1.08 without, 1.1 to 1.3 with a lamp at one side. `--ring 0.8` refuses the picture (exit 1)
#   glint      the skin's shine: the brightest half of a hundredth against the middle of the lit half      fine, spark   the light and dark finer than a fortieth of the face
# Python with mediapipe, opencv, numpy; the models face_landmarker.task and selfie_multiclass.tflite in MPM (/home/user/mpmodels). It cannot read a face turned past some seventy degrees or smaller than about 150 pixels. LOOK AT --draw BEFORE BELIEVING A NUMBER.
import cv2,sys,json,os,numpy as np,mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
MPM=os.environ.get('MPM','/home/user/mpmodels')
D=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=MPM+'/face_landmarker.task'),num_faces=2,min_face_detection_confidence=0.15,min_face_presence_confidence=0.15))
SG=vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=mpt.BaseOptions(model_asset_path=MPM+'/selfie_multiclass.tflite'),output_confidence_masks=True,output_category_mask=False))
lin=lambda u:(lambda v:np.where(v<=0.04045,v/12.92,((v+0.055)/1.055)**2.4))(u.astype(np.float32)/255)
R=[50,101,118,117,205,187,147,123]; L=[280,330,347,346,425,411,376,352]; FR=[108,69,104]; FL=[337,299,333]; SR=[221,222,223,28,27]; SL=[441,442,443,258,257]; NOSE=[4,5,195]; CHIN=[199,200,175]
def bright(im):
    m=im.mean()/255; e=max(0.35,min(1.0,np.log(0.42)/np.log(max(0.02,m)))); return cv2.LUT(im,(255*np.power(np.arange(256)/255.0,e)).astype(np.uint8))
def face(im):
    b=bright(im); r=D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(b,cv2.COLOR_BGR2RGB))); h,w=im.shape[:2]; Q=[np.array([[p.x*w,p.y*h] for p in f]) for f in r.face_landmarks]
    return sorted(Q,key=lambda P:-abs(P[454][0]-P[234][0])),b
def patch(Y,p,d):
    x,y=int(round(p[0])),int(round(p[1])); c=Y[max(0,y-d):y+d+1,max(0,x-d):x+d+1].ravel()
    if len(c)<4: return np.nan
    c=np.sort(c); return float(c[len(c)//4:len(c)-len(c)//4].mean())
def ringOf(Y,P,K,fs):
    # one eye at a time: the skin beside and under it, a narrow band, against its own cheek; both on the same side of the face, so a lamp at one side changes neither against the other. The nose's side is left out (its shadow is honest)
    s=fs/14.0; o=[]; dn=(P[152]-P[10]); dn=dn/max(1e-6,np.linalg.norm(dn)); mid=(P[33]+P[133]+P[362]+P[263])/4
    for a,b in ((33,133),(263,362)):
        c=(P[a]+P[b])/2; out=c-mid; out=out/max(1e-6,np.linalg.norm(out)); y0,y1=int(max(0,c[1]-6*s)),int(min(Y.shape[0],c[1]+6*s)); x0,x1=int(max(0,c[0]-6*s)),int(min(Y.shape[1],c[0]+6*s))
        if y1-y0<8 or x1-x0<8: continue
        gy,gx=np.mgrid[y0:y1,x0:x1]; dx,dy=gx-c[0],gy-c[1]; d=np.hypot(dx,dy)/s; ang=np.degrees(np.arctan2(dx*out[0]+dy*out[1],dx*dn[0]+dy*dn[1])); k=K[y0:y1,x0:x1]; v=Y[y0:y1,x0:x1]      # (0 straight down, 90 outward to the temple)
        w=(ang>-25)&(ang<75)&k; i=v[w&(d>1.7)&(d<2.6)]; j=v[w&(d>3.6)&(d<5.0)]
        if len(i)>=30 and len(j)>=30: o.append(float(np.median(i)/max(5e-4,np.median(j))))
    return min(o) if o else float('nan')
def bars(im):
    g=im.max(2); r=np.where(np.percentile(g,99,axis=1)>14)[0]; c=np.where(np.percentile(g,99,axis=0)>14)[0]
    return (r[0]+3,r[-1]-2,c[0],c[-1]+1) if len(r)>50 and (r[0]>4 or r[-1]<im.shape[0]-6) else (0,im.shape[0],0,im.shape[1])
def read(im,fi=0):
    BB=bars(im); im=im[BB[0]:BB[1],BB[2]:BB[3]]; Q,b=face(im)
    if len(Q)<=fi: return None
    P=Q[fi]; Y=lin(im)@np.array([.0722,.7152,.2126],np.float32); h,w=Y.shape; fw=float(np.linalg.norm(P[454]-P[234])); fh=float(np.linalg.norm(P[152]-P[10])); fs=max(fw,fh*0.72); d=max(1,int(fs*0.018)); T=5e-4      # (T: a picture's own black, 2 of 255)
    k=min(1,1024/max(h,w)); q=cv2.resize(b,None,fx=k,fy=k,interpolation=cv2.INTER_AREA) if k<1 else b; C=np.stack([np.squeeze(z.numpy_view()) for z in SG.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(cv2.cvtColor(q,cv2.COLOR_BGR2RGB)))).confidence_masks]).astype(np.float32); C=np.stack([cv2.resize(z,(w,h)) for z in C]); per=1-C[0]
    hull=cv2.convexHull(P[[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]].astype(np.int32)); M=np.zeros((h,w),np.uint8); cv2.fillConvexPoly(M,hull,1); M=cv2.erode(M,np.ones((3,3),np.uint8),iterations=max(1,int(fs*0.012)),borderValue=1)
    hair=(C[1]>0.5)&(C[1]>C[3]); K=(M>0)&~hair
    for ix in ([33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398],[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185],[70,63,105,66,107,55,65,52,53,46],[336,296,334,293,300,276,283,282,295,285]):
        z=np.zeros((h,w),np.uint8); cv2.fillConvexPoly(z,cv2.convexHull(P[ix].astype(np.int32)),1); K&=~(cv2.dilate(z,np.ones((3,3),np.uint8),iterations=max(1,int(fs*0.006)))>0)
    v=Y[K]; 
    if len(v)<400: return None
    lit=float(np.percentile(v,85)); sh=max(T,float(np.percentile(v,15))); o={'faceW':round(fs),'lit':lit,'ratio':lit/sh,'dark4':float((v<lit*0.25).mean()),'dark10':float((v<lit*0.10).mean())}
    ins=lambda p:0<=p[0]<w and 0<=p[1]<h and M[int(p[1]),int(p[0])]>0
    g=lambda ix:(lambda z:float(np.nanmedian(z)) if len(z)>=max(2,len(ix)//3) else np.nan)([patch(Y,P[i],d) for i in ix if ins(P[i])])
    cr,cl=g(R),g(L); o['cheeks']=max(cr,cl)/max(T,min(cr,cl)) if cr==cr and cl==cl else np.nan; e=[x for x in (g(SR),g(SL)) if x==x]; o['socket']=min(e)/lit if e else np.nan; o['socketLit']=max(e)/lit if e else np.nan
    up=(P[10]-P[152])/max(1,fh); jp=P[152]-up*fh*0.15; o['jaw']=patch(Y,jp,d*2)/lit if 0<=jp[0]<w and 0<=jp[1]<h-4 else np.nan; o['ring']=ringOf(Y,P,K,fs)
    # the outline: the brightest line in it against what is just inside, the lit skin and the wall
    m=(cv2.GaussianBlur(per,(0,0),max(1,fs*0.006))>0.5).astype(np.uint8); n,lb,st,_=cv2.connectedComponentsWithStats(m); c=P[1]
    if 0<=int(c[1])<h and 0<=int(c[0])<w and lb[int(c[1]),int(c[0])]>0: m=(lb==lb[int(c[1]),int(c[0])]).astype(np.uint8)
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); cs=max(cs,key=len).reshape(-1,2) if cs else np.zeros((0,2),int); r1,r2,r3=max(2,fs*0.035),fs*0.07,fs*0.15; bl=cv2.GaussianBlur(m.astype(np.float32),(0,0),fs*0.02); gx=cv2.Sobel(bl,cv2.CV_32F,1,0); gy=cv2.Sobel(bl,cv2.CV_32F,0,1); Ys=cv2.GaussianBlur(Y,(0,0),max(0.6,fs*0.003)); E=[]
    for x,y in cs[::max(1,int(fs*0.02))]:
        if x<4 or y<4 or x>w-5 or y>h-5 or y>P[152][1]+fh*1.0: continue
        n_=np.array([gx[y,x],gy[y,x]]); l=np.linalg.norm(n_)
        if l<1e-6: continue
        n_/=l; q=lambda a,b_,k:[Ys[int(np.clip(y+n_[1]*t,0,h-1)),int(np.clip(x+n_[0]*t,0,w-1))] for t in np.linspace(a,b_,k)]
        ix,iy=int(np.clip(x+n_[0]*r1,0,w-1)),int(np.clip(y+n_[1]*r1,0,h-1)); cl_=int(np.argmax(C[1:,iy,ix]))+1; E.append((max(q(-r1*0.3,r1,9)),float(np.median(q(r2,r3,7))),float(np.median(q(-r3,-r2*0.6,7))),0 if cl_==1 else 2 if cl_ in (2,3) else 1))
    E=np.array(E) if E else np.zeros((0,4))
    for n_,kl in (('hair',0),('cloth',1)):
        z=E[E[:,3]==kl]
        if len(z)<10: o[n_+'Edge']=o[n_+'Rim']=o[n_+'Wall']=np.nan; continue
        t=z[z[:,0]>=np.percentile(z[:,0],80)]; o[n_+'Edge']=float(np.median(t[:,0]))/lit; o[n_+'Rim']=float(np.median(t[:,0]/np.maximum(T,t[:,1]))); o[n_+'Wall']=float(np.median(t[:,0]/np.maximum(T,t[:,2])))
    # shine, in the lit half of the skin
    sm=cv2.GaussianBlur(Y,(0,0),fs/40); hi=Y-sm; q=K&(sm>lit*0.45)
    if q.sum()>200: z=Y[q]; o['glint']=float(np.percentile(z,99.5)/np.median(z)); f_=hi[q]/sm[q]; o['fine']=float(f_.std()); o['spark']=float(np.percentile(f_,99))
    o['_P']=P; o['_m']=m; o['_K']=K; o['_o']=BB; return o
if __name__=='__main__':
    A=sys.argv[1:]; J=None; Dr=None
    if '--json' in A: i=A.index('--json'); J=A[i+1]; A=A[:i]+A[i+2:]
    RG=None
    if '--ring' in A: i=A.index('--ring'); RG=float(A[i+1]); A=A[:i]+A[i+2:]
    if '--draw' in A: i=A.index('--draw'); Dr=A[i+1]; A=A[:i]+A[i+2:]; os.makedirs(Dr,exist_ok=True)
    out={}; C=['faceW','lit','ratio','cheeks','dark4','dark10','socket','socketLit','ring','jaw','hairEdge','hairRim','hairWall','clothEdge','clothRim','clothWall','glint','fine','spark']; print('moment'.ljust(14),' '.join(c.rjust(8) for c in C))
    for a in A:
        n,f=a.split('=',1); fi=0
        if '#' in n: n,fi=n.split('#')[0],int(n.split('#')[1])
        im=cv2.imread(f); o=read(im,fi) if im is not None else None
        if o is None: print(n.ljust(14),'no face'); continue
        if Dr:
            z=bright(im)[o['_o'][0]:o['_o'][1],o['_o'][2]:o['_o'][3]].copy(); z[o['_K']]=(z[o['_K']]*0.75+np.array([60,0,60])*0.25).astype(np.uint8); cs,_=cv2.findContours(o['_m'],cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); cv2.drawContours(z,cs,-1,(0,255,255),2)
            for ix,c in ((R,(0,0,255)),(L,(255,0,0)),(FR,(0,128,255)),(FL,(255,128,0)),(SR,(0,255,0)),(SL,(0,255,0))): 
                for i in ix: cv2.circle(z,tuple(int(v) for v in o['_P'][i]),4,c,-1)
            cv2.imwrite(Dr+'/'+n.replace(':','-')+'.jpg',z,[1,88])
        out[n]={k:v for k,v in o.items() if k[0]!='_'}; print(n.ljust(14),' '.join(('%8.3f'%o[c] if isinstance(o.get(c),float) else str(o.get(c,'-')).rjust(8)) for c in C),flush=True)
    if J: json.dump(out,open(J,'w'),indent=0)
    if RG is not None:
        bad=[n for n,o in out.items() if isinstance(o.get('ring'),float) and o['ring']<RG]; read_=sum(1 for o in out.values() if isinstance(o.get('ring'),float) and o['ring']==o['ring']); print('RING:',(f'{len(bad)} REFUSED under {RG}: '+', '.join(bad)) if bad else 'none refused','of',read_,'read'); sys.exit(1 if bad or not read_ else 0)
