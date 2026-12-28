# body.py : a whole body drawn from the front, the lighter one beside the near one
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from rv import *
class Body(Head):
    def __init__(s,f):
        k=D+'d/'+os.path.basename(f)[:-4]+'-%d'%int(os.path.getmtime(f)); s.f=f
        if not os.path.exists(k+'/list.json'): subprocess.run(['node',D+'dump.mjs',f,k],check=True,stdout=subprocess.DEVNULL)
        s.L=json.load(open(k+'/list.json')); s.P={}; r=lambda i,e,t,c: np.fromfile(k+'/%d.%s'%(i,e),t).reshape(-1,c); ims={}
        for l in s.L:
            i=l['id']; q=dict(l); q['pos']=r(i,'pos',np.float32,3); q['idx']=r(i,'idx',np.uint32,3).astype(np.int32); q['tg']=None
            for e,c in (('nor',3),('uv',2),('col',4)): q[e]=r(i,e,np.float32,c) if os.path.exists(k+'/%d.%s'%(i,e)) else None
            q['im']=None
            if l['img'] is not None:
                if l['img'] not in ims: ims[l['img']]=cv2.imdecode(np.fromfile(k+'/img%d'%l['img'],np.uint8),cv2.IMREAD_UNCHANGED)
                q['im']=ims[l['img']]
            s.P.setdefault(l['name'],q)
        p=np.concatenate([q['pos'] for q in s.P.values()]); s.lo,s.hi=p.min(0),p.max(0); s.mm=1700/(s.hi[1]-s.lo[1]); s.c=(s.lo+s.hi)/2
if __name__=='__main__':
    R=[]
    for f in sys.argv[2:]: b=Body(f); print(f.split('/')[-1],b.lo,b.hi,{n:(q['N'],len(q['idx'])) for n,q in b.P.items()}); at=b.c.copy(); at[1]=b.lo[1]+(b.hi[1]-b.lo[1])*.72; R.append(see(b,at=at,half=(330,430),k=1.6))
    cv2.imwrite(sys.argv[1],np.hstack(R))
