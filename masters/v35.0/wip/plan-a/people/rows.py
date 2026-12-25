# rows.py <folder with <screen>/.../e2c5/page> <out.jpg> <screen> film:from:to ... : the instants of each moment side by side, cut to the picture
import cv2,glob,sys,re,numpy as np
R,O,SC=sys.argv[1:4]; rows=[]
for m in sys.argv[4:]:
    f,a,b=m.split(':'); a,b=float(a),float(b); F=sorted((float(re.findall(r'(\d+\.\d+)\.jpg',p)[0]),p) for p in glob.glob('%s/**/page/%s-%s-*.jpg'%(R,f,SC),recursive=True)); I=[cv2.imread(p) for t,p in F if a-.05<=t<=b+.05][:5]; print(m,len(I))
    if not I: continue
    g=I[0]; H,W=g.shape[:2]; r=np.where(g[:,W//2-60:W//2+60].reshape(H,-1).max(1)>24)[0]; k=0.4 if SC=='phone' else 0.3; rows.append(np.hstack([cv2.resize(i[r[0]:r[-1]+1],None,fx=k,fy=k,interpolation=cv2.INTER_AREA) for i in I]))
w=min(x.shape[1] for x in rows); cv2.imwrite(O,np.vstack([x[:,:w] for x in rows]),[1,88])
