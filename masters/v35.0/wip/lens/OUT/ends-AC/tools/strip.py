# strip.py <board folder> <phone|desk> <out.jpg> <first shot> <last shot> [height]: a shot a row pair: three pictures each, inside the film's bars, no words
import json,sys,os,cv2,numpy as np
D,K,O,a,b=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]); H=int(sys.argv[6]) if len(sys.argv)>6 else (620 if K=='phone' else 300); B=json.load(open(D+'/board.json')); P=[p for p in B[K]['pics'] if a<=p['i']<=b]; R={}
for p in P:
    im=cv2.imread(os.path.join(D,p['file'])); h,w=im.shape[:2]; bar=p.get('bars') or 0; t=int(h*0.111) if K=='phone' else int(h*0.111)
    im=im[t:h-t]; s=H/im.shape[0]; im=cv2.resize(im,(int(im.shape[1]*s),H),interpolation=cv2.INTER_AREA); cv2.putText(im,'%d.%d  %.1fs'%(p['i'],p['n'],p['t']),(6,18),cv2.FONT_HERSHEY_SIMPLEX,0.5,(255,255,255),1,cv2.LINE_AA); R.setdefault(p['i'],[]).append(im)
W=max(sum(i.shape[1]+4 for i in L) for L in R.values()); cols=2 if K=='phone' else 1; rows=[]
for i in sorted(R):
    r=np.hstack([np.hstack([x,np.full((H,4,3),20,np.uint8)]) for x in R[i]]); r=np.hstack([r,np.full((H,W-r.shape[1],3),60,np.uint8)]); rows.append(r)
if cols==2:
    if len(rows)%2: rows.append(np.full_like(rows[0],60))
    rows=[np.hstack([rows[i],np.full((H,18,3),0,np.uint8),rows[i+1]]) for i in range(0,len(rows),2)]
cv2.imwrite(O,np.vstack([np.vstack([r,np.full((8,r.shape[1],3),0,np.uint8)]) for r in rows]),[1,88]); print(O,rows[0].shape,len(rows))
