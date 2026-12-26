# four.py <log.d> <seed> : one picture a scene, the versions side by side in a shuffled order, cut to the head at full pixels; the key kept apart
import cv2,os,sys,random,json,glob,numpy as np
C='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/r270/'; rnd=random.Random(int(sys.argv[2])); J=C+'judge5/'; os.makedirs(J,exist_ok=True)
for f in glob.glob(J+'*'): os.remove(f)
V=sys.argv[3].split(',') if len(sys.argv)>3 else ['LIVE','C0','C1','C2']; g=lambda x: cv2.GaussianBlur(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY),(0,0),2); key={}
P=[('hair19','lv','opening-075.00-0','her, in the lift at night (phone)'),('dn','dl','knock-011.90-0','him, at a door in a corridor at night, his eyes shut for a moment (computer)'),('hair19','lv','opening-016.00-0','her, in the back of a taxi at night (phone)'),('hair19','lv','mirror-002.20-0','her, small in the frame, with her reflection, in a hotel room at night (phone)'),('mo','lv','ending_C-147.50-0','her, in the lift hall in the morning, looking down (phone)'),('hair19','lv','knock-011.90-0','him, at a door in a corridor at night, his eyes shut for a moment (phone)'),('hair19','lv','mirror-002.20-1','him, small in the frame, in a hotel room at night (phone)'),('dn','dl','opening-075.00-0','her, in the lift at night (computer)')]; lines=[]
for n,(dn_,dl_,k,t) in enumerate(P,1):
    I={v:cv2.imread(C+'%s.log.d/%s-new.png'%(dl_ if v=='LIVE' else dn_,k)) for v in V}
    if any(x is None for x in I.values()): print('missing',k,[v for v in I if I[v] is None]); continue
    ref=I[V[1] if V[0]=='LIVE' else V[0]]; h,w=ref.shape[:2]; q=0.28; T=g(ref)[int(h*q):int(h*(1-q)),int(w*q):int(w*(1-q))]; off={}
    for v in V:
        im=I[v]
        if im.shape[0]<T.shape[0] or im.shape[1]<T.shape[1]: off[v]=(0,0); continue
        r=cv2.matchTemplate(g(im),T,cv2.TM_CCOEFF_NORMED); _,sc,_,p=cv2.minMaxLoc(r); off[v]=(p[0]-int(w*q),p[1]-int(h*q)); print(k,v,off[v],'%.3f'%sc)
    x0=max(0,max(-o[0] for o in off.values())); y0=max(0,max(-o[1] for o in off.values())); x1=min(I[v].shape[1]-off[v][0] for v in V); y1=min(I[v].shape[0]-off[v][1] for v in V); W,H=x1-x0,y1-y0
    # the head: the middle of the crop, a little up; close ones cut to 700 x 900
    cw,ch=min(W,700),min(H,900); cx,cy=x0+W//2,y0+int(H*(0.5 if H<700 else 0.40)); cx0=max(x0,min(x1-cw,cx-cw//2)); cy0=max(y0,min(y1-ch,cy-ch//2)); S=[]; o=V[:]; rnd.shuffle(o); m=2 if H<700 else 1
    for i,v in enumerate(o,1):
        c=I[v][cy0+off[v][1]:cy0+off[v][1]+ch,cx0+off[v][0]:cx0+off[v][0]+cw].copy(); c=cv2.resize(c,None,fx=m,fy=m,interpolation=cv2.INTER_LANCZOS4) if m>1 else c; cv2.putText(c,str(i),(14,46),cv2.FONT_HERSHEY_SIMPLEX,1.4,(255,255,255),3,cv2.LINE_AA); S.append(c); S.append(np.zeros((c.shape[0],8,3),np.uint8))
    im=np.hstack(S[:-1]); cv2.imwrite(J+'scene%d.png'%n,im); key[n]={'moment':k,'order':o}; lines.append('scene%d.png: %s'%(n,t)); print(im.shape)
json.dump(key,open(C+'judge5-key.json','w')); open(J+'SCENES.txt','w').write('\n'.join(lines))
