# act4.py: THE BODY OF THE SAME MOMENT, NOT SMOOTHED FLAT, AND THE ARMS WITH IT (H-BODY, 24 Dec 2026). The very stretch whose face a line wears: chest, shoulders and hips as they were, and what both arms did.
#   Until now a whole line was blurred by one measure until no chest in it went faster than 12 degrees a second (his 6), so every stroke in the game had one slow pace ("everything moves at one slow, even pace; Until Dawn's actors hold still, move sharply on one word, then settle": the blind judge).
#   Here only the moment that is too quick is slowed, and only as far as it must be: the still stretches stay still, the strokes keep their moment and most of their speed.
#   out/bodies.json (kept as ../data/e5c5-bodies.json.gz; laid into the game's file by pack4.mjs): { line: { a: rows of 12 at 30 a second, h: { who: rows of 6 } } }: bow, twist, side, left and right shoulder, sway; then each arm's (left, right) elbow bend, upper arm forward, upper arm out, in degrees OVER the arm at rest
import sys,os; sys.path.insert(0,'.'); import bodypart as BP, listen as LI; from act3 import *
from scipy.ndimage import percentile_filter, maximum_filter1d
# a performer's two arms on the same clock as their chest: each elbow's bend, the hand from its shoulder, the upper arm's way, in the chest's own frame, left and right as OURS have them (the body's file and the face's are each other's mirror)
def arms(r):
    if hasattr(r,'arm'): return r.arm
    D=np.load(HERE+'/out/arm/'+r.n+'.npz'); X=D['s'].astype(np.float64); Q=np.load(HERE+'/out/sh/'+r.n+'.npz')['s'].astype(np.float64); F0=np.load(r.f); H=F0['h']; live=int(np.flatnonzero(np.abs(np.diff(H.astype(np.float64),axis=0)).max(1)>0)[-1])+2; X=X[:live]; Q=Q[:live]; fps,lag=clock(r.n,live,len(H)); x=np.clip((r.T-lag)*fps,0,len(X)-1.001); i=x.astype(int); k=(x-i)[:,None]; at=lambda A:A[i]*(1-k)+A[i+1]*k
    O={}
    for sd,c,sh,d in (('L',0,Q[:,3:6],1.0),('R',6,Q[:,:3],-1.0)):
        M=eul(sh); A=M@eul(X[:,c:c+3]); B=A@eul(X[:,c+3:c+6]); e=np.array([d,0,0]); s,u,f=M@e,A@e,B@e; hand=18.05*0*s+26.28*u+22.31*f; O[sd]=dict(flex=at(np.degrees(np.arccos(np.clip((u*f).sum(1),-1,1)))[:,None])[:,0],hand=at(hand*np.array([d,1,1])),u=at(u*np.array([d,1,1])),f=at(f*np.array([d,1,1])))      # (x: outward from their own side; y up; z forward)
    r.arm={'left':O['R'],'right':O['L']}      # (their left is our right: the two files are each other's mirror)
    return r.arm
#            k: of the performer's own chest; BL: how far it may go (bow, twist, side); fast: degrees a second, calm and upset; sh: shoulders; arm: how much of a stroke of theirs, how far (elbow, forward, out), how small a one is left out, how fast
N4={'cheryl':dict(k=.92,BL=np.array([5.0,7.0,3.6]),fast=(27.,36.),sh=1.25,arm=.62,most=np.array([44.,15.,9.]),skip=5.,afast=(130.,170.)),
    'zavier':dict(k=.88,BL=np.array([3.6,4.8,2.4]),fast=(15.,20.),sh=1.0,arm=.42,most=np.array([26.,9.,5.]),skip=9.,afast=(75.,95.)),
    'clerk': dict(k=.70,BL=np.array([3.6,4.8,2.6]),fast=(18.,24.),sh=1.1,arm=.45,most=np.array([28.,9.,5.]),skip=8.,afast=(80.,100.))}
