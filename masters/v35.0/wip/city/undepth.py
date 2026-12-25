# undepth.py <P|D> : the depth jobs' words (dp-<n>.txt in pic/) into pictures: the colour crop, the depth the focus read, the depth of the whole bodies, the depth at full size; and the difference of their outlines in pixels
import re,sys,base64,glob,numpy as np,cv2
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/'
for f in sorted(glob.glob(H+f'pic/dp-{sys.argv[1]}-*.txt')):
    s=open(f).read(); name=re.search(r'== (\S+)',s)
    if not name or 'IMG' not in s: print(f.split('/')[-1],s[:300]); continue
    name=name[1]; I={k:cv2.imdecode(np.frombuffer(base64.b64decode(b.split(',')[1]),np.uint8),1) for k,b in re.findall(r'IMG (\S+) (\S+)',s)}
    print('==',sys.argv[1],name); print('\n'.join(l[:420] for l in s.split('\n') if l.split(' ')[0] in ('SIZE','RT','PERSON','LISTS','no')))
    c=I['colour']; h,w=c.shape[:2]
    def z(m): q=m[:,:,2].astype(np.float64)*256+m[:,:,1]; return 0.2/np.maximum(1e-9,1-q/65535.0)
    Z={k:cv2.resize(z(I[k]).astype(np.float32),(w,h),interpolation=cv2.INTER_NEAREST) for k in I if k.startswith('depth')}
    zn=min(float(np.percentile(v,2)) for v in Z.values()); near={k:(v<zn*1.5).astype(np.uint8) for k,v in Z.items()}
    row=[]
    for k in ('depth','depthwhole','depthfull'):
        if k not in near: continue
        m=(c if k!='depthwhole' else I['colourwhole']).copy(); C,_=cv2.findContours(near[k],cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE); m=cv2.resize(m,None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST)
        for q in C: cv2.polylines(m,[q*4+2],True,(0,255,255),1)
        cv2.putText(m,k,(8,26),0,.8,(255,255,255),2); row.append(m)
        if 'depthfull' in near: d=near[k]!=near['depthfull']; print('  ',k,'differs from the full one in',int(d.sum()),'px; widest',int(2*cv2.distanceTransform(d.astype(np.uint8),cv2.DIST_L2,5).max()+.5) if d.any() else 0)
    cv2.imwrite(H+f'dp-{sys.argv[1]}-{name}.jpg',np.hstack(row),[1,92]); print('  ',np.hstack(row).shape)
