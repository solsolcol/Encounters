# feel.py <Claire|James>: the ten feelings as the actor's face makes them, silent: written as a table, drawn as a sheet
import sys; sys.path.insert(0,'port'); import numpy as np, os, json, csv
idn=sys.argv[1]; E=['rest','amazement','anger','cheekiness','disgust','fear','grief','joy','outofbreath','pain','sadness','fear-half','joy-half','pain-half','sadness-half']; T={}
for e in E:
    f=f'out/feel/{idn}-{e}.npz'
    if os.path.exists(f): Z=np.load(f); N=[str(q) for q in Z['names']]; T[e]=Z['w'][-20:].mean(0)
r=T['rest']; L=[]
def pair(w): 
    d={}
    for n,v in zip(N,w): k=n.replace('Left','').replace('Right',''); d.setdefault(k,[]).append(v)
    return {k:float(np.mean(v)) for k,v in d.items()}
R=pair(r); print(idn,'at rest:',' '.join(f'{k} {v:.2f}' for k,v in sorted(R.items(),key=lambda q:-q[1]) if v>0.06))
for e in T:
    if e=='rest': continue
    P=pair(T[e]); d={k:P[k]-R[k] for k in P}; print(f'{e:12s}',' '.join(f'{k} {v:+.2f}' for k,v in sorted(d.items(),key=lambda q:-abs(q[1])) if abs(v)>0.06)); L.append([e]+[round(P[k],3) for k in P])
w=csv.writer(open(f'out/feelings-{idn}.csv','w')); w.writerow(['feeling']+list(P)); w.writerow(['rest']+[round(R[k],3) for k in P]); w.writerows(L)
import draw as D, cv2
I=[]
for e in [q for q in E if q in T and 'half' not in q and q!='rest']:
    im=D.frame(T[e],N,460,crop=(0,-0.4,10.4),on=idn); cv2.putText(im,e,(6,20),cv2.FONT_HERSHEY_SIMPLEX,0.6,(255,255,255),1,cv2.LINE_AA); I.append(im)
cv2.imwrite(f'out/feel-{idn}.png',np.vstack([np.hstack(I[:5]),np.hstack(I[5:10])])); print(len(I))
