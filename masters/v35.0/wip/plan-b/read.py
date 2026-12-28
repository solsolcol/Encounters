# read.py : the farm's frame files (fr/<chapter>-<page>.json) read into: each film's shots (how many, how long, how many dead still), who is in them, and THE FRAMING on a phone's two pages beside a desktop's: a face cut by the edge or the black bars, a speaker out of the picture, a stretch with nobody on one page and somebody on the other. Speakers and their times come from static.json (the films' own cues) and the voice registry.
import json,math,sys,os,re,subprocess
P=os.path.dirname(os.path.abspath(__file__))+'/'; S=json.load(open(P+'static.json')); CAST=json.load(open('/home/user/Encounters/masters/v34.0/faces/cast/CAST.json'))
VL=json.loads(subprocess.run(['node','-e',"globalThis.window={};(0,eval)(require('fs').readFileSync('/home/user/Encounters/src/voicelines.js','utf8'));process.stdout.write(JSON.stringify(window.__VOICE__.LINES.map(l=>[l.id,l.who,l.secs||1])))"],capture_output=True,text=True).stdout); VL={a:(b,c) for a,b,c in VL}
# a speaker's bodies: the files their head may be drawn from
BODY={'ryan54':['p54ryan'],'jason54':['p54jason'],'lily53':['p54lily','p53lily'],'desmond53':['p54desmond','p53desmond'],'benny54':['p54benny'],'rose54':['p54rose'],'meiling54':['p54meiling'],'pim53':['p53pim'],'darren52':['p52darren'],'pho':['pho','p5pho','phof'],'grace51':['p51grace'],'marcus51':['p51marcus'],'koh5':['p5koh'],'jun5':['p5jun'],'ton':['e4ton'],'collector5':['p5collector'],'mala':['p4mala'],'ravi':['p4ravi'],'amma':['p4amma'],'lersichin':['lersichin'],'pong':['e4pong'],'cust2a':['e4stall'],'master4':['firstmaster'],'panoi':['e4noi'],'devotee3':['e4bench']}
VIEWS=['390x844','384x650','1280x720']; BAR=0.78
KEYS=set(json.load(open(P+'glb.json')))
def base(k):
    b=k[:-1] if k[-1:] in 'hmf' else k
    return b if b in KEYS else {'p5zavierh':'p5zavier','monkrow':'monkshop'}.get(k,k)
def shots(rows):
    d=lambda a,b: math.dist(a[1:4],b[1:4]); ang=lambda a,b: math.degrees(math.acos(max(-1,min(1,sum(a[i]*b[i] for i in (4,5,6))))))
    st=[[0,0,0]]+[[d(rows[i-1],rows[i]),ang(rows[i-1],rows[i]),abs(rows[i-1][7]-rows[i][7])] for i in range(1,len(rows))]
    def odd(i,k,least):
        v=st[i][k]; n=max(st[i-1][k] if i>1 else 0, st[i+1][k] if i+1<len(st) else 0); return v>least and v>3*n
    out=[]
    for i,r in enumerate(rows):
        if i==0 or (st[i][0]>2.5 and not (i>1 and st[i-1][0]>2.5)) or odd(i,0,.18) or odd(i,1,5) or odd(i,2,3):      # (a step of 2.5 m in a fifth of a second is a cut whatever stands beside it: two places, one after the other, under a black)
            out.append(dict(t0=r[0],t1=r[0],path=0,turn=0,df=0,black=0,n=0,fov=r[7]))
        else: s=out[-1]; s['path']+=st[i][0]; s['turn']+=st[i][1]; s['df']+=st[i][2]
        s=out[-1]; s['t1']=r[0]; s['n']+=1; s['black']+=r[8]>0.9
    return [s for s in out if s['black']<s['n']*0.7]
def load(ch):
    R={}
    for v in VIEWS:
        f=P+'fr/%s-%s.json'%(ch,v)
        if os.path.exists(f): R[v]=json.load(open(f))
    return R
def seen(h,asp):      # how much of a head is in the picture (between the bars, inside the sides): 0 to 1 by its box, and whether the eyes are
    t,i,x,y,r,z,a=h; rx=r*0.72/asp; w=(min(1,x+rx)-max(-1,x-rx))/(2*rx) if rx else 0; q=(min(BAR,y+r)-max(-BAR,y-r))/(2*r) if r else 0; return max(0,w)*max(0,q), abs(y)<=BAR-0.0*r and abs(x)<=1-rx*0.35
def lines(ch,film):
    L=[]
    for at,k,v in S[ch]['films'].get(film,{}).get('cues',[]):
        kk=k if k in VL else re.sub(r'tel$','',k)
        if kk in VL: L.append((at,at+VL[kk][1],VL[kk][0],k))
    return L
def runs(T,step=0.2,least=0.8):      # a list of times into stretches
    out=[]
    for t in sorted(T):
        if out and t-out[-1][1]<=step*2.1: out[-1][1]=t
        else: out.append([t,t])
    return [(a,b) for a,b in out if b-a>=least-1e-6]
