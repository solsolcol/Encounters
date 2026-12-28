# pages.py <board> <film> <desk|phone> [panel 2] : full-size pages, two pictures each, the middle panel of every shot (bars cut), to be opened one at a time
import sys,glob,os,cv2,numpy as np
S='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'; b,film,sc=sys.argv[1:4]; pn=sys.argv[4] if len(sys.argv)>4 else '2'
fs=sorted(glob.glob(S+'%s/%s/%s/*-%s.jpg'%(b,film,sc,pn))); O=S+'%s/look'%b; os.makedirs(O,exist_ok=True)
for f in glob.glob(O+'/%s-%s-%s-*.jpg'%(film,sc,pn)): os.remove(f)
C=[]
for f in fs:
    m=cv2.imread(f); m=m[78:642] if sc=='desk' else m[184:1504]; cv2.putText(m,os.path.basename(f)[:-4],(12,m.shape[0]-14),0,0.7,(0,0,0),4,cv2.LINE_AA); cv2.putText(m,os.path.basename(f)[:-4],(12,m.shape[0]-14),0,0.7,(230,230,230),1,cv2.LINE_AA); C.append(m)
for i in range(0,len(C),2):
    P=C[i:i+2]
    if len(P)==1: P.append(np.full_like(P[0],60))
    g=np.full((10,P[0].shape[1],3),90,np.uint8) if sc=='desk' else np.full((P[0].shape[0],10,3),90,np.uint8)
    page=np.vstack([P[0],g,P[1]]) if sc=='desk' else np.hstack([P[0],g,P[1]])
    cv2.imwrite(O+'/%s-%s-%s-%02d.jpg'%(film,sc,pn,i//2+1),page,[1,92])
print(film,sc,len(C),'pictures',(len(C)+1)//2,'pages')
