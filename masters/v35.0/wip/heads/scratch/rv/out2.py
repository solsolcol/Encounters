import sys,struct; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from look9 import *
GP={}
def gaps(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); return [m['extras'] for m in J['meshes'] if m['name']=='face'][0]
def k3(f,w):
    e=GP.setdefault(f,gaps(f)); g=sum(e.get('gap0',[0]*5)[1:4])+sum(v*sum(e['gap'][k][1:4]) for k,v in w.items() if k in e['gap']); t=min(1,max(0,(g/3-.8)/2.2)); return t*t*(3-2*t),g/3
def pic(who,i,y,D='/tmp/op5/',auto=True):
    f=D+'%s.glb'%O[who]; h=HE.setdefault((who,D),Head(f)); w=shape(who,i); k,g=k3(f,w); w['~out']=k if auto else 0; p,n,pid,fr,z=see(h,w,y,pieces=('face','mouth'),half=(26,18),k=9,raw=True,at=h.c+np.array([0,-1,17])/h.mm); b=(pid==n.index('face'))&~fr; p=p.copy(); p[b]=(np.array([38,42,96])*.9).astype(np.uint8); return cv2.putText(p,'%s %d side %d gap %.1f'%(who,i,y,g),(8,20),0,.55,(0,255,255),1)
if __name__=='__main__':
    R=[]
    for who in ('ryan','lily','rose','benny','jason','meiling','desmond'):
        # a half open mouth: the moment whose lips stand about five millimetres apart, and one of three
        q=Q[who]; f='/tmp/op5/%s.glb'%O[who]; G=[k3(f,shape(who,i))[1] for i in range(len(q['all']))]; a=[int(np.argmin(np.abs(np.array(G)-t))) for t in (5.5,2.5)]; R.append(np.hstack([pic(who,i,y) for i in a for y in (0,60)]))
    cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/out2.png',np.vstack(R[:4])); cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/out3.png',np.vstack(R[4:]))
