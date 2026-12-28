# the nine heads of now: strays, dark behind the cheek (as the game will have it), and the eyes
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from look9 import *
D='/tmp/op4/'; R=[]
for who,i,y in (('desmond',24,0),('ryan',78,0),('ryan',27,-50),('meiling',12,35),('meiling',12,60),('jason',144,0),('rose',18,50),('benny',183,0),('lily',18,0)):
    h=HE.setdefault((who,D),Head(D+'%s.glb'%O[who])); p,n,pid,fr,z=see(h,shape(who,i),y,pieces=('face','mouth'),half=(34,26),k=9,raw=True); b=(pid==n.index('face'))&~fr; p=p.copy(); p[b]=(p[b]*.22).astype(np.uint8); R.append(cv2.putText(p,'%s %d side %d'%(who,i,y),(8,24),0,.7,(0,255,255),2))
cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/rv6.png',np.vstack([np.hstack(R[i:i+3]) for i in (0,3,6)]))
