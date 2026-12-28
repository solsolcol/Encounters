# mkjudge.py <seed> <out folder> <pairs folder> "<name>:<t>,<t>[,same]" ...: a judge's folder: each pair two or three moments; phone side by side, desktop one above the other, each at its full size; sides by a coin a pair, the key outside the folder. ",same": the same picture twice over (a control)
import sys,os,json,random,cv2,numpy as np
seed,out,P=int(sys.argv[1]),sys.argv[2],sys.argv[3]; os.makedirs(out,exist_ok=True); R=random.Random(seed); K={}
def lab(im,t,x,y): cv2.putText(im,t,(x,y),0,1.1,(255,255,255),2,cv2.LINE_AA)
for j,q in enumerate(sys.argv[4:],1):
    name,ts=q.split(':'); ts=ts.split(','); same='same' in ts; ts=[t for t in ts if t!='same']; swap=R.random()<.5; K['%02d'%j]={'moment':name+' '+' '.join(ts),'X':'after' if swap else 'before','Y':'before' if swap else 'after'}
    if same: K['%02d'%j]={'moment':name+' '+' '.join(ts),'X':'before','Y':'before','control':True}
    for i,t in enumerate(ts,1):
        im=cv2.imread('%s/%s-%s.jpg'%(P,name,t)); assert im is not None,(name,t); h,w=im.shape[:2]; ph=w>1300; a,b=(im[:,:780],im[:,792:]) if ph else (im[:720],im[732:])
        if same: b=a.copy()
        x,y=(b,a) if swap and not same else (a,b)
        if ph: o=np.full((h,w,3),128,np.uint8); o[:,:780]=x; o[:,792:]=y; lab(o,'X',30,70); lab(o,'Y',822,70)
        else: o=np.full((h,w,3),128,np.uint8); o[:720]=x; o[732:]=y; lab(o,'X',24,48); lab(o,'Y',24,780)
        cv2.imwrite('%s/%02d-%d.jpg'%(out,j,i),o,[1,94])
json.dump(K,open(out.rstrip('/')+'.key.json','w'),indent=1); print(json.dumps(K)[:1500])
