# framing.py (PLAN-C) · from frames-<key>.json: which shots lose a person on a phone, cut a head, or stand without the one they show on a desktop
import json,glob,sys,os
import sys
P=(sys.argv[1].rstrip('/')+'/') if len(sys.argv)>1 else './'   # the folder the counting scripts wrote into
F={os.path.basename(f)[7:-5]:json.load(open(f)) for f in glob.glob(P+'farm/**/frames-*.json',recursive=True)}
K='e3c5 e3c4 e3c3 e3c2 e3c1 e2c5 e2c4 e2c3 e2c2 e2c1 ch5 ch4 ch3 ch2 ch1'.split(); VW=['p844','p650','d720','d1080']
def at(film,t):   # the shot of this view that holds time t
    r=None
    for s in film['shots']:
        if s['t0']<=t+0.05: r=s
    return r
out={}
for k in (sys.argv[1:] or K):
    D=F.get(k)
    if not D: print(k,'none yet'); continue
    V=D['views']; print('\n==',k); out[k]=[]
    for film in V['d1080']:
        if any((film not in V[v]) or V[v][film].get('error') for v in VW): print('  ',film,{v:(V[v].get(film) or {}).get('error','missing') for v in VW if (film not in V[v]) or V[v][film].get('error')}); 
        ref=V['d1080'].get(film)
        if not ref or ref.get('error'): continue
        lines=[]
        for s in ref['shots']:
            vis=s['n']-s['dark']
            if vis<5: continue
            tm=s['t0']+s['secs']/2; row={}
            for v in VW:
                q=V[v].get(film)
                if not q or q.get('error'): continue
                x=at(q,tm); 
                if x: row[v]=x
            who=set()
            for v,x in row.items():
                for n,w in x['who'].items():
                    if w[4]>=0.08 and w[1]>=0.25*max(1,x['n']-x['dark']): who.add(n)
            for n in who:
                def sh(v): 
                    x=row.get(v); w=x and x['who'].get(n); return (w[1]/max(1,x['n']-x['dark']), w[2]/max(1,w[1]), w[3]/max(1,w[1]), w[4]) if w else (0,0,0,0)
                a={v:sh(v) for v in row}
                dk=max(a.get('d1080',(0,))[0],a.get('d720',(0,))[0]); ph=max(a.get('p844',(0,))[0],a.get('p650',(0,))[0])
                if dk>=0.25 and ph<0.10: lines.append((s['t0'],s['secs'],n,'LOST on a phone',dk,ph,a.get('d1080',(0,0,0,0))[3]))
                elif dk>=0.4 and ph<0.45*dk: lines.append((s['t0'],s['secs'],n,'half lost on a phone',dk,ph,a.get('d1080',(0,0,0,0))[3]))
                for v in row:
                    if a[v][0]>=0.2 and a[v][1]>=0.35 and a[v][3]>=0.1: lines.append((s['t0'],s['secs'],n,'top of head under the bar on '+v,a[v][0],a[v][1],a[v][3]))
                    if a[v][0]>=0.2 and a[v][2]>=0.45 and a[v][3]>=0.1: lines.append((s['t0'],s['secs'],n,'cut by the side on '+v,a[v][0],a[v][2],a[v][3]))
        if lines:
            print('  ',film)
            seen={}
            for l in lines: seen.setdefault((l[0],l[1],l[2]),[]).append(l[3:])
            for (t0,d,n),q in seen.items(): print('     %5.1f +%4.1fs %-16s %s'%(t0,d,n,'; '.join('%s (%.2f/%.2f, %.2f of the frame)'%x for x in q))); out[k].append([film,t0,d,n,q])
json.dump(out,open(P+'framing.json','w'))
