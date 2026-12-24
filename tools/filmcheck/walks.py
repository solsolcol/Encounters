#!/usr/bin/env python3
"""walks.py · what walks.mjs wrote, read. python3 -I tools/filmcheck/walks.py <file.json> [paces|feet|turns|knees|steps ...]   (all five unless named)
  paces: each walk's length, its pace and take, when it is seen, how long that person then stands still, how far they turn before and after it
  feet:  how far a foot slides on the floor while it is down (2 cm is a planted foot; the last step of a walk may brush in a few more), and the hardest jerk of head, hips and hands in one picture
  turns: every turn on the spot, how fast, how far the feet slid and whether they were lifted (a body going round like a turntable: 20 cm and more, lifted nothing)
  knees: how far each knee bends and whether it points where the body goes, walking, starting, turning, standing; and how near a foot comes to pointing along its own shin (180 is along it)
  steps: every step HEARD against the foot SEEN: how long before or after the moment that foot is still on the floor it sounds, how many a minute, how many feet came down unheard"""
import json,sys,math
D=json.load(open(sys.argv[1])); WANT=sys.argv[2:] or ['paces','feet','turns','knees','steps']; ad=lambda a,b:(b-a+math.pi)%(2*math.pi)-math.pi; WHO={'cheryl':1,'zavier':2,'clerk':3}
def paces():
    for f,d in D.items():
        T=d['T']; R=d['R']; print('==',f,'%.1f s'%d['end'])
        ev=sorted((v,k) for k,v in T.items() if 0<=v<=d['end']+1)
        for q in sorted(d['W'],key=lambda q:(q['seen0'],q['who'] or '')):
            i={'cheryl':1,'zavier':2,'clerk':3}[q['who']]; dur=q['t1']-q['t0']; pace=q['len']/max(.05,dur-.65)
            # how long he/she then stands still in sight after arriving
            st=0; seen=[r for r in R if r[0]>=q['t1'] and r[i]]; last=None
            for r in R:
                if r[0]<q['t1']: last=r[i] or last; continue
                if not r[i] or (last and math.hypot(r[i][0]-last[0],r[i][1]-last[1])>0.06): break
                last=r[i]; st=r[0]-q['t1']
            ang=lambda a,b:abs((b-a+math.pi)%(2*math.pi)-math.pi)*57.3
            inn=lambda t:max([r[i][3] for r in R if r[i] and abs(r[0]-t)<=0.3 and len(r[i])>3] or [0])
            t0t='turn %3.0f'%ang(q['ry0'],q['hd0']) if q.get('ry0') is not None else 'turn   -'; t1t='turn %3.0f'%ang(q['hd1'],q['ryEnd']) if q.get('ryEnd') is not None else 'turn   -'
            near=[k for v,k in ev if abs(v-q['t0'])<0.6][:3]; na=[k for v,k in ev if abs(v-q['t1'])<0.6][:3]
            print('  %-7s %7.2f to %7.2f  %5.2f m  %.2f m/s  %-10s shown %.1f-%.1f  then still %.1f s  start %s seen %d ~%s | end %s seen %d ~%s'%(q['who'],q['t0'],q['t1'],q['len'],pace,q['take'],q['seen0'],q['seen1'],st,t0t,inn(q['t0']),','.join(near),t1t,inn(q['t1']),','.join(na)))
def feet():
    for f,d in D.items():
        R=d['R']
        for q in d['W']:
            i={'cheryl':1,'zavier':2}.get(q['who']); 
            if not i: continue
            X=[r for r in R if q['t0']-0.8<=r[0]<=q['t1']+0.9 and q['seen0']-0.02<=r[0]<=q['seen1']+0.02 and r[i] and len(r[i])>10]
            if len(X)<12: continue
            out=[]
            for o in (4,7):
                y=[r[i][o+1] for r in X]; base=min(y); run=[]
                for r in X+[None]:
                    if r is not None and r[i][o+1]<base+0.016: run.append(r)
                    else:
                        if len(run)>=5: 
                            a,b=run[1],run[-2]; out.append((math.hypot(b[i][o]-a[i][o],b[i][o+2]-a[i][o+2]),run[0][0],run[-1][0]))
                        run=[]
            out=[s for s in out if s[2]>q['t0']+0.05 and s[1]<q['t1']-0.05]
            mx=max(out) if out else (0,0,0); m=sum(s[0] for s in out)/max(1,len(out))
            # the greatest change of speed of head, hips and hands in one picture (a snap), in cm a picture
            sn={}
            for nm,o in (('head',10),('hips',13),('handL',16),('handR',19)):
                best=(0,0)
                for k in range(2,len(X)):
                    if X[k][0]-X[k-2][0]>0.08: continue
                    a,b,c=[X[k-j][i][o:o+3] for j in (2,1,0)]; v=100*math.sqrt(sum((c[n]-2*b[n]+a[n])**2 for n in range(3))); best=max(best,(v,X[k][0]))
                sn[nm]=best
            print('%-7s %-7s %6.1f-%6.1f %5.1f m  planted feet slide: middle %.1f cm, most %.1f cm at %.1f | jerk cm: %s'%(f,q['who'],q['t0'],q['t1'],q['len'],100*m,100*mx[0],mx[1],' '.join('%s %.1f@%.1f'%(k,*v) for k,v in sn.items())))