SG4=(0,1.2,2,3,4.2,5.6,7.5,10,14)
def held(X,lim,over=9):                                          # no faster than `lim`, by slowing only the moments that are: each moment by as little as its own neighbourhood needs, one passing into the next
    X=np.asarray(X,float); two=X.ndim==2; X=X if two else X[:,None]; Q=[gaussian_filter1d(X,s,axis=0,mode='nearest') if s else X for s in SG4]; V=[maximum_filter1d(np.sqrt((np.gradient(q,axis=0)**2).sum(1))*30,2*over+1) for q in Q]; j=np.full(len(X),len(SG4)-1)
    for i in range(len(SG4)-1,-1,-1): j=np.where(V[i]<=lim,i,j)
    j=gaussian_filter1d(maximum_filter1d(j,2*over+1).astype(float),over*.6,mode='nearest'); a=np.clip(np.floor(j).astype(int),0,len(SG4)-2); f=j-a; Q=np.stack(Q); n=np.arange(len(X)); Y=Q[a,n]*(1-f)[:,None]+Q[a+1,n]*f[:,None]; return Y if two else Y[:,0]
def body4(who,tk,k=None,fs=(),live=1.0,part=1.0):
    r=rec(tk['rec'],who); q=BP.raw(r); w=N4[who]; t=tk['t']; i=np.clip(tk['src'],0,r.dur-.06)*60; at=lambda A:np.interp(i,np.arange(len(A)),A); fl=bool(tk.get('flip')); m=np.array([1,-1,-1]) if fl else np.ones(3); hot=bool({x for x,l in fs}&{'frightened','terrified','near tears','hurt'})
    C=np.stack([at(q['C'][:,c]) for c in range(3)],1)*m; S=np.stack([at(q['S'][:,c]) for c in range(2)],1); P=at(q['P'])*m[1]
    if fl: S=S[:,::-1]
    in_=(t>=-.2)&(t<=t[-1]-.8); C=C-np.median(C[in_],0); S=S-np.percentile(S[in_],35,axis=0); L=w['BL']; C=held(C*w['k']*live*part,w['fast'][hot]); C=L*np.tanh(C/L)
    S=S*w['sh']*live*part; S=np.where(S>0,4.2*np.tanh(S/4.2),2.0*np.tanh(S/2.0)); S=held(S,14.); P=3.4*np.tanh((P-np.median(P[in_]))*BP.BODY[who]['sway']*2*live/3.4); P=held(P,7.)
    show={'cheryl':1.0,'zavier':.6,'clerk':.7}[who]; b=BP.breath(t,BP.pauses(k,0)) if k else np.zeros(len(t)); O=np.zeros((len(t),12)); O[:,:3]=C; O[:,3:5]=S; O[:,5]=P
    O[:,0]-=.9*b*show; O[:,3]+=1.7*b*show; O[:,4]+=1.7*b*show      # (air taken before the words: the shoulders up by 1.7 degrees, their own three quarters mark, and down through the line)
    if k:                                                        # AND LET GO WHEN IT IS SAID: the shoulders sink under their rest as the last of the air goes, and come back
        end=float(SCORE.get(k,{}).get('s',{}).get('end') or tk['dur0']); u=(t-end-.05)/2.6; O[:,3:5]-=(1.1*show*((u>0)&(u<1))*np.sin(np.pi*np.clip(u,0,1)**.62)**2)[:,None]
    a=arms(r); z=slice(0,len(r.T)); 
    for j,sd in enumerate(('left','right')):
        g=a[('right' if sd=='left' else 'left') if fl else sd]; e=at(g['flex']); up=at(g['hand'][:,1]); u=np.stack([at(g['u'][:,c]) for c in range(3)],1); fw=np.degrees(np.arctan2(u[:,2],np.maximum(.25,-u[:,1]))); ou=np.degrees(np.arcsin(np.clip(u[:,0],-1,1))); n=133      # (their own rest over four and a half seconds round: what a hand does above it is a stroke)
        lo=lambda x,p:gaussian_filter1d(percentile_filter(gaussian_filter1d(x,3,mode='nearest'),p,size=n,mode='nearest'),18,mode='nearest'); de=np.maximum(0,np.maximum(e-lo(e,22),1.25*(up-lo(up,22)))-w['skip']); df=fw-lo(fw,45); do=ou-lo(ou,45); M_=w['most']; g_=w['arm']*live*part
        E=np.stack([M_[0]*np.tanh(de*g_/M_[0]),M_[1]*np.tanh(df*g_*.7/M_[1]),np.where(do>0,M_[2]*np.tanh(do*g_*.6/M_[2]),0)],1); O[:,6+3*j:9+3*j]=held(gaussian_filter1d(E,1.6,axis=0,mode='nearest'),w['afast'][hot],7)
    f=BP.st((t-t[0])/.5)*BP.st((t[-1]-t)/.7); O[:,6:]*=f[:,None]; return O
