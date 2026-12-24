# morphstats.py: how much of each face each shape moves, by how far, what is wasted in three.js's texture, and how many truly different movements there are
import numpy as np, json, sys, glob
D='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-engine/dump/'
for nm in ('p55zavh','p55cherylh','p55clerk'):
    for q in json.load(open(D+nm+'.json')):
        n=q['n']; P=np.fromfile(D+q['id']+'.pos.f32','f4').reshape(-1,3); sc=np.array(q['world']).reshape(4,4)[0:3,0:3]; s=np.linalg.norm(sc[0])
        T=[np.fromfile(D+q['id']+f'.t{k}.f32','f4').reshape(-1,3) for k in range(q['targets'])]
        ext=(P.max(0)-P.min(0))*s
        print(f"== {q['id']}  vertices {n}  triangles {q['tris']:.0f}  box {ext[0]*100:.1f} x {ext[1]*100:.1f} x {ext[2]*100:.1f} cm (node scale {s:.5f})")
        any_=np.zeros(n,bool); tot=0
        for k,t in enumerate(T):
            L=np.linalg.norm(t,axis=1)*s*1000; mv=L>0.02; any_|=mv; tot+=mv.sum()
            print(f"   {q['names'][k]:7s} moves {mv.sum():6d} ({100*mv.mean():4.1f}%)  most {L.max():5.2f} mm  mean of the moved {L[mv].mean() if mv.any() else 0:4.2f} mm")
        print(f"   any shape moves {any_.sum()} ({100*any_.mean():.1f}%); sum over shapes {tot} = {tot/n/len(T)*100:.1f}% of all vertex-shape pairs")
        if 'face' in q['id']:
            M=np.stack([t.ravel()*s*1000 for t in T]); u,sv,v=np.linalg.svd(M,full_matrices=False); e=np.cumsum(sv**2)/np.sum(sv**2); print('   energy kept by the first k directions:',' '.join(f'{x:.4f}' for x in e))
