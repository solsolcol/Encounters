# listen.py: THE OTHER ONE, WHILE A LINE IS SAID: the same performer's own silences, laid so that a blink falls as the line ends and a brow or the head answers just after a stressed word; one stretch lived in for the whole line, left for right the second time
import sys; sys.path.insert(0,'.'); from strip3 import *; from choose2 import moves; from scipy.signal import savgol_filter
D=json.load(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/masters/v33.0/script/lines.json')); SC_={r['key']:r.get('at') for r in D['lines']}; ORDER=[r['key'] for r in D['lines']]
ALONE={'room','quiet','card','close'}; MIR=lambda n:n.replace('Left','#').replace('Right','Left').replace('#','Right') if n not in('mouthLeft','mouthRight','jawLeft','jawRight') else {'mouthLeft':'mouthRight','mouthRight':'mouthLeft','jawLeft':'jawRight','jawRight':'jawLeft'}[n]
def silences(who,least=2.4):
    p=WHO[who]['rec']; o=[]
    for f in sorted(glob.glob(HERE+'/beat/%s_1_*.npz'%p))+sorted(glob.glob(HERE+'/beat/%s_0_*.npz'%p)):
        n=os.path.basename(f)[:-4]
        if '_0_' in n and int(n.split('_')[3])>=65: continue
        r=rec(n,who); q=~r.talk; q[:20]=False; q[-20:]=False
        for a,e in closed(q,int(least*60)): o.append((n,a/60+.12,e/60-.12))
    return o
def own_mood(k,who):                                             # what the listener feels: the note's own word for them, else what their nearest line in the scene is felt with
    h=NOTE.get(k,{}).get('hear')
    if h and h[0]==who: return h[1]
    i=ORDER.index(k); at=SC_[k]
    for d in range(1,30):
        for j in (i-d,i+d):
            if 0<=j<len(ORDER) and SC_[ORDER[j]]==at and OF.get(ORDER[j][:2])==who: return [(f,l*.8) for f,l in NOTE.get(ORDER[j],{}).get('f',[])]
    return []
def cand(who,dur,step=.4):
    S_=silences(who); o=[]
    for n,a,e in S_:
        r=rec(n,who); L=e-a
        if L<dur*.72: continue
        sp=min(1.0,L/dur) if L<dur+.05 else 1.0                  # (a silence a little short is lived in a little slower, never under three quarters)
        for x in np.arange(a,max(a+.01,e-dur*sp),step): o.append((n,float(x),sp))
    return o
def stretch(who,b,dur,flip,pre=.4,post=.7):
    m=dict(rec=b[0],flow=(b[1]+np.arange(0,dur+1/30,1/30)*b[2]).tolist()); tk=movement(who,m,dur,pre,post)
    if flip: X=tk['X']; tk['X']={a:X[MIR(a)] if MIR(a) in X else X[a] for a in X}; tk['H']=tk['H']*[1,-1,-1]; tk['flip']=True
    return tk
def hear(k,who,used,glad):                                       # the best listening for one line
    dur=float(M.ROWS[k]['w'].__len__()/M.ROWS[k]['rate']) if k in M.ROWS else 3.0; P=M.ROWS[k]['say']['p']; st_=[p['t'] for p in P if p['stress']==1]; end=P[-1]['t'] if P else dur; C=cand(who,dur)
    if not C: # longer than any silence of theirs: two, one passing into the next at a blink
        C=cand(who,dur/2); 
    rng=np.random.default_rng(abs(hash(k))%2**32); C=[C[i] for i in rng.permutation(len(C))[:150]]; best=None
    for b in C:
        for flip in (False,True):
            tk=stretch(who,b,dur,flip); X=tk['X']; t=tk['t']; q=(t>=0)&(t<=dur); sm=.5*(X['mouthSmileLeft']+X['mouthSmileRight'])[q]; inn=(4.6*X['browInnerUp']-2.2*(X['browDownLeft']+X['browDownRight']))[q]; v=np.abs(np.gradient(savgol_filter(inn,9,2)))*30; hd=np.hypot(*np.gradient(tk['H'][q][:,:2],axis=0).T)*30; go=v/3+hd/12; tt=t[q]
            s=0 if glad else 2.2*max(0,sm.mean()-.03)+.8*max(0,np.percentile(sm,95)-.12)
            s-=.30*max([1-abs((e[0]-end-.35)/.6) for e in tk['blink']]+[0])                      # a blink as the line ends
            after=[go[(tt>x+.18)&(tt<x+.75)].mean()-go[(tt>x-.4)&(tt<x+.1)].mean() for x in st_ if ((tt>x-.4)&(tt<x+.1)).any() and ((tt>x+.18)&(tt<x+.75)).any()]; s-=.35*min(1,np.mean(sorted(after)[-3:]) if after else 0)      # something answers a stressed word
            s+=.05*max(0,len([e for e in tk['blink'] if 0<e[0]<dur])-1-dur/2.2)+.06*max(0,1.2-hd.mean()*.5)+.04*max(0,2-moves(inn,.5)/dur*10)
            for n,a,e,fl in used:
                if n==b[0]: ov=max(0,min(e,b[1]+dur*b[2])-max(a,b[1]))/(dur*b[2]); s+=(.55 if fl==flip else .28)*ov
            if best is None or s<best[0]: best=(s,b,flip,tk)
    s,b,flip,tk=best; used.append((b[0],b[1],b[1]+dur*b[2],flip)); return dict(rec=b[0],at=b[1],speed=b[2],flip=bool(flip),dur=dur,cost=round(float(s),3)),tk
def face(k,who,h,tk):                                            # a listening face as weights: their own silence over what they feel; nothing speaks
    N=list(ACT)+['jawOpen','nostrilWideLeft','nostrilWideRight','eyeBlinkLeft','eyeBlinkRight','mouthPucker','mouthFunnel','mouthLowerDownLeft','mouthLowerDownRight','mouthUpperUpLeft','mouthUpperUpRight','mouthClose','tongueOut']; N=list(dict.fromkeys(N)); t=tk['t']; f=own_mood(k,who); V=posture(f,who); O=np.zeros((len(t),len(N))); ff={x for x,l in f}; low=.30 if ff&{'near tears','hurt','ashamed','concerned'} else .42 if ff&{'frightened','terrified','uneasy','sick'} else 1
    for i,n in enumerate(N):
        y=tk['X'].get(n,0)*np.ones(len(t))*(low if n.startswith('browOuterUp') else 1); O[:,i]=np.maximum(0,soft(np.maximum(0,y+V.get(n,0)),MAX.get(side(n),1)))
    O[:,N.index('jawOpen')]=0; b=np.zeros(len(t))
    for e in tk['blink']: b=np.maximum(b,lid(t-e[0]+.066))
    for s in('Left','Right'): O[:,N.index('eyeBlink'+s)]=b
    O=corners(N,O,f,who); return N,eyes(N,O,who),f
if __name__=='__main__':
    R={}; used={'cheryl':[],'zavier':[],'clerk':[]}
    for w in used: S_=silences(w); print(w,len(S_),'silences,',round(sum(e-a for n,a,e in S_)),'s')
    for k in ORDER:
        sp=OF.get(k[:2]); at=SC_[k]
        if not sp or at in ALONE or k not in M.ROWS: continue
        who=[w for w in ('cheryl','zavier') if w!=sp]+(['clerk'] if sp!='clerk' and any(q.startswith('ck') and SC_[q]==at for q in ORDER) and any(abs(ORDER.index(q)-ORDER.index(k))<=3 for q in ORDER if q.startswith('ck')) else [])
        for w in who:
            f=own_mood(k,w); h,tk=hear(k,w,used[w],bool({x for x,l in f}&{'polite','amused','relieved'})); h['f']=f; R.setdefault(k,{})[w]=h; print('%-8s %-7s %-30s %-20s %6.1f x%.2f%s cost %.2f blinks %s'%(k,w,' '.join('%s %.2g'%x for x in f)[:30],h['rec'],h['at'],h['speed'],' flipped' if h['flip'] else '',h['cost'],[round(e[0],1) for e in tk['blink'] if 0<e[0]<h['dur']+.6]),flush=True)
    json.dump(R,open('out/listen.json','w'))