def film(ch,name,R):
    F={}
    for v in VIEWS:
        if v not in R or name not in R[v]: continue
        m=R[v][name]; asp=m['aspect']; sh=shots(m['rows']); byt={}
        for h in m['heads']: byt.setdefault(h[0],[]).append(h)
        F[v]=dict(dur=m['dur'],sh=sh,byt=byt,names=m['names'],asp=asp,rows=m['rows'])
    return F
def cutface(F,ch,name,v):      # faces turned to the lens, large enough to be read, with a good part of them out of the picture
    f=F[v]; T={}
    for t,H in f['byt'].items():
        for h in H:
            if h[4]<0.07 or h[6]>70: continue
            s,e=seen(h,f['asp']); 
            if 0.02<s<0.62 and not (h[4]>0.42): T.setdefault((base(f['names'][h[1]]),'eyes in' if e else 'eyes out'),[]).append(t)
    return {k:runs(v2) for k,v2 in T.items() if runs(v2)}
def lostspeaker(F,ch,name,v):      # who speaks with their face out of this page's picture (their body is in the film at that moment, near the frame)
    f=F[v]; out=[]
    for a,b,who,k in lines(ch,name):
        bs=BODY.get(who)
        if not bs: continue
        n=out_=0; near=0
        for t,H in f['byt'].items():
            if a<=t<=b:
                n+=1; ok=False; nr=False
                for h in H:
                    if base(f['names'][h[1]]) in bs: nr=True; ok=ok or seen(h,f['asp'])[0]>0.5
                near+=nr; out_+= not ok
        if n and out_>=0.6*n: out.append((k,who,round(a,1),round(b-a,1),'beside the frame' if near>=0.4*n else 'nowhere near it'))
    return out
def anybody(F,v,t): return any(seen(h,F[v]['asp'])[0]>0.5 and h[4]>0.012 for h in F[v]['byt'].get(t,[]))
def compare(F):
    if not all(v in F for v in ('390x844','1280x720')): return {}
    P1,D=F['390x844'],F['1280x720']; o={}
    T=[r[0] for r in P1['rows'] if r[8]<0.6]; emp=[t for t in T if t in D['byt'] and anybody(F,'1280x720',t) and not anybody(F,'390x844',t)]; o['phone empty, desktop has somebody']=runs(emp,least=1.0)
    emp=[t for t in T if anybody(F,'390x844',t) and not anybody(F,'1280x720',t)]; o['desktop empty, phone has somebody']=runs(emp,least=1.0)
    L={}
    for t in T:
        dp={base(D['names'][h[1]]) for h in D['byt'].get(t,[]) if seen(h,D['asp'])[0]>0.6 and h[4]>0.045 and h[6]<80}; ph={base(P1['names'][h[1]]) for h in P1['byt'].get(t,[]) if seen(h,P1['asp'])[0]>0.4}
        for k in dp-ph: L.setdefault(k,[]).append(t)
    o['on a desktop, lost on a phone']={k:runs(v,least=1.0) for k,v in L.items() if runs(v,least=1.0)}
    return o
