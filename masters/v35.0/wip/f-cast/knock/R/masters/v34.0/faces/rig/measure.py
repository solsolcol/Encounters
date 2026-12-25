# measure.py <who> [pairs] · WHAT A PICTURE CAN HIDE: every movement alone (and two by two): skin turned over, the skin's inside or the world seen through it, the mouth's inside outside the lips, the join with the body
import sys,time,json; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from expr import *; from matplotlib.path import Path; import itertools
who=sys.argv[1]; r=Full(who); f=r.f; T=f.T; V0=f.V; C=centre(r)
def tn(V): n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); a=np.linalg.norm(n,axis=1); return n/np.maximum(a[:,None],1e-18),a
n0,a0=tn(V0); big=a0>2e-8; pr=f.pairs; ends=np.argsort(V0[pr[:,0],0])
def read(k,yaws=(0,),K=3.0):
    V,_=r.skin(k); n,a=tn(V); over=big&((n*n0).sum(1)<0); fr=over&(n0[:,2]>0.2); q=a[big]/a0[big]; out=dict(over=int(fr.sum()),stretch=round(float(np.percentile(q,99.9)),1),squeeze=round(float(np.percentile(q,0.1)),2),join=round(float(np.linalg.norm((V-V0)[f.on],axis=1).max()*1000),3))
    u,l=V[pr[ends,0]],V[pr[ends,1]]; gap=(u-l)[:,1]*1000; out['gap']=round(float(gap.max()),1)
    for y in yaws:
        im,info=r.draw(k,y,C,80,K,asp=1.25,mode='shape',ss=1,lash=False); id_,b=info['ident'],info['back']; H,W=id_.shape; a_=np.radians(y); X,Y=np.meshgrid((np.arange(W)+0.5-W/2)/K/1000,(H/2-np.arange(H)-0.5)/K/1000)
        pj=lambda P:np.column_stack([(P-C)[:,0]*np.cos(a_)+(P-C)[:,2]*np.sin(a_),(P-C)[:,1]]); poly=Path(np.vstack([pj(u),pj(l)[::-1]])); lipin=poly.contains_points(np.column_stack([X.ravel(),Y.ravel()]),radius=0.0009).reshape(H,W)|poly.contains_points(np.column_stack([X.ravel(),Y.ravel()]),radius=-0.0009).reshape(H,W)
        px=1/K/K; out['inside%d'%y]=round(float((b&(id_==1)).sum()*px),1); out['mouthout%d'%y]=round(float(((id_==3)&~lipin).sum()*px),1); hull=(id_==1); out['holes%d'%y]=round(float(((id_==0)&(np.roll(hull,2,0)&np.roll(hull,-2,0)&np.roll(hull,2,1)&np.roll(hull,-2,1))).sum()*px),1)
    return out
t=time.time(); rest=read({},(0,40)); print(who,'AT REST',rest)
names=[n for n in r.names2 if not n.startswith('fold') and not n.startswith('eyeLook') and not n.startswith('eyeBlink')]; single={}
base=lambda n:({'jawOpen':0.6,'mouthClose':0.6} if n=='mouthClose' else {n:0.6} if n=='jawOpen' else {n:1.0})
for n in names: single[n]=read(base(n),(0,40)); 
bad=lambda o,z:o['over']>z['over']+12 or any(o[k]>z[k]+1.0 for k in o if k[:6] in('inside','moutho','holes0','holes4')) or o['join']>0.05
print('ONE BY ONE (over = triangles turned over that faced us; inside, mouthout, holes in square mm; gap at the lips mm):')
for n,o in single.items(): print('  %-18s'%n,'  BAD ' if bad(o,rest) else '      ',o)
json.dump(dict(rest=rest,single=single),open(F+'/measure-%s.json'%who,'w'),indent=0); print('%.0f s'%(time.time()-t))
if len(sys.argv)>2:
    M=['browInnerUp','browDown','browOuterUp','eyeSquint','eyeWide','cheekSquint','noseSneer','mouthSmile','mouthFrown','mouthDimple','mouthPress','mouthStretch','mouthUpperUp','mouthLowerDown']; S1=['jawOpen','jawForward','jawLeft','mouthPucker','mouthFunnel','mouthLeft','mouthRollLower','mouthRollUpper','mouthShrugLower','mouthShrugUpper']; G={n:B(n,0.8) for n in M}; G.update({n:{n:0.45 if n=='jawOpen' else 0.8} for n in S1}); out={}
    for a,b in itertools.combinations(G,2):
        o=read(mix(G[a],G[b]),(0,)); out[a+' + '+b]=o
    B_=[(k,o) for k,o in out.items() if bad(o,rest)]; print('TWO BY TWO:',len(out),'pairs,',len(B_),'to look at'); [print('  ',k,o) for k,o in sorted(B_,key=lambda q:-(q[1]['over']+20*q[1]['mouthout0']+20*q[1]['inside0']))[:40]]; json.dump(out,open(F+'/pairs-%s.json'%who,'w'),indent=0); print('%.0f s'%(time.time()-t))
