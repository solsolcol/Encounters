"""tools/place/plain.py <pictures of every place turned right round in> <out.jpg> · WHERE TURNING ROUND SHOWS ONE PLAIN COLOUR (31 Dec 2026, Chad's R390: "Why are there so many screenshots just showing plain colour all over"): the share of each picture (above where his hand may stand) in which nothing changes over a hand's breadth; the plainest first, with a sheet of them. What stands above 0.75 and can be stood before is given something real to look at"""
import cv2,glob,numpy as np,os,sys
# which looks round are one plain colour: the share of the picture (above where a hand may stand) where nothing changes over a hand's breadth
L=[]
for f in sorted(glob.glob(sys.argv[1]+'/*-phone-*.jpg')):
    a=cv2.imread(f); 
    if a is None: continue
    a=cv2.resize(a,(195,422),interpolation=cv2.INTER_AREA); g=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(np.float32); top=g[:290]; m=cv2.blur(top,(9,9)); s=np.sqrt(np.maximum(cv2.blur(top*top,(9,9))-m*m,0)).sum(-1); big=cv2.blur(top,(61,61)); far=np.abs(m-big).sum(-1); L.append((float(((s<2.6)&(far<7)).mean()),f))
L.sort(reverse=True); T=[]
for v,f in L[:32]: a=cv2.resize(cv2.imread(f),(240,519),interpolation=cv2.INTER_AREA); n=os.path.basename(f).replace('-phase_',' ').replace('-phone-',' ')[:-6]; cv2.putText(a,'%s %.2f'%(n[:24],v),(4,14),0,.42,(0,0,0),3); cv2.putText(a,'%s %.2f'%(n[:24],v),(4,14),0,.42,(0,255,255),1); T.append(a)
cv2.imwrite(sys.argv[2],np.vstack([np.hstack(T[i:i+11]) for i in (0,11)]),[1,88]); print(len(L),[ '%s %.2f'%(os.path.basename(f)[:-6],v) for v,f in L[:46]])
