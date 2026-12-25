# choose.py <matches.json> <out.json> : of the stretches whose rhythm fits, the one whose FACE fits what the line is (its acting note), begun and ended by a breath, used once
import sys; sys.path.insert(0,'.'); from perform import *
NOTES='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/masters/v34.0/faces/notes/e5c5.txt'
#        smile lo..hi     brow travel mm   knit  wide      (the smile as a share of our head's own; the brow from its lowest to its highest)
WANT={'tired':(0,.10,1.0,3.0),'calm':(0,.10,.8,2.6),'pensive':(0,.08,.8,2.6),'reverent':(0,.06,.6,2.2),'uneasy':(0,.05,1.8,5.0),'frightened':(0,.04,2.2,6.5),'terrified':(0,.03,2.5,8.0),'concerned':(0,.06,1.4,4.0),'hurt':(0,.05,1.4,4.0),'ashamed':(0,.05,1.0,3.5),'near tears':(0,.04,1.6,5.0),'sick':(0,.04,1.0,4.0),
 'disbelieving':(0,.14,2.4,6.5),'puzzled':(0,.10,2.0,6.0),'doubtful':(0,.10,1.8,5.5),'angry':(0,.06,1.6,5.0),'polite':(.08,.40,1.0,3.5),'relieved':(.05,.40,1.0,4.0),'amused':(.12,.55,1.4,5.0),'possessed':(0,.04,0,1.2),'taken':(0,.04,0,1.2)}
def feels():
    o={}; k=None
    for l in open(NOTES,encoding='utf-8'):
        m=re.match(r'# (\w+) \| (\w+) \| (.*)',l)
        if m: k=m[1]; o[k]=dict(who=m[2],why=m[3].strip(),f=[])
        elif k and l.startswith('Feels:'): o[k]['f']=[re.split(r'[,.]',x)[0].strip() for x in l[6:].split(';')]
        elif k and l.startswith('Thought'): o[k]['thought']=True
    return o
CAT=lambda n:'talk' if '_1_' in n else (lambda i:'plain' if i<65 else 'joy' if i<73 else 'anger' if i<81 else 'sadness' if i<87 else 'contempt' if i<95 else 'surprise' if i<103 else 'fear' if i<111 else 'disgust')(int(n.split('_')[3]))
FIT={'terrified':{'fear':0,'surprise':.03,'disgust':.10,'sadness':.12,'talk':.26,'plain':.30},'frightened':{'fear':0,'surprise':.04,'sadness':.06,'disgust':.07,'anger':.09,'talk':.16,'plain':.22},'uneasy':{'fear':0,'sadness':.02,'surprise':.03,'talk':.04,'contempt':.06,'disgust':.06},'near tears':{'sadness':0,'fear':.02,'talk':.09},'hurt':{'sadness':0,'fear':.03,'talk':.06,'disgust':.06},
 'ashamed':{'sadness':0,'talk':.03,'fear':.04},'concerned':{'sadness':.0,'fear':.0,'talk':.03,'surprise':.04},'sick':{'disgust':0,'fear':.03,'sadness':.03},'disbelieving':{'surprise':0,'contempt':.0,'talk':.03,'fear':.04},'puzzled':{'talk':0,'surprise':.0,'contempt':.02,'fear':.05,'plain':.05},'doubtful':{'talk':0,'contempt':.0,'surprise':.03,'plain':.05},
 'angry':{'anger':0},'tired':{'talk':0,'plain':.04,'sadness':.03},'calm':{'talk':0,'plain':.03,'sadness':.05},'pensive':{'talk':0,'plain':.04,'sadness':.02},'reverent':{'talk':0,'plain':.02,'sadness':.02},'polite':{'talk':0,'joy':.01,'plain':.03},'relieved':{'talk':0,'joy':.02,'plain':.04},'amused':{'talk':0,'joy':.0}}
TENSE={'terrified':(1.6,.22),'frightened':(1.1,.14),'uneasy':(.6,.06),'near tears':(.9,.05),'hurt':(.6,0),'concerned':(.6,.04)}      # (how high the inner brows stand, mm, and how wide the lids, at least)
MV={n:mover(ACT,lm,ax) for n,lm,ax in (('ir',21,1),('il',22,1),('or',18,1),('ol',25,1),('cr',48,1),('cl',54,1),('kr',21,0),('kl',22,0))}
def read(tk,dur):
    X=np.stack([tk['X'][a] for a in ACT],1); t=tk['t']; q=(t>=0)&(t<=dur); a=(t>dur)&(t<=dur+0.8); g=lambda k:X@MV[k]; inn=.5*(g('il')+g('ir')); out=.5*(g('ol')+g('or')); cor=.5*(g('cl')+g('cr')); sm_=.5*(tk['X']['mouthSmileLeft']+tk['X']['mouthSmileRight']); kn=g('kl')-g('kr'); tr=lambda x,s:float(np.percentile(x[s],96)-np.percentile(x[s],4)) if s.sum()>3 else 0.0
    ev=0; ref=inn[q][0]
    for v in inn[q]:
        if abs(v-ref)>1.0: ev+=1; ref=v
    return dict(smile=float(sm_[q].mean()),smile95=float(np.percentile(sm_[q],95)),after=float(sm_[a].mean()) if a.any() else 0,brow=max(tr(inn,q),tr(out,q)),level=float(np.median(inn[q])),ev=ev/dur*10,corners=tr(cor,q),knit=float(np.percentile(kn[q],10)),lean=float(np.mean((g('cl')-g('cr'))[q])),head=float(np.sqrt((np.std(tk['H'][q],0)**2).sum())),blinks=[e[0] for e in tk['blink'] if -0.3<e[0]<dur+0.6],wide=float(np.mean(.5*(tk['X']['eyeWideLeft']+tk['X']['eyeWideRight'])[q])),squint=float(np.mean(.5*(tk['X']['eyeSquintLeft']+tk['X']['eyeSquintRight'])[q])))