def turns():
    for f,d in D.items():
        R=d['R']
        for i,who in ((1,'cheryl'),(2,'zavier')):
            ws=[(q['t0']-0.9,q['t1']+0.9) for q in d['W'] if q['who']==who]; run=[]
            def end(run):
                if len(run)<4: return
                a=sum(ad(run[k-1][i][2],run[k][i][2]) for k in range(1,len(run)))*57.3
                if abs(a)<12: return
                pk=max(abs(ad(run[k-1][i][2],run[k][i][2]))/max(1e-3,run[k][0]-run[k-1][0]) for k in range(1,len(run)))*57.3; sl=0; lift=0
                for o in (4,7):
                    y0=min(r[i][o+1] for r in run); lift=max(lift,max(r[i][o+1] for r in run)-y0)
                    sl=max(sl,sum(math.hypot(run[k][i][o]-run[k-1][i][o],run[k][i][o+2]-run[k-1][i][o+2]) for k in range(1,len(run)) if run[k][i][o+1]<y0+0.012 and run[k-1][i][o+1]<y0+0.012))
                print('%-7s %-7s %7.2f to %7.2f  %4.0f degrees, fastest %3.0f a second, feet slid %4.1f cm while down, lifted %4.1f cm'%(f,who,run[0][0],run[-1][0],a,pk,sl*100,lift*100))
            for k in range(1,len(R)):
                a,b=R[k-1][i],R[k][i]; t=R[k][0]
                ok=a and b and len(a)>10 and len(b)>10 and not any(x<=t<=y for x,y in ws) and R[k][0]-R[k-1][0]<0.06 and abs(ad(a[2],b[2]))>0.004 and math.hypot(a[0]-b[0],a[1]-b[1])<0.02
                if ok: 
                    if not run: run=[R[k-1]]
                    run.append(R[k])
                else: end(run); run=[]
            end(run)
