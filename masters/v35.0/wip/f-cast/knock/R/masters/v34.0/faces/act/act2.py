# act2.py: THE SECOND CUT. A line = one unbroken stretch of the person's own TALK (brows, lids, cheeks, nose, the mouth's own colour, blinks, head: together) laid over the POSTURE of what is felt (24 measured actors: masters/v34.0/faces/mind/feelings.json), our lips from our words
import sys; sys.path.insert(0,'.'); from lib import *; import person as PS
from perform import ACT, lid, side
import match as M
NOTES='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/masters/v34.0/faces/notes/e5c5.txt'; FEEL=json.load(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/masters/v34.0/faces/mind/feelings.json'))
WORDS=dict((a.strip(),b) for a,b in re.findall(r"'?([a-z ]+)'?: '([a-z]+)'",re.search(r'export const WORDS = \{(.*?)\};',open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/masters/v34.0/faces/engine/score.mjs').read(),re.S)[1]))
LV={'a little':.45,'clearly':.75,'strongly':1.0,'barely':.25}
#  how far each muscle goes in a real person's calm talk (the 95th of the time, over their own rest), as a share of our head's: from Until Dawn's calm speakers and the actors in millimetres, against what each muscle moves on the new head
T95=dict(browInnerUp=.48,browDown=.26,browOuterUp=.30,eyeSquint=.22,eyeWide=.44,cheekSquint=.20,noseSneer=.10,mouthSmile=.20,mouthFrown=.14,mouthDimple=.14,mouthPress=.16,mouthStretch=.10,mouthRollLower=.10,mouthRollUpper=.08,mouthShrugLower=.13,mouthShrugUpper=.08,mouthLeft=.05,mouthRight=.05,jawForward=.08,jawLeft=.05,jawRight=.05,cheekPuff=.04)
#  who plays whom; `show`: how much of their upper face is let through; `post`: how much of a feeling's posture they wear (Zavier: calm, pensive, small: R184); head: how much of the head's turns
WHO={'cheryl':dict(rec='26_reamey',show=1.05,mouth=1.0,post=.88,head=.70,pre='ch'),'zavier':dict(rec='15_carlos',show=1.25,mouth=.85,post=.62,head=.55,pre='zv'),'clerk':dict(rec='16_jorge',show=.92,mouth=1.0,post=.85,head=.62,pre='ck')}
OF={'ch':'cheryl','zv':'zavier','ck':'clerk'}
LR=lambda n,k:[(n+'Left',k),(n+'Right',k)]
AU={1:[('browInnerUp',1)],2:LR('browOuterUp',1),4:LR('browDown',1),5:LR('eyeWide',1),6:LR('cheekSquint',1),7:LR('eyeSquint',1),9:LR('noseSneer',1),10:LR('mouthUpperUp',1),12:LR('mouthSmile',1),14:LR('mouthDimple',1),15:LR('mouthFrown',1),16:LR('mouthLowerDown',1),17:[('mouthShrugLower',1),('mouthShrugUpper',.35)],18:[('mouthPucker',1)],20:LR('mouthStretch',1),22:[('mouthFunnel',1)],24:LR('mouthPress',1),28:[('mouthRollLower',1),('mouthRollUpper',.7)],38:[('nostrilWideLeft',1),('nostrilWideRight',1)],25:LR('mouthLowerDown',.25)+[('jawOpen',.06)],26:[('jawOpen',.16)]}
def notes():                                                     # each line's feelings, with their strength, and where in the line they change
    o={}; k=None
    for l in open(NOTES,encoding='utf-8'):
        m=re.match(r'# (\w+) \| ([\w ]+) \| (.*)',l)
        if m: k=m[1]; o[k]=dict(who=m[2],why=m[3].strip(),f=[],then=[]); continue
        if not k: continue
        if l.startswith('Thought'): o[k]['thought']=True
        def read(s): return [(q.split(',')[0].strip(' .\n'),LV.get((q.split(',')+['clearly'])[1].strip(' .\n'),.75)) for q in s.split(';') if q.strip(' .\n')]
        if l.startswith('Feels:'): o[k]['f']=read(l[6:])
        m=re.match(r'Listening: (\w+), (.*?)(?:, from "([^"]+)")?[;.](.*)',l)
        if m: o[k]['hear']=(m[1].lower(),read(re.sub(r', from .*','',m[2])),m[4])
        m=re.match(r'Then, from "([^"]+)": (.*)',l)
        if m: o[k]['then'].append((m[1].lower(),read(m[2])))
    return o
NOTE=notes()
KEEP=dict(terror=1,fear=1,grief=1,hurt=.95,sick=.8,disbelief=.72,concern=.85,dread=.9,shame=.8,anger=.8,puzzled=.55,doubt=.6,tired=.6,polite=.6,smile=.7,relief=.7,pensive=.6,reverence=.5)      # (a mild feeling is worn lightly by ordinary people; fear is not)
def posture(fs,who):                                             # one mood as muscles: the actors' own strengths, by how strongly it is felt, as much of it as this one shows
    P=WHO[who]['post']; v={}
    for w,l in fs[:3]:
        q=FEEL.get(WORDS.get(w,''),None)
        if not q or w in('calm','possessed','taken'): continue
        for a,x in q['au'].items():
            for n,c in AU.get(int(a),[]): v[n]=max(v.get(n,0),x*c*l*P*KEEP.get(WORDS[w],.6))
    ff={w for w,l in fs}; sad=ff&{'near tears','hurt','ashamed','concerned','frightened','terrified','uneasy','sick'}
    for s in('Left','Right'):
        v['eyeSquint'+s]=min(v.get('eyeSquint'+s,0),.30 if 'near tears' in ff else .16); v['mouthStretch'+s]=.0; v['cheekSquint'+s]=min(v.get('cheekSquint'+s,0),.12 if not ff&{'polite','amused','relieved'} else .3)      # (the eyes are never narrowed by a mood; a mouth is drawn wide only by a gasp)
        if sad: v['mouthFrown'+s]=float(np.clip(v.get('mouthFrown'+s,0),.15*P/.88,.35))
    return v
_Q={}; _T={}
def talk95(who):                                                 # this person's own usual furthest, a muscle at a time, over all their free talk
    if who in _T: return _T[who]
    p=WHO[who]['rec']; f=HERE+'/talk95-%s.json'%p
    if not os.path.exists(f):
        P=json.load(open(HERE+'/person-%s.json'%p)); A={a:[] for a in ACT}; N={a:[] for a in ACT}
        for q in sorted(glob.glob(HERE+'/beat/%s_1_*.npz'%p)):
            r=Rec(q); W,ev,ok=PS.clean(r); dn,up=r.lr('eyeLookDown'),r.lr('eyeLookUp')
            for a in ACT:
                x=W[:,r.names.index(a)].copy(); g=P['o'][a].get('gaze'); x=x-g[0]*dn-g[1]*up if g else x; y=gaussian_filter1d(x,2.2); y-=np.percentile(y[::3],22); A[a].append(y[r.talk][::4]); N[a].append(float(np.std(x-gaussian_filter1d(x,3))))
        json.dump({a:(float(np.percentile(np.concatenate(A[a]),95)),float(np.mean(N[a]))) for a in ACT},open(f,'w'))
    _T[who]=json.load(open(f)); return _T[who]
def rec(n,who):
    if n in _Q: return _Q[n]
    r=Rec(HERE+'/beat/%s.npz'%n); W,ev,ok=PS.clean(r); r.ev=ev; dn,up=r.lr('eyeLookDown'),r.lr('eyeLookUp'); P=json.load(open(HERE+'/person-%s.json'%WHO[who]['rec'])); T=talk95(who); r.Q={}; w=WHO[who]
    for s in dict.fromkeys(side(a) for a in ACT):
        A=[a for a in ACT if side(a)==s]; k=T95[s]*(w['mouth'] if s.startswith(('mouth','jaw')) else w['show'])/max(np.mean([T[a][0] for a in A]),1e-3); k=min(k,0.022/max(np.mean([T[a][1] for a in A]),1e-4),5.0); Y=[]
        for a in A:
            x=W[:,r.names.index(a)].copy(); g=P['o'][a].get('gaze'); x=x-g[0]*dn-g[1]*up if g else x; x=gaussian_filter1d(x,2.0 if not s.startswith(('mouth','jaw')) else 2.8); Y.append((x-np.percentile(x[::3],22))*k)
        if len(A)==2:                                            # a mouth is even (nobody has a smile on one side): two thirds of what one side does alone is given to both; a brow keeps its lean
            m=.5*(Y[0]+Y[1]); e=.34 if s.startswith('mouth') else .85; Y=[m+e*(y-m) for y in Y]
        for a,y in zip(A,Y): r.Q[a]=y
    _Q[n]=r
    if len(_Q)>12: _Q.pop(next(iter(_Q)))
    return r
def soft(x,T): return np.where(x<=.7*T,x,T*(.7+.3*np.tanh((x-.7*T)/(.3*T))))
MAX=dict(browInnerUp=1.0,browDown=.85,browOuterUp=.8,eyeSquint=.35,eyeWide=.95,cheekSquint=.5,noseSneer=.3,mouthSmile=.6,mouthFrown=.6,mouthDimple=.4,mouthPress=.4,mouthStretch=.6,mouthRollLower=.35,mouthRollUpper=.3,mouthShrugLower=.35,mouthShrugUpper=.25)
def gazes(r):                                                    # [(from, to, to their left, up)] in degrees from where they mostly look, against the ROOM (their head's turn added), never a dart: a look away of a fifth of a second or more, five degrees or more
    if hasattr(r,'gz'): return r.gz
    G=30*np.stack([.5*(r.g('eyeLookOutLeft')+r.g('eyeLookInRight')-r.g('eyeLookInLeft')-r.g('eyeLookOutRight')),.5*(r.g('eyeLookUpLeft')+r.g('eyeLookUpRight')-r.g('eyeLookDownLeft')-r.g('eyeLookDownRight'))],1); bad=np.zeros(len(G),bool)
    for e in r.ev: bad[max(0,int((e[0]-e[2]-.05)*60)):int((e[0]+e[3]+.08)*60)]=True
    T=np.arange(len(G)); G=np.stack([np.interp(T,T[~bad],G[~bad,c]) for c in(0,1)],1); G=np.stack([median_filter(G[:,c],9) for c in(0,1)],1)
    if r.H is not None: G[:,0]+=r.H[:,1]+r.C[:,1]-np.median(r.H[:,1]+r.C[:,1]); G[:,1]-=r.H[:,0]+r.C[:,0]-np.median(r.H[:,0]+r.C[:,0])
    M=np.stack([median_filter(G[::10,c],121,mode='nearest') for c in(0,1)],1); M=np.stack([np.interp(T,T[::10],M[:,c]) for c in(0,1)],1); D=G-M; far=np.hypot(D[:,0],D[:,1]*1.2)>6; o=[]
    for a,e in closed(far,12):
        if o and a/60-o[-1][1]<.3: o[-1]=[o[-1][0],e/60,*np.median(D[int(o[-1][0]*60):e],0)]
        else: o.append([a/60,e/60,*np.median(D[a:e],0)])
    r.gz=[[a,e,float(np.clip(x,-14,14)),float(np.clip(y,-9,7))] for a,e,x,y in o]; return r.gz
def movement(who,b,dur,pre=.7,post=1.0,hz=30,hk=1.0):                   # their stretch on our line's clock
    r=rec(b['rec'],who); fl=np.array(b['flow']); t=np.arange(-int(round(pre*hz)),int(round((dur+post)*hz))+1)/hz; tf=np.arange(len(fl))/30; u=np.interp(t,tf,fl); u=np.where(t<0,fl[0]+t,u); u=np.where(t>tf[-1],fl[-1]+(t-tf[-1]),u); u=np.clip(u,0,r.dur-.05); i=u*60; X={a:np.interp(i,np.arange(len(r.Q[a])),r.Q[a]) for a in ACT}; bl=[]
    for e in r.ev:
        if u[0]<e[0]<u[-1] and e[1]>.42: q=float(np.interp(e[0],u,t)); bl.append((q,e[1],e[2],e[3])) if not bl or q-bl[-1][0]>.75 else None
    H=np.zeros((len(t),3))
    if r.H is not None:
        for c in range(3): h=gaussian_filter1d(r.H[:,c].astype(float),4); H[:,c]=np.interp(i,np.arange(len(h)),h)
        s=(t>=0)&(t<=dur); H-=np.median(H[s],0); L=np.array([5.,6.,5.]); H=L*np.tanh(H*WHO[who]['head']*hk/L)
    gl=[]
    for a,e,x,y in gazes(r):
        if a>u[0] and e<u[-1]:
            p,q=float(np.interp(a,u,t)),float(np.interp(e,u,t))
            if not gl or p-gl[-1][0]>1.6: gl.append((p,min(q,p+1.8),x,y))
    return dict(t=t,X=X,blink=bl,H=H,src=u,rec=b['rec'],glance=gl,flip=False)
st=lambda x:np.where(x<=0,0,np.where(x>=1,1,x*x*x*(x*(x*6-15)+10)))
def words(k):
    P=M.ROWS[k]['say']['p']; return [(p['t'],P[i+1]['t'] if i+1<len(P) else p['t']+.3,p['word']) for i,p in enumerate(P)]
def felt(k,t,who):                                               # the posture on the line's clock, a change inside it eased over six tenths of a second from its word
    n=NOTE.get(k,dict(f=[],then=[])); seq=[(-9,n['f'])]
    for w,f in n['then']:
        a=next((x for x,y,c in words(k) if c==w.split()[0]),None); seq.append((a if a is not None else 0,f))
    V={}; on=np.zeros((len(seq),len(t)))
    for i,(a,f) in enumerate(seq): on[i]=1 if i==0 else st((t-a+.15)/.6)
    for i,(a,f) in enumerate(seq):
        w=on[i]*(1-on[i+1]) if i+1<len(seq) else on[i]
        for m,x in posture(f,who).items(): V[m]=V.get(m,0)+w*x
    return V
EFF=json.load(open(HERE+'/out/effort.json')); LIPS=1.42         # how much wider our lips part than the words' own track has them (ours 7.2 mm at the widest twentieth, a calm speaker's 10.8)
NAM=None
def line(k,m,pre=.7,post=1.0,who=None):                          # THE WHOLE LINE: names, frames, the performance's own clock
    who=who or OF[k[:2]]; dur=m['dur']; F={x for x,l in NOTE.get(k,{}).get('f',[])}; hot=bool(F&{'frightened','terrified','near tears','hurt'}); tk=movement(who,m,dur,pre,post,hk=1.6 if hot else 1.0); t=tk['t']; V=felt(k,t,who); R=M.ROWS[k]; N=list(dict.fromkeys(list(R['names'])+['nostrilWideLeft','nostrilWideRight'])); w=np.array(R['w'],float); a=np.clip(t*R['rate'],0,len(w)-1); ins=(t>=0)&(t<=(len(w)-1)/R['rate']); say=gaussian_filter1d(ins.astype(float),3); O=np.zeros((len(t),len(N))); j={n:i for i,n in enumerate(N)}
    lip={n:np.where(ins,np.interp(a,np.arange(len(w)),w[:,i]),0) for i,n in enumerate(R['names']) if re.match('(jaw|mouth|tongue)',n)}
    g=EFF.get(k,{}).get('gain',1.0)*LIPS; shut=np.clip(lip['mouthClose']/np.maximum(lip['jawOpen'],.03),0,1); go=1+(g-1)*(1-shut)
    glad=bool(F&{'polite','relieved','amused'})
    for n in('jawOpen','mouthLowerDownLeft','mouthLowerDownRight','mouthUpperUpLeft','mouthUpperUpRight'): lip[n]=lip[n]*(go*(1.25 if 'Upper' in n else .5 if 'Lower' in n else 1))      # (the lower lip half as far down: every open mouth showed its lower teeth)
    for q in('Left','Right'):                                    # the words' track writes lips drawn wide as a smile: half of the width, a third of the smile, where nobody is glad
        lip['mouthStretch'+q]=lip['mouthStretch'+q]*(.7 if glad else .5); lip['mouthSmile'+q]=lip['mouthSmile'+q]*(.7 if glad else .33); lip['mouthDimple'+q]=lip['mouthDimple'+q]*(.8 if glad else .5)
    low=.30 if F&{'near tears','hurt','ashamed','concerned'} else .42 if F&{'frightened','terrified','uneasy','sick'} else 1.0      # (fear and sorrow lift a brow's INNER end; the whole brow up is surprise)
    for n in N:
        y=tk['X'].get(n,0)*np.ones(len(t))*(low if n.startswith('browOuterUp') else 1); p=V.get(n,0)
        if n.startswith(('mouth','jaw','tongue')): own=.45 if re.match('mouth(Smile|Frown|Dimple|Press)',n) else .85; O[:,j[n]]=np.maximum(0,y*(1-own*say)+p*(1-.35*say))+lip.get(n,0)
        else: O[:,j[n]]=y+p
        O[:,j[n]]=np.maximum(0,soft(O[:,j[n]],MAX.get(side(n),1.0)))
    b=np.zeros(len(t))
    for e in tk['blink']: b=np.maximum(b,lid(t-e[0]+.066))
    for s in('Left','Right'): O[:,j['eyeBlink'+s]]=b
    return N,O,tk,V
if __name__=='__main__':
    for w in WHO: q=talk95(w); print(w,{side(a):round(v[0],3) for a,v in q.items()})
    for k in ('ch55m5','ch55b3','ch55c5','zv55k3','zv55m1'): print(k,NOTE[k]['f'],NOTE[k]['then'],{a:round(x,2) for a,x in posture(NOTE[k]['f'],OF[k[:2]]).items() if not a.endswith('Right')})
