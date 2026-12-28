# headsheets.py <folder with p-phone,q-phone,p-desk,q-desk> <out> : every near head of every picture, today beside mine, enlarged to 360 high, many on one sheet of full-size cuts
import sys,json,glob,os,cv2,numpy as np
A,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True); NM={'opening':'open','fence':'fence','turn':'turn','ending_A':'endA','ending_B':'endB','ending_C':'endC','ending_D':'endD'}
for s in ('phone','desk'):
    J=json.load(open('who9-%s.json'%s)); C=[]
    for f in sorted(glob.glob(A+'/q-%s/*.jpg'%s)):
        b=os.path.basename(f)[:-4]; film,t=b.rsplit('-',1)
        if film not in NM: continue
        R=J[NM[film]]['R']; o=min(R,key=lambda r:abs(r[0]-float(t)))[1]; q=cv2.imread(f); p=cv2.imread(A+'/p-%s/%s.jpg'%(s,b)); H_,W_=q.shape[:2]
        for n,v in o.items():
            if n=='say': continue
            x,y,h=v[0]*W_,v[1]*H_,v[2]*H_
            if h<(95 if s=='phone' else 80): continue
            e=h*0.62; x0,x1,y0,y1=[int(k) for k in (x-e,x+e,y-0.70*h,y+0.62*h)]; P=[]
            for im in (p,q):
                c=np.zeros((y1-y0,x1-x0,3),np.uint8); a,b_,c_,d=max(0,y0),min(H_,y1),max(0,x0),min(W_,x1)
                if b_<=a or d<=c_: break
                c[a-y0:b_-y0,c_-x0:d-x0]=im[a:b_,c_:d]; k=400/c.shape[0]; P.append(cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC if k>1 else cv2.INTER_AREA))
            if len(P)<2: continue
            I=np.hstack(P); cv2.putText(I,'%s %s %s %d'%(n,film.replace('ending_',''),t,int(h)),(6,18),cv2.FONT_HERSHEY_SIMPLEX,0.55,(0,255,255),1,cv2.LINE_AA); C.append((n,I))
    C.sort(key=lambda c:c[0]); W=max(c[1].shape[1] for c in C); per=8; print(s,len(C),W)
    by={}
    for n,I in C: by.setdefault(n,[]).append(cv2.copyMakeBorder(I,2,2,2,W-I.shape[1]+2,cv2.BORDER_CONSTANT,value=(40,40,40)))
    for n,L in by.items():
        for i in range(0,len(L),per):
            G=L[i:i+per]; 
            while len(G)%2: G.append(np.zeros_like(G[0]))
            cv2.imwrite('%s/%s-%s-%d.png'%(O,s,n,i//per),np.vstack([np.hstack(G[j:j+2]) for j in range(0,len(G),2)]))
