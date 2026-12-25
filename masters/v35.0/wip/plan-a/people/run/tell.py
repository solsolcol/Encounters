# tell.py <lab out.json> [film]: the bodies as the chapter has them against the bodies as drawn, in numbers
import json,sys,math
J=json.load(open(sys.argv[1])); only=sys.argv[2:] ; D=J['ms']/1000
def cut(a,b): return abs(a[6]-b[6])>6 or math.dist(a[:3],b[:3])>0.25+5*D or math.degrees(math.acos(max(-1,min(1,sum(a[i]*b[i] for i in (3,4,5))))))>9+260*D
for f,F in J['films'].items():
    if only and f not in only: continue
    R=F['R']; N=sorted({n for r in R for n in (r['raw'] or {})})
    for n in N:
        out=[]
        for st in ('raw','laid'):
            Q=[(r[st] or {}).get(n) for r in R]; ys=sorted(q['leg'][s][0][1] for q in Q if q for s in (0,1)); 
            if not ys: out.append(None); continue
            fl=ys[len(ys)//20]; slide=[0,0]; worst=0; wt=0; run=[0,0]; downT=0; snaps=[]; sup=0; supT=0; secs={}; knee=0; kt=0; bothup=0; jerk=0; jt=0; sp=[]; last=None; walk=0; skw=0
            for i in range(1,len(Q)):
                a,b=Q[i-1],Q[i]
                if not a or not b or cut(R[i-1]['cam'],R[i]['cam']): run=[0,0]; continue
                v=math.hypot(b['g'][0]-a['g'][0],b['g'][2]-a['g'][2])/D; how=(R[i]['lib']['who'].get(n) or {}).get('how') if R[i]['lib'] else None
                lo=[math.hypot(b['leg'][s][0][0]-a['leg'][s][0][0],b['leg'][s][0][2]-a['leg'][s][0][2]) for s in (0,1) if a['leg'][s][0][1]<fl+0.03 and b['leg'][s][0][1]<fl+0.03]
                if lo: sup+=min(lo); supT+=D; e=int(R[i]['t']); secs[e]=secs.get(e,0)+min(lo)
                for s in (0,1):
                    p,q=a['leg'][s][0],b['leg'][s][0]
                    if p[1]<fl+0.02 and q[1]<fl+0.02:
                        d=math.hypot(q[0]-p[0],q[2]-p[2]); slide[s]+=d; run[s]+=d; downT+=D
                        if run[s]>worst: worst=run[s]; wt=R[i]['t']
                    else: run[s]=0
                m=[max(abs(x-y) for x,y in zip(u,w)) for u,w in zip(a['q'],b['q'])]; k=sum(m)/len(m)
                if k>0.10+1.9*D or max(m)>0.45+9*D or math.dist(a['g'][:3],b['g'][:3])>0.05+2.6*D: snaps.append(round(R[i]['t'],2))
                if how and how['stand']>0.8:
                    kk=max(b['leg'][0][2],b['leg'][1][2]); 
                    if kk>knee: knee=kk; kt=R[i]['t']
                if min(b['leg'][0][0][1],b['leg'][1][0][1])>fl+0.05: bothup+=1
                h=[b['hips'][j]-a['hips'][j] for j in (0,1,2)]
                if last: 
                    ac=math.dist(h,last)/D/D
                    if ac>jerk: jerk=ac; jt=R[i]['t']
                last=h
            wk=max(secs.items(),key=lambda x:x[1]) if secs else (0,0); out.append(dict(sup=round(sup*100,1),supS=round(sup*100/max(1e-6,supT),1),wk=wk,slide=round(sum(slide)*100,1),perS=round(sum(slide)*100/max(1e-6,downT),1),worst=round(worst*100,1),at=round(wt,1),snaps=len(snaps),first=snaps[:4],knee=knee,kt=round(kt,1),up=bothup,hipsJerk=round(jerk,1),jt=round(jt,1)))
        # stoop, as the motion check tells it: standing (no walk, seat or fall), a knee bent more than 40 degrees for half a second or more, unless the other leg is straight and they stand at their full height; or the head under 0.93 of their own standing height
        for k,st in enumerate(('raw','laid')):
            H=sorted(q['head'][1]-min(q['leg'][0][0][1],q['leg'][1][0][1]) for r in R for q in [(r[st] or {}).get(n)] if q and r['lib'] and (r['lib']['who'].get(n) or {}).get('how',{}).get('stand',0)>0.95)
            if not H or not out[k]: continue
            full=H[int(len(H)*0.9)]; run=0; tot=0; first=None
            for r in R:
                q=(r[st] or {}).get(n); w=(r['lib']['who'].get(n) or {}) if r['lib'] else {}; bad=False
                if q and w.get('how',{}).get('stand',0)>0.95 and w.get('speed',0)<0.12:
                    kk=sorted((q['leg'][0][2],q['leg'][1][2])); h=q['head'][1]-min(q['leg'][0][0][1],q['leg'][1][0][1]); bad=(kk[1]>40 and not (kk[0]<15 and h>0.985*full)) or h<0.93*full
                if bad: run+=D
                else:
                    if run>=0.5: tot+=run; first=first or round(r['t']-run,1)
                    run=0
            out[k]['stoop']=(round(tot,1),first)
        dh=[(math.dist((r['raw'] or {})[n]['head'],(r['laid'] or {})[n]['head']),r['t']) for r in R if n in (r['raw'] or {}) and n in (r['laid'] or {})]; m=max(dh) if dh else (0,0)
        print('%s %-6s %-8s'%(J['ch'],f,n),'| head moved at most %.1f cm (%.1f s)'%(m[0]*100,m[1]))
        for st,o in zip(('as it was','as drawn '),out):
            if o: print('   ',st,'the foot he stands on slid %6.1f cm (%4.1f cm a second; worst second %4.1f cm at %d s) | snaps %d %s | knee standing %.0f (%.1f s) | stoops %s s | both feet up %d frames | hips jerk %.0f m/s2 (%.1f s)'%(o['sup'],o['supS'],o['wk'][1]*100,o['wk'][0],o['snaps'],o['first'],o['knee'],o['kt'],'%.1f%s'%(o.get('stoop',(0,None))[0],' (from %s)'%o['stoop'][1] if o.get('stoop') and o['stoop'][1] else ''),o['up'],o['hipsJerk'],o['jt']))
if J['errs']: print('ERRS',J['errs'][:3])
