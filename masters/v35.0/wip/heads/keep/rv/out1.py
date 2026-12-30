import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from look9 import *
def pic(who,i,y,out,D='/tmp/op5/'):
    h=HE.setdefault((who,D),Head(D+'%s.glb'%O[who])); w={**shape(who,i),'~out':out}; p,n,pid,fr,z=see(h,w,y,pieces=('face','mouth'),half=(26,18),k=11,raw=True,at=h.c+np.array([0,-1,17])/h.mm); b=(pid==n.index('face'))&~fr; p=p.copy(); p[b]=(np.array([38,42,96])*.9).astype(np.uint8); return cv2.putText(p,'%s %d side %d out %.1f'%(who,i,y,out),(8,20),0,.6,(0,255,255),2)
if __name__=='__main__':
    R=[]
    for who,i in (('meiling',12),('ryan',27)):
        for out in (0,.5,1): R.append(np.hstack([pic(who,i,y,out) for y in (0,45,65,80)]))
    cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/out1.png',np.vstack(R))
