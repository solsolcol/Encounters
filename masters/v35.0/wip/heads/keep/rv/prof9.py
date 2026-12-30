# the final files in profile, speaking, all seven: from sixty degrees on either side
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from out2 import *
R=[]
for who in ('ryan','lily','rose','benny','jason','meiling','desmond'):
    q=Q[who]; f='/tmp/op7/%s.glb'%O[who]; G=[k3(f,shape(who,i))[1] for i in range(len(q['all']))]; i=int(np.argmin(np.abs(np.array(G)-4.0))); R.append(np.hstack([pic(who,i,y,D='/tmp/op7/') for y in (-70,-50,50,70)]))
cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/prof9.png',cv2.resize(np.vstack(R),None,fx=.85,fy=.85,interpolation=cv2.INTER_AREA))
