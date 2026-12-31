#!/usr/bin/env python3
"""patchfilm.py <folder his> <folder new> <chapter ..> --out <folder> · THE SAME QUESTION AS patches.py ASKED OF EVERY FILM AND EVERY WALK THROUGH PLAY, two pictures a second (31 Dec 2026, Chad's R386): from the small drawings of tools/gpu/lv.sh (his and the new one by one clock), so nothing is photographed for it. A mark (far darker or far brighter than in his at that spot and than what lies round it in the new picture, without grain of its own) that stands for a while is ONE line: the film, from when to when, where, how strong.
   <out>/<chapter>.txt, worst first, and <out>/<chapter>.jpg: his | the new, the mark framed, for the eye."""
import sys, os, json, glob, numpy as np, cv2
from scipy.ndimage import label, median_filter
A=sys.argv[1:]; O=A[A.index('--out')+1]; os.makedirs(O,exist_ok=True); H,N=A[0],A[1]; CH=[a for a in A[2:A.index('--out')]]
LW=np.array([.2126,.7152,.0722],np.float32); LUT=np.arange(256)/255.; LUT=np.where(LUT<=.04045,LUT/12.92,((LUT+.055)/1.055)**2.4).astype(np.float32); K=3
def marks(a,b):
    la,lb=LUT[a]@LW,LUT[b]@LW; h,w=la.shape[0]//K,la.shape[1]//K; f=lambda x: x[:h*K,:w*K].reshape(h,K,w,K).mean((1,3)); ha,hb=f(la),f(lb); m=(ha>.004)|(hb>.004); out=[]
    if m.sum()<120: return out
    lo=lambda x: np.log(x+.004); g=np.median((lo(hb)-lo(ha))[m]); d=lo(hb)-lo(ha)-g; e=lo(hb)-median_filter(lo(hb),size=(13,13),mode='nearest'); q=np.log(lb+.01); gx=cv2.Sobel(q,cv2.CV_32F,1,0,ksize=3); gy=cv2.Sobel(q,cv2.CV_32F,0,1,ksize=3); gr=f(np.hypot(gx,gy))
    for s in (-1,1):
        z=(s*d>.75)&(s*e>.55)&((ha>.02) if s<0 else (hb>.12)); L,n=label(z,np.ones((3,3)))
        for j in range(1,n+1):
            y,x=np.nonzero(L==j); ar=len(y)/z.size
            if ar<.0024 or ar>.16: continue
            core=[(yy,xx) for yy,xx in zip(y,x) if (L[max(0,yy-1):yy+2,max(0,xx-1):xx+2]==j).sum()>=7] or list(zip(y,x)); grain=float(np.median([gr[c] for c in core])); out.append((float(np.mean(s*d[y,x])*np.sqrt(ar)*10*np.exp(-grain/.5)),s,ar,x.min()*K,y.min()*K,(x.max()+1)*K,(y.max()+1)*K))
    return out
for c in CH:
    T=[]
    for jf in sorted(glob.glob(f'{N}/{c}/*.json')):
        n=os.path.basename(jf)[:-5]; J=json.load(open(jf)); fa,fb=f'{H}/{c}/{n}.rgb',f'{N}/{c}/{n}.rgb'
        if not J.get('at') or not os.path.exists(fa) or not os.path.getsize(fa) or not os.path.getsize(fb): continue
        w,h=J['small']; S=w*h*3; a9,b9=np.memmap(fa,np.uint8,'r'),np.memmap(fb,np.uint8,'r'); M=min(len(a9),len(b9))//S; at=J['at']; live=[]
        for i in range(0,min(M,len(at)),5):
            a,b=np.array(a9[i*S:(i+1)*S]).reshape(h,w,3),np.array(b9[i*S:(i+1)*S]).reshape(h,w,3); now=[]
            for r in marks(a,b):
                cx,cy=(r[3]+r[5])/2,(r[4]+r[6])/2
                k=next((q for q in live if q['s']==r[1] and abs(q['c'][0]-cx)<16 and abs(q['c'][1]-cy)<16 and i-q['i1']<=10),None)
                if k is None: k=dict(s=r[1],i0=i,best=-1,sum=0.); live.append(k); T.append((n,k))
                k['i1']=i; k['c']=(cx,cy); k['sum']+=r[0]
                if r[0]>k['best']: k.update(best=r[0],bi=i,box=r[3:],ar=r[2],file=(fa,fb,w,h),t=at[i])
            live=[q for q in live if i-q['i1']<=10]
    T=[(k['best']*(1+min(2.,(k['i1']-k['i0'])/40.)),n,k,) for n,k in T]; T.sort(key=lambda q:-q[0]); T=[q for q in T if q[0]>=.55][:70]; I=[]
    with open(f'{O}/{c}.txt','w') as f:
        for v,n,k in T: f.write('%.2f %-28s %s  %6.1f s, stands %4.1f s, %4.1f%% at %s\n'%(v,n.replace('-phone',''),'darker  ' if k['s']<0 else 'brighter',k['t'],(k['i1']-k['i0'])/10,k['ar']*100,tuple(int(z) for z in k['box'])))
    for v,n,k in T[:40]:
        fa,fb,w,h=k['file']; S=w*h*3; row=[]
        for p in (fa,fb):
            im=cv2.cvtColor(np.array(np.memmap(p,np.uint8,'r')[k['bi']*S:(k['bi']+1)*S]).reshape(h,w,3),cv2.COLOR_RGB2BGR); x0,y0,x1,y1=(int(z) for z in k['box']); im=cv2.resize(im,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC); cv2.rectangle(im,(int(x0*1.5)-3,int(y0*1.5)-3),(int(x1*1.5)+3,int(y1*1.5)+3),(0,255,255),1); row.append(im[20:-20])
        t=np.hstack(row); cv2.rectangle(t,(0,0),(312,12),(0,0,0),-1); cv2.putText(t,'%s %.1f %.2f'%(n.replace('-phone','').replace('ending_',''),k['t'],v),(2,10),0,.36,(0,255,255),1,cv2.LINE_AA); I.append(np.pad(t,((0,4),(0,5),(0,0)),constant_values=70))
    if I:
        m=6; rows=[np.hstack(I[i:i+m]+[np.zeros_like(I[0])]*(m-len(I[i:i+m]))) for i in range(0,len(I),m)]; cv2.imwrite(f'{O}/{c}.jpg',np.vstack(rows),[1,84])
    print('PATCHFILM',c,len(T),'marks',flush=True)
