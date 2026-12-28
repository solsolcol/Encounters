# silent.py <board>/<film> <out folder>: the pictures of a film in their order, nothing written on them: a row a picture, as it begins, goes on and ends. phone-1.jpg.. and desktop-1.jpg.. ; ME.md beside it (for MAIN alone): a line a picture, its second, what the viewer should have from it (board.json: why)
import sys,json,os,re,glob; import cv2,numpy as np
src,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True)
for f in glob.glob(out+'/*'): os.remove(f)
B=json.load(open(src+'/board.json')); GAP=14; md=[]
for side,name,w,rows,cols in (('phone','phone',430,4,2),('desk','desktop',760,6,1)):
    if side not in B: continue
    P=B[side]['pics']; shots={}
    for p in P: shots.setdefault(p['i'],[]).append(p)
    order=sorted(shots); tiles=[]
    md.append('## %s'%name)
    for k,i in enumerate(order):
        ps=sorted(shots[i],key=lambda p:p['n']); row=[]
        for p in ps:
            im=cv2.imread(os.path.join(src,p['file'])); H,W=im.shape[:2]; g=im.max(axis=2).max(axis=1); y0,y1=int(H*0.11),int(H*0.89)
            im=im[y0:y1]; h=int(round(im.shape[0]*w/im.shape[1])); row.append(cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA))
        if len(row)==6: extra=row[3:]; row=row[:3]
        else: extra=None
        while len(row)<3: row.append(np.full_like(row[0],70))      # (a shot of under a second and a third has two pictures: the third place is grey, never black: MAIN took it for a black picture of the film)
        tiles.append(np.hstack([c for r in row for c in (r,np.full((row[0].shape[0],4,3),18,np.uint8))][:-1]))
        if extra: tiles.append(np.hstack([c for r in extra for c in (r,np.full((extra[0].shape[0],4,3),18,np.uint8))][:-1]))
        md.append('%d · %.1f s · %s'%(k+1,ps[0]['t0'],ps[0].get('why') or ''))
    n=rows*cols; s=1
    for a in range(0,len(tiles),n):
        t=tiles[a:a+n]; W0=max(x.shape[1] for x in t); lines=[]
        for b in range(0,len(t),cols):
            r=t[b:b+cols]
            while len(r)<cols: r.append(np.full((t[0].shape[0],W0,3),18,np.uint8))
            lines.append(np.hstack([c for x in r for c in (x,np.full((x.shape[0],34,3),18,np.uint8))][:-1])); lines.append(np.full((GAP,lines[-1].shape[1],3),18,np.uint8))
        q=np.vstack(lines[:-1]); cv2.imwrite('%s/%s-%d.jpg'%(out,name,s),q,[1,90]); print(name,s,q.shape); s+=1
open(out+'.md','w').write('\n'.join(md)+'\n')
