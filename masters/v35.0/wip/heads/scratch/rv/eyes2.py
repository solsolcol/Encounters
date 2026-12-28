# eyes2.py <out.png> <who:file> ... : both eyes of a head straight on, at rest and at four looks
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from rv import *
R=[]
for a in sys.argv[2:]:
    who,f=a.split(':'); h=Head(f)
    for e in (0,1):
        r=[]
        for x,y in ((0,0),(.55,0),(-.55,0),(.3,-.35)):
            p=see(h,{'lookX':x,'lookY':y},at=h.eyes[e],half=(14,7.5),k=17,pieces=('face',),lit=False); r.append(cv2.putText(p.copy(),'%s %+.2f %+.2f'%(who,x,y),(6,20),0,.55,(0,255,255),1))
        R.append(np.hstack(r))
cv2.imwrite(sys.argv[1],np.vstack(R))
