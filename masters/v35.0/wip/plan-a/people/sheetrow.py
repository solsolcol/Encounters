# sheetrow.py <out.jpg> <crop x0,y0,x1,y1> <per row> <files...>: the same piece of each picture at its full points, side by side
import sys,cv2,numpy as np
o,c,n=sys.argv[1],[int(v) for v in sys.argv[2].split(',')],int(sys.argv[3]); F=sys.argv[4:]; I=[cv2.imread(f)[c[1]:c[3],c[0]:c[2]] for f in F]; g=np.full((I[0].shape[0],6,3),255,np.uint8); R=[]
for i in range(0,len(I),n):
    r=I[i:i+n]+[np.full_like(I[0],255)]*(n-len(I[i:i+n])); R.append(np.hstack([x for k,m in enumerate(r) for x in (([g] if k else [])+[m])]))
cv2.imwrite(o,np.vstack(R),[1,88]); print(o.split('/')[-1],np.vstack(R).shape)
