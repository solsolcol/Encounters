#!/usr/bin/env python3
"""tint.py <pictures>/s <his>/s ch[:film] .. · BY WHAT EACH COLOUR OF A PLACE'S LIGHT IS MULTIPLIED TO STAND IN HIS (2 Jan 2027, R360): moment by moment the middle of all points, his over ours, red green blue, as light and not as the screen's numbers (people and lamps fall out of a middle), for the whole picture, its upper and its lower half; then the middle of the film.
   What is the same in both halves belongs to the hour (amb, tone, the lamps' own colour); what the lower half alone asks is the ground's paint (`paints` of ctx.props.place). One paint is measured on a patch of it that lies in both pictures."""
import cv2,glob,sys,re,numpy as np
A,B=sys.argv[1:3]; lin=lambda v:(v/255)**2.2
for a in sys.argv[3:]:
    c,_,f=a.partition(':'); G=[]
    for p in sorted(glob.glob('%s/%s/%s-%s*.jpg'%(A,c,c,f))):
        n=p.split('/')[-1]; g=(glob.glob('%s/%s/%s'%(B,c,re.sub(r'-\d\.jpg$','-*.jpg',n)))+[''])[0]
        if not g: continue
        x=cv2.imread(p).astype(np.float32); y=cv2.imread(g).astype(np.float32); x=lin(cv2.blur(x,(7,7)))[...,::-1]; y=lin(cv2.blur(y,(7,7)))[...,::-1]; h=x.shape[0]; m=(x.min(2)>.004)&(y.min(2)>.002)&(x.max(2)<.8)&(y.max(2)<.8); r=lambda q:[float(np.median((y[...,k]/x[...,k])[q])) for k in range(3)] if q.sum()>400 else [0,0,0]
        up=m.copy(); up[h//2:]=0; lo=m.copy(); lo[:h//2]=0; W,U,L=r(m),r(up),r(lo); G.append(W); print('%-26s whole %.2f %.2f %.2f | above %.2f %.2f %.2f | below %.2f %.2f %.2f'%(n[:-6].replace('-phone',''),*W,*U,*L))
    G=np.array([g for g in G if g[1]>0]); print('== %s: the middle of %d: %s   as a colour alone (green 1): %s'%(a,len(G),np.round(np.median(G,0),2).tolist(),np.round(np.median(G/G[:,1:2],0),3).tolist()))
