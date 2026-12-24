# perform.py: ONE STRETCH OF ONE PERSON MADE OURS: the face (all but the lips' own work), the blinks, the head, on our line's clock from `pre` seconds before it to `post` after
import sys; sys.path.insert(0,'.'); from lib import *; import person as PS
ACT=['browInnerUp','browDownLeft','browDownRight','browOuterUpLeft','browOuterUpRight','eyeSquintLeft','eyeSquintRight','eyeWideLeft','eyeWideRight','cheekSquintLeft','cheekSquintRight','noseSneerLeft','noseSneerRight','mouthSmileLeft','mouthSmileRight','mouthFrownLeft','mouthFrownRight','mouthDimpleLeft','mouthDimpleRight','mouthPressLeft','mouthPressRight','mouthStretchLeft','mouthStretchRight','mouthRollLower','mouthRollUpper','mouthShrugLower','mouthShrugUpper','mouthLeft','mouthRight','jawForward','jawLeft','jawRight','cheekPuff']
FAR=dict(browInnerUp=.90,browDown=.85,browOuterUp=.85,eyeSquint=.75,eyeWide=.60,cheekSquint=.65,noseSneer=.35,mouthSmile=.80,mouthFrown=.60,mouthDimple=.50,mouthPress=.50,mouthStretch=.45,mouthRollLower=.50,mouthRollUpper=.40,mouthShrugLower=.50,mouthShrugUpper=.35,mouthLeft=.30,mouthRight=.30,jawForward=.30,jawLeft=.30,jawRight=.30,cheekPuff=.30)
MOST=dict(browDown=2.0,noseSneer=0.9,mouthStretch=1.0,jawForward=1.0,eyeSquint=1.6,mouthPress=2.2,mouthFrown=2.2,mouthLeft=1.5,mouthRight=1.5,jawLeft=1.5,jawRight=1.5,cheekPuff=1.5,mouthRollLower=1.2)
side=lambda n:re.sub('(Left|Right)$','',n) if not re.match('(mouth|jaw)(Left|Right)$',n) else n
_R={}
def rec(n):
    if n not in _R:
        r=Rec(HERE+'/beat/%s.npz'%n); W,ev,ok=PS.clean(r); r.CW=W; r.ev=ev; down=r.lr('eyeLookDown'); up=r.lr('eyeLookUp'); plain='_1_' in n or int(n.split('_')[3])<65; P=json.load(open(HERE+'/person-%s.json'%'_'.join(n.split('_')[:2]))); r.P=P; r.Q={}
        for a in ACT:
            x=W[:,r.names.index(a)].copy(); g=P['o'][a].get('gaze')
            if g: x-=g[0]*down+g[1]*up
            x=gaussian_filter1d(x,2.0 if not a.startswith('mouth') and not a.startswith('jaw') else 2.6); rest=float(np.percentile(x[::3],22)) if plain else P['o'][a]['rest']; far=P['o'][a]['far']-P['o'][a]['rest']; s=side(a); k=min(FAR[s]/max(far,1e-3),MOST.get(s,1.6)); r.Q[a]=(x-rest)*k
        _R[n]=r
        if len(_R)>14: _R.pop(next(iter(_R)))
    return _R[n]
def soft(x,T): return np.where(x<=0,0,T*(1-np.exp(-np.maximum(x,0)/T)))
def take(b,dur,pre=0.7,post=1.0,hz=30,head=0.7):                 # b: a match (rec, flow at 30 a second over the line)
    r=rec(b['rec']); fl=np.array(b['flow']); t=np.arange(-int(pre*hz),int((dur+post)*hz)+1)/hz; tf=np.arange(len(fl))/30; u=np.interp(t,tf,fl); u=np.where(t<0,fl[0]+t,u); u=np.where(t>tf[-1],fl[-1]+(t-tf[-1]),u); u=np.clip(u,0,r.dur-0.05); i=u*60
    X={a:np.interp(i,np.arange(len(r.Q[a])),r.Q[a]) for a in ACT}
    for a in ACT: X[a]=soft(X[a],1.15*FAR[side(a)])
    bl=[]
    for e in r.ev:
        if u[0]<e[0]<u[-1] and e[1]>0.42: q=float(np.interp(e[0],u,t)); bl.append((q,e[1],e[2],e[3])) if not bl or q-bl[-1][0]>0.75 else None
    H=np.zeros((len(t),3))
    if r.H is not None:
        for c in range(3): h=gaussian_filter1d(r.H[:,c].astype(float),4); H[:,c]=np.interp(i,np.arange(len(h)),h)
        in_=(t>=0)&(t<=dur); H-=np.median(H[in_],0); L=np.array([5.0,7.0,4.0]); H=L*np.tanh(H*head/L)
    return dict(t=t,X=X,blink=bl,H=H,src=u,rec=b['rec'])
def lid(d):                                                      # the engine's own blink (src/faces/mix.mjs lid)
    st=lambda x:np.where(x<=0,0,np.where(x>=1,1,x*x*x*(x*(x*6-15)+10))); d=np.asarray(d,float); a=st(d/0.066); e=d-0.122; b=0.42*(1-st(e/0.20))+0.58*(1-st(e/0.52)); return np.where(d<=0,0,np.where(d<0.066,a,np.where(d<0.122,1,np.where(e/0.52>=1,0,b))))
