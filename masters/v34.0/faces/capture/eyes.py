# eyes.py: the actor's two eyes, close, with the tracker's lid points drawn on them: does the tracker see the lids where they are?
import numpy as np, cv2
z=np.load('cr-1063_IEO_FEA_HI.npz'); x=z['x']; c=cv2.VideoCapture('../clips/1063_IEO_FEA_HI.flv'); fr=[]
while True:
    ok,f=c.read()
    if not ok: break
    fr.append(f)
rows=[]
for k in (2,11,22,33):
    f=fr[k]; out=[]
    for a,b in ((33,133),(362,263)):
        p=(x[k,a,:2]+x[k,b,:2])/2; w=np.linalg.norm(x[k,a,:2]-x[k,b,:2])*1.7; s=520/w; M=np.array([[s,0,260-p[0]*s],[0,s,170-p[1]*s]]); g=cv2.warpAffine(f,M,(520,340),flags=cv2.INTER_CUBIC); g2=g.copy()
        ids=[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246] if a==33 else [362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398]
        for i in ids: q=M@np.array([x[k,i,0],x[k,i,1],1]); cv2.circle(g2,(int(q[0]),int(q[1])),3,(0,255,255),-1,cv2.LINE_AA)
        up,lo=(159,145) if a==33 else (386,374); ap=np.linalg.norm(x[k,up,:2]-x[k,lo,:2])*s; cv2.putText(g2,'t %.2f lids %.0f px'%(z['t'][k],ap),(8,24),cv2.FONT_HERSHEY_SIMPLEX,0.7,(255,255,255),2,cv2.LINE_AA); out+=[g,g2]
    rows.append(np.hstack(out))
cv2.imwrite('../pics/eyes-1063.png',np.vstack(rows)); print('ok')
