# act3.py: EVERY LINE OF THE FINALE, SAID AND LISTENED TO, ON THE SHIPPED HEADS: performances as the engine reads them (acts.json), and our lips' rows with the mouth held as the story has it (rows3.json)
import sys; sys.path.insert(0,'.'); from act2 import *; import shipped as SH, listen as LI
ACT3=list(ACT); PL=('browInnerUp browDownLeft browDownRight browOuterUpLeft browOuterUpRight eyeSquintLeft eyeSquintRight eyeWideLeft eyeWideRight cheekSquintLeft cheekSquintRight noseSneerLeft noseSneerRight mouthSmileLeft mouthSmileRight mouthFrownLeft mouthFrownRight mouthDimpleLeft mouthDimpleRight mouthPressLeft mouthPressRight mouthStretchLeft mouthStretchRight mouthRollLower mouthRollUpper mouthShrugLower mouthShrugUpper nostrilWideLeft nostrilWideRight').split(' ')
HD_={w:SH.Head(w) for w in WHO}; REST={'cheryl':{'mouthFrown':.42},'zavier':{},'clerk':{}}; GLAD={'polite','relieved','amused'}; SAD={'near tears','hurt','ashamed','concerned'}; FEAR={'frightened','terrified','uneasy','sick'}
UPC={'polite':2.2,'relieved':2.2,'amused':3.6}; DNC={'near tears':-1.9,'hurt':-1.5,'terrified':-1.5,'frightened':-1.2,'ashamed':-.8,'concerned':-.7,'uneasy':-.8,'sick':-1.1,'doubtful':-.4,'tired':-.4,'puzzled':-.3,'calm':-.2,'pensive':-.3,'reverent':-.2,'disbelieving':-.2,'possessed':-.2}      # how high a mouth's corners may stand over their own rest, mm
def mv(who,n,mark,ax): h=HD_[who]; return h.D[h.names.index(n),mark,ax]
def eye(who): h=HD_[who]; return .5*(h.rest[159,1]-h.rest[145,1]+h.rest[386,1]-h.rest[374,1])
def upper(who,X,V,t,fs):                                         # brows, lids, cheeks, nose: their movement over the posture, the eyes held open
    ff={x for x,l in fs}; low=.32 if ff&SAD else .45 if ff&FEAR else 1.0; O={}
    for n in PL:
        y=X.get(n,0)*np.ones(len(t))*(low if n.startswith('browOuterUp') else 1); O[n]=np.maximum(0,soft(np.maximum(0,y+V.get(n,0)),MAX.get(side(n),1.0)))
    g=eye(who); fl=.90 if 'near tears' in ff else .95
    for s in('Left','Right'): O['eyeWide'+s]=np.minimum(.95,O['eyeWide'+s]+LIFT[who])
    for s in('Left','Right'):                                    # outside a blink never under nine tenths of their own opening, by the drive's own sums (head.mjs: a squint brings the upper lid down a fifth of a blink, a knit brow a little, a raised lid stays up)
        sq,ch,wi,bd=O['eyeSquint'+s],O['cheekSquint'+s],O['eyeWide'+s],O['browDown'+s]
        def op(f): b=(.20*sq*f+.06*bd)*(1-wi)**2; return 1-b+(2.2*wi*(1-b)-2.4*sq*f-1.05*ch*f)/g
        for f in np.linspace(1,0,11):
            o=op(f); 
            if f==1: K=np.where(o>=fl,1.0,0.0); done=o>=fl
            else: K=np.where(~done&(o>=fl),f,K); done|=o>=fl
        K=gaussian_filter1d(K,2.5); O['eyeSquint'+s]=sq*K; O['cheekSquint'+s]=ch*(.4+.6*K); lack=np.maximum(0,fl-op(K)); O['eyeWide'+s]=np.minimum(.9,wi+gaussian_filter1d(lack,2)*g/2.2)
    return O