def knees():
    sub=lambda a,b:[a[i]-b[i] for i in range(3)]; dot=lambda a,b:sum(a[i]*b[i] for i in range(3)); ln=lambda a:math.sqrt(dot(a,a))
    tot={}
    for f,d in D.items():
        R=d['R']
        for i,who in ((1,'cheryl'),(2,'zavier')):
            win=[(q['t0'],q['t1'],'walk') for q in d['W'] if q['who']==who]
            prev=None
            for r in R:
                q=r[i]
                if not q or len(q)<40: prev=None; continue
                t=r[0]; steady=any(a+0.9<t<b-0.9 for a,b,_ in win); edge=any(a-0.8<t<b+1.6 for a,b,_ in win) and not steady; turn=prev is not None and abs(ad(prev,q[2]))>0.004 and not steady and not edge; prev=q[2]
                k='steady' if steady else 'start, stop' if edge else 'turning' if turn else 'standing'
                ry=q[2]; fw=(math.sin(ry),0,math.cos(ry)); lat=(math.cos(ry),0,-math.sin(ry))
                for side,(kn,hp,an,to) in enumerate(((22,28,34,4),(25,31,37,7))):
                    K,H,A=q[kn:kn+3],q[hp:hp+3],q[an:an+3]; th,sh=sub(K,H),sub(A,K); c=dot(th,sh)/(ln(th)*ln(sh)); flex=math.degrees(math.acos(max(-1,min(1,c))))
                    HA=sub(A,H); u=dot(th,HA)/dot(HA,HA); off=[th[j]-HA[j]*u for j in range(3)]; ang=math.degrees(math.atan2(dot(off,lat),dot(off,fw))) if ln(off)>0.03 else None
                    ft=sub(q[to:to+3],A); ank=math.degrees(math.acos(max(-1,min(1,-dot(sh,ft)/(ln(sh)*max(1e-6,ln(ft)))))))
                    e=tot.setdefault((who,k),{'n':0,'fmax':(0,),'side':(0,),'rev':0,'fl':[],'an':(0,)}); e['an']=max(e['an'],(ank,f,t,side)); e['n']+=1; e['fl'].append(flex); e['fmax']=max(e['fmax'],(flex,f,t,side)); 
                    if ang is not None: e['side']=max(e['side'],(abs(ang),f,t,side)); e['rev']+=abs(ang)>90
    for k,e in sorted(tot.items()): e['fl'].sort(); print('%-7s %-12s %6d legs  bent: middle %4.0f, most %4.0f at %s %.2f | knee aside of the way the body faces, most %4.0f at %s %.2f | backward %d | ankle opened to %3.0f at %s %.2f'%(k[0],k[1],e['n'],e['fl'][len(e['fl'])//2],e['fmax'][0],e['fmax'][1] if len(e['fmax'])>1 else '',e['fmax'][2] if len(e['fmax'])>1 else 0,e['side'][0],e['side'][1] if len(e['side'])>1 else '',e['side'][2] if len(e['side'])>1 else 0,e['rev'],e['an'][0],e['an'][1] if len(e['an'])>1 else '',e['an'][2] if len(e['an'])>1 else 0))
def steps():
    for f,d in D.items():
        H=d.get('H') or []
        if not H: continue
        R=d['R']; off=[]; lone=0; n=0; per=[]
        for i,who in ((1,'cheryl'),(2,'zavier')):
            X=[r for r in R if r[i] and len(r[i])>20]; ev=[]                      # (each time a toe that was going comes to rest)
            for o in (4,7):
                mv=False
                for a,b in zip(X,X[1:]):
                    if b[0]-a[0]>0.08: mv=False; continue
                    v=math.hypot(b[i][o]-a[i][o],b[i][o+2]-a[i][o+2])/(b[0]-a[0])
                    if v>0.55: mv=True
                    elif mv and v<0.12: ev.append(a[0]); mv=False
            hh=[h for h in H if h[1]==i]; n+=len(hh)
            for h in hh:
                q=min((abs(h[0]-e),h[0]-e) for e in ev) if ev else (9,9)
                if q[0]<0.35: off.append(q[1])
                else: lone+=1
            for e in ev:
                if not any(abs(h[0]-e)<0.35 for h in hh): per.append((who,e))
            for q in d['W']:
                if q['who']==who:
                    k=[h[0] for h in hh if q['t0']+0.5<h[0]<q['t1']-0.4 and q['seen0']<=h[0]<=q['seen1']]
                    if len(k)>3: print('  %-7s %-7s %6.1f-%6.1f  %3.0f steps a minute heard, walking %.2f m/s'%(f,who,k[0],k[-1],60*(len(k)-1)/(k[-1]-k[0]),q['len']/max(.05,q['t1']-q['t0']-.65)))
        off.sort(); L=[h for h in H if len(h)>5]; gaps=sorted(b[0]-a[0] for a,b in zip(L,L[1:]))
        for i,who in ((1,'cheryl'),(2,'zavier')):
            v=[h for h in L if h[1]==i]
            if v: print('  %-7s %-7s %3d heard, from %.2f to %.2f loud: %s'%(f,who,len(v),min(h[5] for h in v),max(h[5] for h in v),' '.join('%.0f:%s%.2f'%(h[0],h[4].replace('u55','')[0],h[5]) for h in v[::max(1,len(v)//14)])))
        again=sum(1 for a,b in zip(L,L[1:]) if a[4]==b[4]); under=len(H)-len(L)
        if off: print('%-7s %3d steps heard; against the foot seen: middle %+.0f ms, from %+.0f to %+.0f; %d with no foot, %d feet unheard %s; %d under a nearer one of the same instant; the two nearest in time %.0f ms; %d the same step twice running'%(f,n,1000*off[len(off)//2],1000*off[0],1000*off[-1],lone,len(per),' '.join('%s@%.1f'%p for p in per[:6]),under,1000*(gaps[0] if gaps else 0),again))
for w in WANT: print('==',w); globals()[w]()
