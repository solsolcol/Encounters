import sys, cv2, numpy as np
src, out, cols = sys.argv[1], sys.argv[2], int(sys.argv[3]); ts=[float(x) for x in sys.argv[4].split(',')]; W=int(sys.argv[5]) if len(sys.argv)>5 else 960; lift=len(sys.argv)>6
C=cv2.VideoCapture(src); fps=C.get(5); ims=[]
for t in ts:
    C.set(cv2.CAP_PROP_POS_FRAMES,int(t*fps)); ok,im=C.read()
    if not ok: continue
    if lift:
        g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).mean()/255; e=np.log(0.36)/np.log(max(0.02,g)); e=max(0.35,min(1,e)); im=(255*np.power(im/255.0,e)).astype(np.uint8)
    im=cv2.resize(im,(W,W*im.shape[0]//im.shape[1]),interpolation=cv2.INTER_AREA); cv2.putText(im,f'{t:.1f}',(12,34),cv2.FONT_HERSHEY_SIMPLEX,1,(0,255,255),2); ims.append(im)
while len(ims)%cols: ims.append(np.zeros_like(ims[0]))
rows=[np.hstack(ims[i:i+cols]) for i in range(0,len(ims),cols)]; cv2.imwrite(out,np.vstack(rows),[cv2.IMWRITE_JPEG_QUALITY,88]); print(out,np.vstack(rows).shape)