SIX=['browInnerUp','browDown','browOuterUp','eyeSquint','cheekSquint','mouthFrown']
def turns(x):                                                    # how often it turns back on itself by a twenty-fifth of its way or more: the motion check's own count
    e=x[0]; d=0; n=0
    for v in x:
        if d>=0 and v>e: e=v; d=1
        elif d<=0 and v<e: e=v; d=-1
        elif abs(v-e)>.04: n+=1; e=v; d=-d or 1
    return n
def plain(x,d):                                                  # THE SMALL WAVERINGS TAKEN OUT, THE REAL MOVES LEFT AS THEY WERE: every coming and going smaller than `d` is made one plain way up or down; a move that is larger keeps its height, its moment and its speed
    x=np.asarray(x,float); n=len(x); E=[0]; 
    for i in range(1,n-1):
        if (x[i]-x[i-1])*(x[i+1]-x[i])<0 or (x[i]!=x[i-1] and x[i+1]==x[i]): E.append(i)
    E.append(n-1)
    while len(E)>2:
        r=[abs(x[E[i+1]]-x[E[i]]) for i in range(len(E)-1)]; i=int(np.argmin(r))
        if r[i]>=d: break
        if i==0: E.pop(1) if len(E)>2 else None
        elif i==len(r)-1: E.pop(-2)
        else: del E[i:i+2]
    y=x.copy()
    for a,c in zip(E[:-1],E[1:]):
        q=x[a:c+1]; up=q[-1]>=q[0]; lo,hi=min(q[0],q[-1]),max(q[0],q[-1]); q=np.clip(q,lo,hi); f=np.maximum.accumulate(q) if up else np.minimum.accumulate(q); g=(np.minimum.accumulate(q[::-1]) if up else np.maximum.accumulate(q[::-1]))[::-1]; y[a:c+1]=.5*(f+g)
    return y
def calm(O,most=19,fast=1.15):                                   # NOTHING FIDGETS AND NOTHING IS THROWN (his word on build 175: "overly twitchy"; tools/filmcheck's limits: 30 turns in ten seconds, one and a half of its whole way a second)
    m=lambda P,n:P[n] if n in P else .5*(P[n+'Left']+P[n+'Right']); T=max(len(O['browInnerUp'])/30,4)/10; c=v=0; P=O
    for db,dl in ((.06,.15),(.06,.22),(.07,.28),(.085,.32),(.10,.34),(.12,.36),(.15,.38),(.18,.4)):      # (the lower lids, the cheeks and the corners give up their waverings first: a brow is what is read)
        P={n:gaussian_filter1d(plain(x,db if n.startswith('brow') else dl if n.startswith(('eyeSquint','cheek','mouthFrown')) else .06),1.6,mode='nearest') for n,x in O.items()}; c=sum(turns(m(P,n)) for n in SIX)/T; d=db
        if c<=most: break
    for sg in (0,1.2,1.8,2.4,3.0,3.8,4.6,5.5,7):
        Q={n:(gaussian_filter1d(x,sg,mode='nearest') if sg else x) for n,x in P.items()}; v=max(float(np.abs(np.gradient(m(Q,n))).max())*30 for n in SIX)
        if v<=fast: break
    return Q,sg+100*d,c,v
