# table.py: the cast's numbers, all counted: lines and seconds; seconds said in a film with that person's own face in the picture (turned within 75 degrees, 60 px or more of a phone's 1,688), how large; seconds any face of theirs is readable (120 px or more) at all; lines said in play beside the player; heard only
import json,re,collections,glob,sys
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; sys.path.insert(0,F)
from cast import P,H,NAMED; from films import lines,V,ROW
f2p={}
for k,v in P.items():
    for f in v['files']: f2p[f if f=='lb' else f+'.glb']=k
for m in H['ghost.glb']['meshes']: f2p.setdefault('?%d:%d'%(m['verts'],m['tris']),'ghost')      # (her file has no name of its own in the scans: known by her pieces)
V2P={w:k for k,v in P.items() for w in v['voices']}
S={k:dict(lines=0,secs=0.0,ch=collections.OrderedDict(),film=0.0,on=0.0,big=0.0,px=[],maxpx=0,maxat='',vis120=0.0,vis240=0.0,play=0.0,heard=0.0,chs=set()) for k in P}
infilm=set(); FAR=re.compile(r'phone|call\b|on speaker|voice note|through the wall|loudhailer|loudspeaker|speaker system|over the PA|the tower|message',re.I)
for ch,fl,vid,r,sm,tel in lines():
    k=V2P.get(r['who']); infilm.add((r['id'])); 
    if not k: continue
    s=S[k]; s['film']+=len(sm)/10
    for q in sm:
        b=[h for h in q[3] if f2p.get(h[0])==k and abs(h[3])<=1 and abs(h[4])<=0.8 and h[5]<=75]
        if b:
            h=max(b,key=lambda h:h[2])
            if h[2]>=60: s['on']+=0.1; s['px'].append(h[2])
            if h[2]>=120: s['big']+=0.1
for r in V['rows']:
    k=V2P.get(r['who'])
    if not k: continue
    s=S[k]; sec=float(r['secs'] or 0); s['lines']+=1; s['secs']+=sec; s['ch'].setdefault(r['ch'],[0,0.0]); s['ch'][r['ch']][0]+=1; s['ch'][r['ch']][1]+=sec
    if r['id'] not in infilm:
        if FAR.search(r['where'] or '') : s['heard']+=sec
        else: s['play']+=sec
for p in sorted([x for x in glob.glob(F+'run/out/*.json') if '/near-' not in x and '-first' not in x]):
    d=json.load(open(p))
    for fl,f in d['films'].items():
        for q in f['samples']:
            best={}
            for h in q[3]:
                k=f2p.get(h[0]); 
                if not k or abs(h[3])>1 or abs(h[4])>0.8 or h[5]>75: continue
                if k not in best or h[2]>best[k][2]: best[k]=h
            for k,h in best.items():
                s=S[k]; s['chs'].add(d['ch'])
                if h[2]>=120: s['vis120']+=0.1
                if h[2]>=240: s['vis240']+=0.1
                if h[2]>s['maxpx']: s['maxpx']=h[2]; s['maxat']=f"{d['ch']} {fl.replace('END_','ending ')} {h[1]} m, lens {q[1]:.0f}"
def med(a): a=sorted(a); return a[len(a)//2] if a else 0
for k,s in S.items():
    s['medpx']=med(s['px']); del s['px']; s['named']=sorted(c for c,l in NAMED.items() if any(f in l for f in P[k]['files'])); s['chs']=sorted(s['chs'])
json.dump(S,open(F+'table.json','w'),indent=1,default=list)
if __name__=='__main__':
    done=sorted(x.split('/')[-1][:-5] for x in [x for x in glob.glob(F+'run/out/*.json') if '/near-' not in x and '-first' not in x]); print('chapters scanned',len(done),' '.join(done))
    print('person        lines  secs | film  on-screen  >=120px  median | play  heard | readable at all  >=240 | largest')
    for k,s in sorted(S.items(), key=lambda kv:-(kv[1]['on']+kv[1]['play']*0.6*(k!='zavier')+0.2*kv[1]['vis120'])):
        print(f"{k:13}{s['lines']:5}{s['secs']:7.0f} |{s['film']:6.0f}{s['on']:9.0f}{s['big']:9.0f}{s['medpx']:8} |{s['play']:6.0f}{s['heard']:6.0f} |{s['vis120']:8.0f}{s['vis240']:8.0f} |{s['maxpx']:5} {s['maxat']}")
