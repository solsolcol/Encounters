# where the skin is squeezed (red) by a movement: the least stretch of each of the kit's triangles, 1 = as at rest
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *
T=part('face'); X=NEU*0.01
def least(V):
    a,b=X[T[:,1]]-X[T[:,0]],X[T[:,2]]-X[T[:,0]]; e1=a/np.linalg.norm(a,axis=1,keepdims=True); n=np.cross(a,b); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-15); e2=np.cross(n,e1); D=np.stack([np.stack([(a*e1).sum(1),(b*e1).sum(1)],1),np.stack([(a*e2).sum(1),(b*e2).sum(1)],1)],1); d=np.stack([V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]],2); J=d@np.linalg.inv(D); s=np.linalg.svd(J,compute_uv=False); return s[:,1],s[:,0]
lm=np.load(F+'/ict/mp478.npz'); 
def show(w,yaw=0):
    V=X+sum(EXP[EI[n]]*v for n,v in w.items())*0.01; lo,hi=least(V); c=np.zeros(len(NEU)); k=np.zeros(len(NEU))
    for i in range(3): np.add.at(c,T[:,i],np.clip(1-lo,0,1)); np.add.at(k,T[:,i],1)
    c=c/np.maximum(k,1); col=np.zeros((len(NEU),3)); t=np.clip(c/0.45,0,1)[:,None]; col[:]=np.array([0.5,0.42,0.38])*(1-t)+np.array([0.85,0.03,0.02])*t; im,_=draw(X,part('face','head'),col,yaw,np.array([0,-0.012,0.05]),88,5.5,asp=1.32,ss=2); return im,c
B=lambda n,v=1.0:{n+'_L':v,n+'_R':v}
rows=[('smile',B('mouthSmile')),('cheek',B('cheekSquint')),('sneer',B('noseSneer')),('browDown',B('browDown'))]; save(np.concatenate([show(w)[0] for _,w in rows],1),F+'/pic/strain-a.png')
rows=[('browInner',B('browInnerUp')),('browOuter',B('browOuterUp')),('frown',B('mouthFrown')),('shrugLower',dict(mouthShrugLower=1,mouthShrugUpper=1))]; save(np.concatenate([show(w)[0] for _,w in rows],1),F+'/pic/strain-b.png')
P=lm['p']*1000
for n,w in (('smile',B('mouthSmile')),('sneer',B('noseSneer')),('cheek',B('cheekSquint'))):
    _,c=show(w); f=np.arange(9409); out=[]
    for y in range(20,-60,-8):
        m=(np.abs(NEU[f,1]*10-y)<2.5)&(NEU[f,0]*10>12)&(NEU[f,0]*10<62)&(NEU[f,2]>4); i=f[m][c[f][m].argmax()] if m.any() else None; out.append((y,round(float(NEU[i,0]*10),0),round(float(c[i]),2)))
    print(n,'left side: height, the most squeezed place across, how much:',out)
print('the tool\'s points on the kit (mm): ',{i:P[i].round(0).tolist() for i in (358,423,426,436,432,422,291,279,331,371,355)})