def lips(k,who,O,t,fs):                                          # OUR LIPS, FROM THE WORDS: half the width and a third of the smile where nobody is glad, the lower lip half as far down (the jaw takes it over), the corners where the line has them
    R_=M.ROWS[k]; N=R_['names']; j={n:i for i,n in enumerate(N)}; w=np.array(R_['w'],float); ff=[x for x,l in fs] or ['calm']; glad=bool(set(ff)&GLAD); gap=np.array(R_['gap'],float); tl=np.arange(len(w))/R_['rate']
    for s in('Left','Right'):
        q=w[:,j['mouthSmile'+s]].copy()
        if glad: w[:,j['mouthSmile'+s]]=q*.6; w[:,j['mouthStretch'+s]]*=.7
        else: w[:,j['mouthSmile'+s]]=q*.10; w[:,j['mouthStretch'+s]]=np.minimum(1,w[:,j['mouthStretch'+s]]+.6*q)*.5; w[:,j['cheekSquint'+s]]*=.4
        w[:,j['mouthDimple'+s]]*=.8 if glad else .5
    lo=.5*(w[:,j['mouthLowerDownLeft']]+w[:,j['mouthLowerDownRight']]); g=EFF.get(k,{}).get('gain',1.0)*OPEN[who]*(1.1 if 'terrified' in ff else 1); shut=np.clip(1-gap/3.0,0,1); go=1+(g-1)*(1-shut)
    for s in('Left','Right'): w[:,j['mouthLowerDown'+s]]*=.5; w[:,j['mouthUpperUp'+s]]=np.minimum(.8,w[:,j['mouthUpperUp'+s]]*go*1.4)
    w[:,j['jawOpen']]=np.minimum(.8,(w[:,j['jawOpen']]+.20*lo)*go); gap=gap*go
    for n in('mouthFrownLeft','mouthFrownRight'): w[:,j[n]]=gaussian_filter1d(w[:,j[n]],7.0,mode='nearest')*.4      # (the words' own track flicks a corner down in a tenth of a second)
    # the corners, measured with what the performance has the mouth do beside the lips
    lim=float(np.mean([UPC.get(x,DNC.get(x,-.4)) for x in ff[:2]])); hi=float(np.mean([UPC.get(x,.6) for x in ff[:2]]))
    for s,mk in(('Left',291),('Right',61)):
        y=np.zeros(len(w))
        for n in('mouthSmile','mouthFrown','mouthStretch','mouthDimple','mouthUpperUp','mouthPress','cheekSquint','noseSneer'):
            a=mv(who,n+s,mk,1); y+=a*w[:,j[n+s]]
            if n+s in O: y+=a*np.interp(tl,t,O[n+s])*(1 if n in('mouthSmile','mouthFrown','mouthDimple') else .1 if n.startswith('mouth') else .8)
        over=np.maximum(0,y-lim); a=np.minimum(gaussian_filter1d(over,2.5)/10.4,w[:,j['mouthSmile'+s]]*.95); w[:,j['mouthSmile'+s]]-=a; rest=np.interp(t,tl,over-a*10.4,left=float((over-a*10.4)[:6].mean()),right=float((over-a*10.4)[-6:].mean())); rest=gaussian_filter1d(np.maximum(0,rest),9.0,mode='nearest')      # (the corners are drawn down by the performance itself, slowly: never by the voice, which comes and goes in a sixth of a second)
        c=np.minimum(rest/10.4,O['mouthSmile'+s]*.95); O['mouthSmile'+s]=O['mouthSmile'+s]-c; O['mouthFrown'+s]=np.minimum(.55,O['mouthFrown'+s]+np.minimum(.34,(rest-c*10.4)/4.2))
    return dict(names=N,rate=R_['rate'],w=np.round(w,4).tolist(),gap=np.round(gap,3).tolist())
