# tools/place/crushed.py <new folder> <his folder> [sheet.jpg] : WHERE HE HAD SOMETHING IN THE DARK AND MINE IS BLACK (2 Jan 2027, Chad's R440): picture by picture, the share of it where his stands between 4 and 60 of 255 (smoothed over a few points, so that noise is no picture) and mine under 45 in a hundred of his and under 7. The folders are a build's and his own game's, photographed at the same moments (moments.txt), a folder a chapter
import cv2,glob,os,sys,re,numpy as np
A,B=sys.argv[1:3]; out=sys.argv[3] if len(sys.argv)>3 else None; R=[]
for f in sorted(glob.glob(A+'/*/*.jpg')):
    g=B+f[len(A):]
    if not os.path.exists(g): continue
    a=cv2.imread(f); b=cv2.imread(g)
    if a is None or b is None or a.shape!=b.shape: continue
    L=lambda x: cv2.GaussianBlur(x.max(2).astype(np.float32),(0,0),2.2); la,lb=L(a),L(b); rows=np.where(lb.max(1)>6)[0]
    if len(rows)<20: continue
    y0,y1=rows[0],rows[-1]+1; m=((lb>4.5)&(lb<60)&(la<7)&(la<.45*lb))[y0:y1]; m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((7,7))); R.append((m.mean()*100,os.path.basename(f)[:-6],float(la[y0:y1].mean()),float(lb[y0:y1].mean()),f,g))
R.sort(reverse=True); print(len(R),'pairs;',sum(r[0]>3 for r in R),'with more than 3 in a hundred of his picture sunk to black;',sum(r[0]>10 for r in R),'with more than 10')
by={}
for r in R: by.setdefault(r[1].split('-')[0],[]).append(r[0])
print(' '.join('%s %d/%d'%(k,sum(v>3 for v in V),len(V)) for k,V in sorted(by.items())))
for r in [r for r in R if r[0]>1][:int(os.environ.get('N',40))]: print('%5.1f in a hundred  %-30s mine %5.1f his %5.1f'%r[:4])
Q=sorted((r for r in R if r[3]>3),key=lambda r:r[2]/r[3]); print('the whole picture a good deal darker than his (under 0.78):',sum(r[2]/r[3]<.78 for r in Q),'· brighter (over 1.35):',sum(r[2]/r[3]>1.35 for r in Q))
for r in [r for r in Q if r[2]/r[3]<.78][:40]+[r for r in Q if r[2]/r[3]>1.35][-24:]: print('   x%.2f  %-30s mine %5.1f his %5.1f'%(r[2]/r[3],*r[1:4]))
if out:
    I=[]
    for r in R[:int(os.environ.get('K',12))]:
        a,b=cv2.imread(r[4]),cv2.imread(r[5]); h=a.shape[0]; a,b=a[int(.1*h):int(.9*h)],b[int(.1*h):int(.9*h)]; t=np.hstack([a,b]); t=cv2.resize(t,(280,int(t.shape[0]*280/t.shape[1])),interpolation=cv2.INTER_AREA); cv2.putText(t,'%s %.0f'%(r[1].replace('-phone',''),r[0]),(3,10),0,.3,(0,255,255),1,cv2.LINE_AA); I.append(np.pad(t,((0,3),(0,4),(0,0))))
    n=6; m=min(i.shape[0] for i in I); im=np.vstack([np.hstack([i[:m] for i in I[k:k+n]]) for k in range(0,len(I)//n*n,n)]); cv2.imwrite(out,im,[1,88]); print(im.shape)
