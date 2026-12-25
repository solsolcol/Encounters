# act4.py: THE BODY OF THE SAME MOMENT, NOT SMOOTHED FLAT (H-BODY, 24 Dec 2026). The very stretch whose face a line wears: chest, shoulders and hips as they were. (What both arms did was laid too, and is out: 25 Dec 2026, a hand came palm forward with it. Our people's arms are their takes' own.)
#   Until now a whole line was blurred by one measure until no chest in it went faster than 12 degrees a second (his 6), so every stroke in the game had one slow pace ("everything moves at one slow, even pace; Until Dawn's actors hold still, move sharply on one word, then settle": the blind judge).
#   Here only the moment that is too quick is slowed, and only as far as it must be: the still stretches stay still, the strokes keep their moment and most of their speed.
#   out/bodies.json (kept as ../data/e5c5-bodies.json.gz; laid into the game's file by pack4.mjs): { line: { a: rows of 6 at 30 a second, h: { who: rows of 6 } } }: bow, twist, side, left and right shoulder, sway
import sys,os; sys.path.insert(0,'.'); import bodypart as BP, listen as LI; from act3 import *
from scipy.ndimage import maximum_filter1d
#            k: of the performer's own chest; BL: how far it may go (bow, twist, side); fast: degrees a second, calm and upset; sh: shoulders
N4={'cheryl':dict(k=.92,BL=np.array([5.0,7.0,3.6]),fast=(27.,36.),sh=1.25),
    'zavier':dict(k=.88,BL=np.array([3.6,4.8,2.4]),fast=(15.,20.),sh=1.0),
    'clerk': dict(k=.70,BL=np.array([3.6,4.8,2.6]),fast=(18.,24.),sh=1.1)}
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
    show={'cheryl':1.0,'zavier':.6,'clerk':.7}[who]; b=BP.breath(t,BP.pauses(k,0)) if k else np.zeros(len(t)); O=np.zeros((len(t),6)); O[:,:3]=C; O[:,3:5]=S; O[:,5]=P
    O[:,0]-=.9*b*show; O[:,3]+=1.7*b*show; O[:,4]+=1.7*b*show      # (air taken before the words: the shoulders up by 1.7 degrees, their own three quarters mark, and down through the line)
    if k:                                                        # AND LET GO WHEN IT IS SAID: the shoulders sink under their rest as the last of the air goes, and come back
        end=float(SCORE.get(k,{}).get('s',{}).get('end') or tk['dur0']); u=(t-end-.05)/2.6; O[:,3:5]-=(1.1*show*((u>0)&(u<1))*np.sin(np.pi*np.clip(u,0,1)**.62)**2)[:,None]
    return O
def said(k,m):
    who=OF[k[:2]]; fs=NOTE.get(k,{}).get('f',[]); ff={x for x,l in fs}; hot=bool(ff&{'frightened','terrified','near tears','hurt'}); tk=movement(who,m,m['dur'],1.1,1.4,hk=1.6 if hot else 1.0); tk['dur0']=m['dur']; live=(1.25 if hot else 1.0)*EASE.get(k,1)
    if 'possessed' in ff: live=.25
    nod_,turn_,lean_=beats(k,who,tk['t']); O=body4(who,tk,k,fs,live); O[:,0]+=1.5*lean_*(.25 if 'possessed' in ff else 1); return np.round(O,1),tk
def heard4(k,who,h):
    tk=LI.stretch(who,(h['rec'],h['at'],h['speed']),h['dur'],h['flip'],.9,1.2); return np.round(body4(who,tk,None,[tuple(x) for x in h['f']],1.0),1),tk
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