HEAR={'cheryl':1.25,'zavier':1.8,'clerk':1.2}      # (a listener moves less than a talker by nature; his silences are quiet ones, so they are let through nearly whole)
LIFT={'cheryl':.10,'zavier':.05,'clerk':.08}      # (her eyes stand a little more open than at rest while she is awake to something: 'always half closed')
OPEN={'cheryl':1.22,'zavier':1.10,'clerk':1.10}
def pack(t,O,H,bl,pre): return dict(pre=pre,rate=30,v=[[round(float(O[n][i]),4) for n in PL] for i in range(len(t))],head=[[round(float(x),2) for x in(h[1],h[0],h[2])] for h in H],blink=[round(float(e[0])-.066,3) for e in bl])
def speak(k,m,pre=1.1,post=1.4):
    who=OF[k[:2]]; fs=NOTE.get(k,{}).get('f',[]); ff={x for x,l in fs}; hot=bool(ff&{'frightened','terrified','near tears','hurt'}); tk=movement(who,m,m['dur'],pre,post,hk=1.6 if hot else 1.0); t=tk['t']; V=felt(k,t,who); 
    if 'terrified' in ff: V={n:x*1.18 for n,x in V.items()}
    if k=='ch55m8': V={n:np.minimum(1,x*1.35) for n,x in V.items()}; V['mouthStretchLeft']=V['mouthStretchRight']=.55*np.ones(len(t)); V['noseSneerLeft']=V['noseSneerRight']=.12*np.ones(len(t))
    if ff&FEAR:                                                  # (a frightened person holds the blink: one in three seconds at most, in terror one in five)
        gap_=5.0 if 'terrified' in ff else 2.8; B=[]
        for e in tk['blink']:
            if not B or e[0]-B[-1][0]>gap_: B.append(e)
        tk['blink']=B
    if hot: tk['X']={a:x*1.3 for a,x in tk['X'].items()}      # (fear and grief work a face harder than talk does)
    if 'possessed' in ff: tk['X']={a:x*.35 for a,x in tk['X'].items()}; tk['H']=tk['H']*.3
    O=upper(who,tk['X'],V,t,fs); O,sg,c,v=calm(O); SG.append((k,sg,c,v)); L=lips(k,who,O,t,fs) if k in M.ROWS else None; return pack(t,O,tk['H'],tk['blink'],pre),L,tk
SG=[]
def heard(k,who,h,pre=.9,post=1.2):
    tk=LI.stretch(who,(h['rec'],h['at'],h['speed']),h['dur'],h['flip'],pre,post); t=tk['t']; tk['X']={a:x*HEAR[who]*(1.7 if re.match('mouth(Press|Roll|Shrug|Dimple|Frown)',a) else 1) for a,x in tk['X'].items()}; fs=[tuple(x) for x in h['f']]; V=posture(fs,who); O=upper(who,tk['X'],V,t,fs); lim=float(np.mean([UPC.get(x,DNC.get(x,-.3)) for x in ([x for x,l in fs] or ['calm'])[:2]]))
    for s,mk in(('Left',291),('Right',61)):                      # (a listener who is not glad does not smile either)
        y=sum(mv(who,n+s,mk,1)*O[n+s] for n in('mouthSmile','mouthFrown','mouthStretch','mouthDimple','mouthPress','cheekSquint')); over=gaussian_filter1d(np.maximum(0,y-max(lim,-1.0)),2); a=np.minimum(over/10.4,O['mouthSmile'+s]*.95); O['mouthSmile'+s]=O['mouthSmile'+s]-a; O['mouthFrown'+s]=np.minimum(.6,O['mouthFrown'+s]+(over-a*10.4)/4.2)
    O,sg,c,v=calm(O,14); return pack(t,O,tk['H']*.8,tk['blink'],pre)
if __name__=='__main__':
    A={}; RW={}; C={**json.load(open('out/ch2.json')),**json.load(open('out/zv2.json')),**json.load(open('out/ck2.json'))}; H=json.load(open('out/listen.json')) if os.path.exists('out/listen.json') else {}
    for k,m in C.items(): a,r,tk=speak(k,m); A[k]=dict(a=a,h={}); RW[k]=r
    for k,q in H.items():
        for w,h in q.items(): A.setdefault(k,dict(a=None,h={}))['h'][w]=heard(k,w,h)
    q=np.array([x[1:] for x in SG]); q[:,0],D_=q[:,0]%1 if False else q[:,0]-100*np.floor(q[:,0]*0),np.floor(q[:,0]) ; print('worked over: middle %.1f, most %.1f; turns in ten seconds %.0f middle, %.0f most; fastest %.2f'%(np.median(q[:,0]),q[:,0].max(),np.median(q[:,1]),q[:,1].max(),q[:,2].max()))
    json.dump(A,open('out/acts.json','w')); json.dump(RW,open('out/rows3.json','w')); print(len(C),'lines said,',sum(len(q['h']) for q in A.values()),'listened to')
