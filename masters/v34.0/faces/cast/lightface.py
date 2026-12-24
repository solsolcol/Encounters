# lightface.py: seconds a readable face (120 px or more, turned to the lens) is drawn from a person's LIGHTER body, chapter by chapter: there a moving face would not be seen unless the full body (or a face of its own) is drawn
import json,glob,collections,sys
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; sys.path.insert(0,F)
import cast; P=cast.P; X=json.load(open(F+'facts.json')); f2p={f+'.glb':k for k,v in P.items() for f in v['files']}
A=collections.defaultdict(lambda: collections.Counter()); B=collections.Counter(); N={}
for p in sorted(glob.glob(F+'run/out/*.json')):
    if '/near-' in p or '-first' in p: continue
    d=json.load(open(p))
    for fl,f in d['films'].items():
        for q in f['samples']:
            best={}
            for h in q[3]:
                k=f2p.get(h[0])
                if not k or abs(h[3])>1 or abs(h[4])>.8 or h[5]>75 or h[2]<120: continue
                if k not in best or h[2]>best[k][2]: best[k]=h
            for k,h in best.items():
                full=P[k]['files'][0]+'.glb'; isf=h[0]==full or h[0] in ('p5pho.glb','p5zavierh.glb'); B[(d['ch'],isf)]+=0.1; N[(d['ch'],k,h[0])]=min(N.get((d['ch'],k,h[0]),9),h[1])
                if not isf and X[k]['wave'] in (0,1,2,3): A[d['ch']][(k,h[0])]+=0.1
for c in sorted(A): print(c,'from the full body %.0f s, from a lighter one %.0f s'%(B[(c,True)],B[(c,False)]),{k[1][:-4]:'%.0f s, nearest %.2f m'%(v,N[(c,k[0],k[1])]) for k,v in A[c].most_common(9) if v>=1})
