# lay3.py <st folder> <out prefix>: the phone's stills WHOLE (0.11 to 0.89 of the page: the picture between its bars, measured 28 Dec 16:46), eight a row
import cv2,numpy as np,sys,os,re
S,O=sys.argv[1],sys.argv[2]; T=sorted({float(re.match(r'phone-([\d.]+)-new',f)[1]) for f in os.listdir(S) if f.startswith('phone-') and '-new' in f}); L=[]
for t in T:
    m=cv2.imread(f'{S}/phone-{t}-new.jpg'); h=m.shape[0]; m=m[int(h*.108):int(h*.892)]; cv2.putText(m,str(t),(8,26),0,.8,(0,0,0),4); cv2.putText(m,str(t),(8,26),0,.8,(255,255,255),2); L.append(m)
while len(L)%8: L.append(np.zeros_like(L[0]))
R=[np.hstack(L[k:k+8]) for k in range(0,len(L),8)]
for i in range(0,len(R),2): cv2.imwrite(f'{O}-p{i//2}.jpg',np.vstack(R[i:i+2]),[1,90]); print(O,i//2,R[0].shape)
