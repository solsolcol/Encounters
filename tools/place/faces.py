# faces.py <before> <after> <out.jpg>: EVERY FACE IN A ROUND OF PICTURES, LIVE BESIDE NEW, BY MEASURE (30 Dec 2026, Chad's R355: "Why some screenshots the faces and body of certain characters get so blown out and become totally white and bright?"): each face found in either round (OpenCV's YuNet), the same place cut out of both, how bright its skin is, how much shape it has, how much of it is burnt to white; the forty that differ most side by side
import cv2,glob,os,sys,numpy as np,urllib.request
A,B,OUT=sys.argv[1:4]; M='/root/yunet.onnx'
if not os.path.exists(M): urllib.request.urlretrieve('https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx',M)
det=cv2.FaceDetectorYN.create(M,'',(320,320),0.55,0.3,50); R=[]
def faces(a):
    h,w=a.shape[:2]; det.setInputSize((w,h)); n,f=det.detect(a); return [] if f is None else [tuple(int(v) for v in q[:4])+(float(q[14]),) for q in f]
def stat(c):
    Y=cv2.cvtColor(c,cv2.COLOR_BGR2YCrCb).astype(float); k=(Y[...,1]>133)&(Y[...,1]<185)&(Y[...,2]>75)&(Y[...,2]<130); y=Y[...,0]
    q=y[k] if k.mean()>.15 else y.ravel(); return q.mean()/255,q.std()/255,(y>238).mean()
for f in sorted(glob.glob(B+'/*-1.jpg')):
    b=A+'/'+os.path.basename(f).replace('-1.jpg','-0.jpg')
    if not os.path.exists(b): continue
    p,q=cv2.imread(b),cv2.imread(f); L=faces(q)+faces(p); seen=[]
    for x,y,w,h,s in L:
        if w<34 or any(abs(x-u)<w*.6 and abs(y-v)<h*.6 for u,v in seen): continue
        seen.append((x,y)); e=int(w*.35); x0,y0,x1,y1=max(0,x-e),max(0,y-e),min(p.shape[1],x+w+e),min(p.shape[0],y+h+e); c0,c1=p[y0:y1,x0:x1],q[y0:y1,x0:x1]; i0=stat(p[max(0,y):y+h,max(0,x):x+w]); i1=stat(q[max(0,y):y+h,max(0,x):x+w]); R.append((i1[0]-i0[0],i0,i1,os.path.basename(f)[:-6],c0,c1,w))
print(len(R),'faces'); R.sort(key=lambda r:-max(abs(r[0])*1.0,abs(r[2][1]-r[1][1])*1.5,r[2][2]*2))
T=[]
for r in R[:40]:
    print('%+.2f  %.2f->%.2f  relief %.2f->%.2f  white %.2f->%.2f  %s w%d'%(r[0],r[1][0],r[2][0],r[1][1],r[2][1],r[1][2],r[2][2],r[3],r[6])); 
    t=[cv2.resize(c,(190,220)) for c in r[4:6]]; im=np.hstack(t); cv2.putText(im,r[3].replace('-phone',''),(3,12),0,.36,(0,255,255),1); T.append(im)
while len(T)%8: T.append(np.zeros((220,380,3),np.uint8))
cv2.imwrite(OUT,np.vstack([np.hstack([np.pad(t,((0,4),(0,6),(0,0))) for t in T[i:i+8]]) for i in range(0,len(T),8)]),[1,90])