def fmt(rs,m=6): return ', '.join('%g to %g'%(round(a,1),round(b,1)) for a,b in rs[:m])+(' and %d more'%(len(rs)-m) if len(rs)>m else '')
def filmrows(ch):
    R=load(ch); order=list(S[ch]['films']); out=[]
    for n in order:
        F=film(ch,n,R); d=S[ch]['films'][n]; L=lines(ch,n); end=talk=gap=0; gat=0
        for a,b,w,k in sorted(L):
            if a-end>gap: gap=a-end; gat=end
            if b>end: talk+=b-max(a,end); end=b
        dur=F['390x844']['dur'] if '390x844' in F else d['dur']
        if dur-end>gap: gap=dur-end; gat=end
        r=dict(film=n,dur=dur,talk=talk,gap=gap,gat=gat,lines=len(L))
        if '390x844' in F:
            sh=F['390x844']['sh']; ln=sorted(s['t1']-s['t0']+.2 for s in sh); st=[s for s in sh if s['path']<.03 and s['turn']<1 and s['df']<.5 and s['t1']-s['t0']>0.7]; r.update(n=len(sh),mid=ln[len(ln)//2] if ln else 0,long=ln[-1] if ln else 0,still=len(st),stills=sum(s['t1']-s['t0'] for s in st),fov=(min(s['fov'] for s in sh),max(s['fov'] for s in sh)) if sh else (0,0))
            ppl={}
            for t,H in F['390x844']['byt'].items():
                for h in H:
                    s,e=seen(h,F['390x844']['asp']); 
                    if s>.5: w=ppl.setdefault(base(F['390x844']['names'][h[1]]),[0,0]); w[0]+=.2; w[1]=max(w[1],h[4])
            r['ppl']=sorted(ppl.items(),key=lambda x:-x[1][1])[:8]
        out.append((r,F))
    return out
NAME={'p54ryan':'Ryan','p53lily':'Lily','p54lily':'Lily','p53desmond':'Desmond','p54desmond':'Desmond','p54jason':'Jason','p54benny':'Benny','p54rose':'Rose','p54meiling':'Mei Ling','p54ravi':'Ravi','p54mala':'Mala','p52darren':'Darren','p53pim':'Pim','pho':'Pho','p5pho':'Pho','phoarrive':'Pho','phodrive':'Pho','p5jun':'Jun','p5koh':'Koh','e4ton':'Ton','p5zavier':'Zavier','p5collector':'the collector','p51grace':'Grace','p51marcus':'Marcus','p4mala':'Mala','p4ravi':'Ravi','p4amma':'Amma','e4jun':'Jun','p4oppress':'the spirit on her back','p4appa':'her husband','p4wander':'a wanderer','p4large':'the large one','e4white':'the woman in white','fmshadow':'his shadow','e4bench':'the woman at the bench',**{'e4dev'+c:'a devotee' for c in 'abcdefgh'},'lersichin':'Lersi Chin','firstmaster':'the first master','e4pong':'Pong','e4stall':'the woman in green','p5praiheavy':'the Prai who sits on him','p5praihide':'the Prai who hides','p5praicome':'the Prai who comes'}
WHO={'desmond53':'Desmond','lily53':'Lily','ryan54':'Ryan','jason54':'Jason','benny54':'Benny','rose54':'Rose','meiling54':'Mei Ling','pim53':'Pim','darren52':'Darren','pho':'Pho','marcus51':'Marcus','grace51':'Grace','collector5':'the collector','koh5':'Koh','jun5':'Jun','ton':'Ton','mala':'Mala','ravi':'Ravi','amma':'Amma','pong':'Pong','panoi':'Pa Noi','lersichin':'Lersi Chin','master4':'the master','cust2a':'a customer','devotee3':'a devotee'}
def runs2(R):      # stretches from two pages laid into one list
    out=[]
    for a,b in R:
        if out and a<=out[-1][1]+.45: out[-1]=(out[-1][0],max(out[-1][1],b))
        else: out.append((a,b))
    return out
def tables(ch):
    rows=filmrows(ch); T=['| film | s | shots | middle shot s | longest s | dead still, s | lens (degrees, a phone) | talk s | longest without a voice | faces in it on a phone (share of the picture\'s height at the most, seconds) |','|---|---|---|---|---|---|---|---|---|---|']; tot=0
    for r,F in rows:
        tot+=r['dur']; T.append('| %s | %.0f | %s | %s | %s | %s | %s | %.0f | %.1f at %.0f | %s |'%(r['film'],r['dur'],r.get('n','?'),'%.1f'%r['mid'] if 'mid' in r else '?','%.1f'%r['long'] if 'long' in r else '?','%d shots, %.0f'%(r['still'],r['stills']) if 'still' in r else '?','%.0f to %.0f'%r['fov'] if 'fov' in r else '?',r['talk'],r['gap'],r['gat'],', '.join('%s %.0f%% %.0f s'%(k,100*v[1],v[0]) for k,v in r.get('ppl',[])[:6]) or 'nobody'))
    T.append('| **all** | **%.0f** | | | | | | | | |'%tot); G=[]
    for r,F in rows:
        if not F: continue
        bits=[]; C={v:cutface(F,ch,r['film'],v) for v in VIEWS if v in F}; A={v:lostspeaker(F,ch,r['film'],v) for v in VIEWS if v in F}
        merge=lambda R: runs2(sorted(R))
        for (vs,nm) in ((('390x844','384x650'),'a phone'),(('1280x720',),'a desktop')):
            W={}
            for v in vs:
                for (k,e),rs in C.get(v,{}).items(): W.setdefault((NAME.get(k,k),e),[]).extend(rs)
            who={}
            for (k,e),rs in W.items(): who.setdefault(k,{}).setdefault(e,[]).extend(rs)
            for k,E in who.items():
                bits.append('%s: %s\'s face cut %s'%(nm,NAME.get(k,k),'; '.join('%s %s'%('at the eyes or below them' if e=='eyes out' else 'at the brow or the side',fmt(merge(rs),5)) for e,rs in sorted(E.items(),reverse=True))))
            sp={}
            for v in vs:
                for x in A.get(v,[]):
                    if x[4]=='beside the frame': sp[x[0]]=x
            for x in sorted(sp.values(),key=lambda q:q[2]): bits.append('%s: %s speaks out of the picture at %g, %g s (`%s`)'%(nm,WHO.get(x[1],x[1]),x[2],x[3],x[0]))
        cmp=compare(F)
        for k,w in (('phone empty, desktop has somebody','a phone shows nobody where a desktop does'),('desktop empty, phone has somebody','a desktop shows nobody where a phone does')):
            if cmp.get(k): bits.append('%s: %s'%(w,fmt(cmp[k],4)))
        G.append((r['film'],bits))
    return T,G
if __name__=='__main__':
    for ch in sys.argv[1:]:
        T,G=tables(ch); print('## '+ch); print('\n'.join(T)); 
        for f,b in G: print('-',f+':',' | '.join(b) if b else 'nothing found')
