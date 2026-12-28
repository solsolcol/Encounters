# lay2.py <folder of stills> <out prefix>: the new pictures at full CSS size, the bars cut off: phones 8 in a row, desktops 2 in a row
import cv2,glob,os,re,sys,numpy as np
d,o=sys.argv[1:3]
for s,n in (('phone',8),('desk',2)):
    G=sorted(glob.glob(f'{d}/{s}-*-new.jpg'),key=lambda f: float(re.search(r'-([\d.]+)-new',f)[1])); T=[]
    for f in G:
        m=cv2.imread(f); h=m.shape[0]; m=m[int(h*.105):int(h*.785)] if s=='phone' else m[int(h*.10):int(h*.90)]
        t=re.search(r'-([\d.]+)-new',f)[1]; cv2.putText(m,t,(8,26),0,.8,(0,0,0),4,cv2.LINE_AA); cv2.putText(m,t,(8,26),0,.8,(255,255,255),2,cv2.LINE_AA); T.append(m)
    if not T: continue
    while len(T)%n: T.append(np.zeros_like(T[0]))
    R=[np.hstack(T[i:i+n]) for i in range(0,len(T),n)]; k=2 if s=='phone' else 5
    for j in range(0,len(R),k): S=np.vstack(R[j:j+k]); cv2.imwrite(f'{o}-{s}-{j//k}.jpg',S,[1,90]); print(s,j//k,S.shape)