def pauses(r,a,b):                                              # how long nobody spoke just before and just after
    p=max([y for x,y,c in r.words if c and y<=a+0.12] or [a-2]); n=min([x for x,y,c in r.words if c and x>=b-0.12] or [b+2]); return a-p,n-b
def cost(c,q,w,dur,pb,f=(),n=''):
    over=lambda v,lo,hi:max(0,lo-v,v-hi); s=c+1.3*over(q['smile'],w[0],w[1])+0.5*over(q['after'],0,w[1]+.08)+0.045*over(q['brow'],w[2],w[3])+0.030*max(0,abs(q['level'])-3.0)+0.05*max(0,abs(q['lean'])-1.1)+0.045*max(0,len(q['blinks'])-1-dur/2.6)+0.02*max(0,q['head']-3.2)+(0.12 if q['head']<0.05 else 0)+0.10*max(0,q['squint']-0.30)
    cat=CAT(n); s+=float(np.mean([FIT.get(x,{}).get(cat,.14) for x in f])) if f else 0; te=[TENSE[x] for x in f if x in TENSE]
    if te: a,b_=max(te); s+=0.06*max(0,a-q['level'])+0.35*max(0,b_-q['wide'])
    return s+0.10*max(0,0.22-pb[0])/0.22+0.07*max(0,0.18-pb[1])/0.18
if __name__=='__main__':
    M=json.load(open(sys.argv[1])); FE=feels(); C=[]; info={}; byrec={}
    for k,m in M.items():
        for i,b in enumerate(m['best']): byrec.setdefault(b['rec'],[]).append((k,i))
    for n in sorted(byrec):
        r=rec(n)
        for k,i in byrec[n]:
            b=M[k]['best'][i]; tk=take(b,M[k]['dur']); q=read(tk,M[k]['dur']); f=[x for x in FE.get(k,{}).get('f',[]) if x in WANT] or ['calm']; w=np.mean([WANT[x] for x in f[:2]],axis=0) if len(f)>1 else WANT[f[0]]; pb=pauses(r,b['at'],b['to']); C.append((cost(b['cost'],q,w,M[k]['dur'],pb,f[:2],b['rec']),k,i)); info[(k,i)]=dict(cat=CAT(b['rec']),q=q,pb=[round(x,2) for x in pb],f=f)
    # each line its best, a stretch never used twice: the line that would lose most by its second goes first
    byk={}
    for s,k,i in sorted(C): byk.setdefault(k,[]).append((s,i))
    taken={}; R={}; order=sorted(byk,key=lambda k:-(byk[k][min(3,len(byk[k])-1)][0]-byk[k][0][0]))
    for k in order:
        best=None
        for s,i in byk[k]:
            b=M[k]['best'][i]; ov=sum(max(0,min(b['to'],y)-max(b['at'],x))/(b['to']-b['at']) for x,y in taken.get(b['rec'],[])); v=s+0.5*ov
            if best is None or v<best[0]: best=(v,i)
        i=best[1]; b=M[k]['best'][i]; taken.setdefault(b['rec'],[]).append((b['at'],b['to'])); alt=[j for s,j in byk[k] if j!=i][:6]; R[k]=dict(n=i,score=round(best[0],3),alt=alt,dur=M[k]['dur'],rec=b['rec'],at=b['at'],to=b['to'],cost=b['cost'],flow=b['flow'],**{x:info[(k,i)][x] for x in('q','pb','f','cat')})
    json.dump(R,open(sys.argv[2],'w'))
    for k in M:
        x=R[k]; q=x['q']; print('%-9s %.2f (voice %.2f) %-20s %6.1f | %-22s| smile %.2f after %.2f brow %.1f mm (%.0f/10 s) level %+.1f knit %+.1f head %.1f lids wide %.2f blinks %d in %.1f s, breath %.2f/%.2f'%(k,x['score'],x['cost'],x['rec'],x['at'],','.join(x['f'])[:22],q['smile'],q['after'],q['brow'],q['ev'],q['level'],q['knit'],q['head'],q['wide'],len(q['blinks']),x['dur'],*x['pb']))
