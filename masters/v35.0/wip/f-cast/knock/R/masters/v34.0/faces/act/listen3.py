# listen3.py: ZAVIER'S LISTENING, AND HIS THOUGHTS (24 Dec 2026). 1: something of his moves while the other speaks (an inner brow, a small nod after a stressed word), never a mouth that presses, tucks or draws at its corners ("he keeps having a smirk and smug for no reason": his lips lie as they lie).
#   2: a line he only THINKS is not acted as speech: over it his face has a stretch of the same man's own silence, a still one. 3: and nobody hears a thought: no listener is given a stretch for it
import sys; sys.path.insert(0,'.'); from listen import *
THOUGHT=[k for k in ORDER if NOTE.get(k,{}).get('thought')]; SC=json.load(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/assets/faces-e5c5.json'))['lines']; LIPS=('mouthDimple','mouthPress','mouthSmile'); ONE=('mouthRollLower','mouthRollUpper')
def nods(H,t,st_):
    p=gaussian_filter1d(H[:,0],2); o=[]
    for x in st_:
        q=(t>x+.15)&(t<x+1.05)
        if q.any(): o.append(p[q].max()-p[q][0])
    return float(np.mean(sorted(o)[-3:])) if o else 0.0
def pick(k,dur,st_,end,used,still,n=170):
    C=cand('zavier',dur) or cand('zavier',dur/2) or cand('zavier',4.0); rng=np.random.default_rng(int.from_bytes(k.encode(),'little')%2**32); C=[C[i] for i in rng.permutation(len(C))[:n]]; best=None
    for b in C:
        flip=bool(rng.random()<.5); tk=stretch('zavier',b,dur,flip); X=tk['X']; t=tk['t']; q=(t>=0)&(t<=dur); inn=2.6*(4.6*X['browInnerUp']-2.2*(X['browDownLeft']+X['browDownRight']))[q]; hd=np.hypot(*np.gradient(tk['H'][q][:,:2],axis=0).T)*30; tt=t[q]; lp=sum(.5*(X[n+'Left']+X[n+'Right'])[q] for n in LIPS)+sum(X[n][q] for n in ONE); s=2.6*max(0,lp.mean()-.02)+1.0*max(0,np.percentile(lp,95)-.06)+1.5*max(0,(.5*(X['browDownLeft']+X['browDownRight'])[q]).mean()-.16)
        s-=.30*max([1-abs((e[0]-end-.35)/.6) for e in tk['blink']]+[0]); s+=.05*max(0,len([e for e in tk['blink'] if 0<e[0]<dur])-1-dur/2.2); mv=moves(inn,1.0)/dur*10
        if still: s+=.10*max(0,mv-1.6)+.10*max(0,.5-mv)+.06*max(0,hd.mean()*.5-1.2)+.03*max(0,np.percentile(np.abs(tk['H'][q]-np.median(tk['H'][q],0)),95)-3)
        else:
            v=np.abs(np.gradient(savgol_filter(inn,9,2)))*30; go=v/3+hd/12; after=[go[(tt>x+.18)&(tt<x+.75)].mean()-go[(tt>x-.4)&(tt<x+.1)].mean() for x in st_ if ((tt>x-.4)&(tt<x+.1)).any() and ((tt>x+.18)&(tt<x+.75)).any()]
            s+=-.35*min(1,np.mean(sorted(after)[-3:]) if after else 0)+.16*max(0,3.0-mv)-.10*min(3,nods(tk['H'][q],tt,st_))+.10*max(0,1.6-hd.mean()*.5)
        for nn,a,e,fl in used:
            if nn==b[0]: ov=max(0,min(e,b[1]+dur*b[2])-max(a,b[1]))/(dur*b[2]); s+=(.55 if fl==flip else .28)*ov
        if best is None or s<best[0]: best=(s,b,flip)
    s,b,flip=best; used.append((b[0],b[1],b[1]+dur*b[2],flip)); return dict(rec=b[0],at=b[1],speed=b[2],flip=flip,dur=dur,cost=round(float(s),3))
if __name__=='__main__':
    R=json.load(open('out/listen.json')); used=[]; n=m=0
    for k in THOUGHT: R.pop(k,None)
    for k in ORDER:
        if k in THOUGHT:
            if k in SC and SC[k].get('s'): h=pick(k,float(SC[k]['s']['secs']),[],float(SC[k]['s'].get('end',SC[k]['s']['secs'])),used,True); h['f']=[list(x) for x in NOTE.get(k,{}).get('f',[])]; R[k]={'zavier':h}; m+=1
        elif k in R and 'zavier' in R[k]: P=M.ROWS[k]['say']['p'] if k in M.ROWS else []; f=R[k]['zavier']['f']; h=pick(k,R[k]['zavier']['dur'],[p['t'] for p in P if p['stress']==1],P[-1]['t'] if P else R[k]['zavier']['dur'],used,False); h['f']=f; R[k]['zavier']=h; n+=1
    json.dump(R,open('out/listen.json','w')); print(n,'listened to and',m,'thoughts chosen')
