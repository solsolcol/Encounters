import sys,json,gzip; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from rv import *; from who9 import O
Q=json.load(gzip.open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/masters/v34.0/faces/data/e5c4-moments.json.gz'))
def shape(who,i): q=Q[who]; a=q['all'][i]; a=a[1:] if len(a)==len(q['names'])+1 else a; return dict(zip(q['names'],a))
def one(who,i,yaw,D='/tmp/op/',**k): h=HE.setdefault((who,D),Head(D+'%s.glb'%O[who])); a=see(h,shape(who,i),yaw,pieces=('face','mouth'),**{**dict(half=(34,26),k=9),**k}); return cv2.putText(a.copy(),'%s %d side %d'%(who,i,yaw),(8,24),0,.7,(0,255,255),2)
HE={}
if __name__=='__main__':
    R=[one(*a) for a in (('rose',18,50),('rose',6,-50),('ryan',27,-50),('meiling',12,50),('jason',144,0),('benny',183,0),('meiling',177,0),('ryan',78,0),('ravi',18,25))]
    cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/rv4.png',np.vstack([np.hstack(R[i:i+3]) for i in (0,3,6)]))
