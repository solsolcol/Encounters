# heads3.py <folder of phone|desk pictures named film-time~tag.jpg> <who9 json> <out> <tags,...> [who,...] : each person's head at each moment, the tags side by side, at the picture's own points (enlarged x k)
import sys,json,glob,os,re,cv2,numpy as np
D,W,O,TAGS=sys.argv[1:5]; WHO=sys.argv[5].split(',') if len(sys.argv)>5 else None; TAGS=TAGS.split(','); J=json.load(open(W)); os.makedirs(O,exist_ok=True); NM={'opening':'open','fence':'fence','turn':'turn','ending_A':'endA','ending_B':'endB','ending_C':'endC','ending_D':'endD'}
for f in sorted(glob.glob(D+'/*~'+TAGS[0]+'.jpg')):
    b=os.path.basename(f).split('~')[0]; film,t=b.rsplit('-',1); R=J[NM[film]]['R']; o=min(R,key=lambda r:abs(r[0]-float(t)))[1]
    ims=[cv2.imread(D+'/'+b+'~'+g+'.jpg') for g in TAGS]; H_,W_=ims[0].shape[:2]
    for n,q in o.items():
        if n=='say' or (WHO and n not in WHO): continue
        x,y,h=q[0]*W_,q[1]*H_,q[2]*H_; s=max(40,h*0.95); x0,x1,y0,y1=[int(v) for v in (x-s,x+s,y-1.0*s,y+0.9*s)]
        if h<70: continue
        P=[]
        for im in ims:
            c=np.zeros((y1-y0,x1-x0,3),np.uint8); a,b_,c_,d=max(0,y0),min(H_,y1),max(0,x0),min(W_,x1)
            if b_<=a or d<=c_: continue
            c[a-y0:b_-y0,c_-x0:d-x0]=im[a:b_,c_:d]; k=max(1,int(round(420/(x1-x0)))) if x1-x0<420 else 1; P.append(cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC) if k>1 else c)
        if P: cv2.imwrite('%s/%s-%s.png'%(O,b,n),np.hstack(P)); print(b,n,int(h),P[0].shape)
