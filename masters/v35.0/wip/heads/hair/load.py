import json,numpy as np,cv2
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'
class Head:
    def __init__(s,who='ryan',d=None):
        D=s.D=d or H+'dump4/%s-p54%shf/'%(who,who); X=s.X=json.load(open(D+'raw.json')); raw=open(D+'raw.bin','rb').read(); s.SC=json.load(open(D+'index.json'))['scale']*1000
        def g(k,c):
            t,o,n=X['arrays'][k]; return np.frombuffer(raw,np.float32 if t=='f' else np.uint32,n,o).reshape(-1,c).copy()
        s.g=g; s.P={}
        for p in X['pieces']:
            q=s.P[p]={}
            for k,c in (('pos',3),('uv',2),('ix',3),('nor',3),('uv1',2)):
                if p+'_'+k in X['arrays']: q[k]=g(p+'_'+k,c)
            q['pos']=q['pos']*s.SC
        s.sheet=cv2.imdecode(np.frombuffer(open(D+'sheet.img','rb').read(),np.uint8),1)
if __name__=='__main__':
    h=Head(); print(h.SC,h.sheet.shape,list(h.X['arrays'])[:20]); 
    for p,q in h.P.items(): print(p,{k:v.shape for k,v in q.items()},q['pos'].min(0).round(1),q['pos'].max(0).round(1))
    L=h.P['lid']['pos']; mx=np.median(L[:,0]); print('eyes',L[L[:,0]>mx].mean(0).round(1),L[L[:,0]<=mx].mean(0).round(1))