def said(k,m):
    who=OF[k[:2]]; fs=NOTE.get(k,{}).get('f',[]); ff={x for x,l in fs}; hot=bool(ff&{'frightened','terrified','near tears','hurt'}); tk=movement(who,m,m['dur'],1.1,1.4,hk=1.6 if hot else 1.0); tk['dur0']=m['dur']; live=(1.25 if hot else 1.0)*EASE.get(k,1)
    if 'possessed' in ff: live=.25
    nod_,turn_,lean_=beats(k,who,tk['t']); O=body4(who,tk,k,fs,live); O[:,0]+=1.5*lean_*(.25 if 'possessed' in ff else 1); return np.round(O,1),tk
def heard4(k,who,h):
    tk=LI.stretch(who,(h['rec'],h['at'],h['speed']),h['dur'],h['flip'],.9,1.2); return np.round(body4(who,tk,None,[tuple(x) for x in h['f']],1.0)[:,:6],1),tk
if __name__=='__main__':
    C={**json.load(open('out/ch2.json')),**json.load(open('out/zv2.json')),**json.load(open('out/ck2.json'))}; L=json.load(open('out/listen.json')); R={}; stat={}
    for k,m in C.items():
        if NOTE.get(k,{}).get('thought'): continue
        O,tk=said(k,m); R[k]={'a':O.tolist(),'h':{}}; stat.setdefault(OF[k[:2]],[]).append(O)
    for k,q in L.items():
        for w,h in q.items(): R.setdefault(k,{'a':None,'h':{}})['h'][w]=heard4(k,w,h)[0].tolist()
    json.dump(R,open('out/bodies.json','w'),separators=(',',':'))
    J=json.load(open('out/acts.json'))
    for who,B in stat.items():
        old=[np.array(J[k]['a']['body']) for k in R if R[k]['a'] and OF[k[:2]]==who and J[k]['a'].get('body')]
        for nm,Z in (('was',old),('now',B)):
            v=np.concatenate([np.sqrt((np.gradient(z[:,:3],axis=0)**2).sum(1))*30 for z in Z]); r=np.concatenate([z[:,:3] for z in Z]); print('%-7s %s chest deg/s %s  goes (5..95) bow %s twist %s side %s; over 12 deg/s %.0f %% of the time'%(who,nm,np.round(np.percentile(v,[25,50,90,98]),1),*[np.round(np.percentile(r[:,j],[5,95]),1) for j in range(3)],100*(v>12).mean()))
        a=np.concatenate([z[:,6:] for z in B]); av=np.concatenate([np.abs(np.gradient(z[:,6:],axis=0))*30 for z in B]); print('        arms: elbows over rest %s | forward %s | out %s | fastest elbow %s deg/s'%tuple(np.round(np.percentile(x,[50,75,90,98]),1) for x in (a[:,[0,3]],a[:,[1,4]],a[:,[2,5]],av[:,[0,3]])))
