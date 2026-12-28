import cv2,numpy as np,os,sys
P='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/'; G=sys.argv[1]
def old(b,n,s):
    for d in ('jp2','jp1','jp3'):
        p=P+'%s/%s-%s/%s.jpg'%(d,b,s,n)
        if os.path.exists(p): return cv2.imread(p)
    print('missing',b,n,s)
def new(n,s): return cv2.imread(P+'%s/q-%s/%s.jpg'%(G,s,n))
def trio(n,s,o,crop=None,z=1,two=False):
    L=[old('p',n,s),old('q',n,s),new(n,s)]; L=[l for l in L if l is not None]
    if two: L=[L[0],L[-1]]
    if crop: L=[l[crop[1]:crop[3],crop[0]:crop[2]] for l in L]
    if z!=1: L=[cv2.resize(l,None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC) for l in L]
    cv2.imwrite(P+'ab/'+o,np.hstack(L),[1,94]); print(o,[l.shape for l in L])
if __name__=='__main__':
    trio('ending_D-020.50','desk','t3.jpg',two=True); trio('ending_D-020.50','phone','t4.jpg'); trio('fence-022.20','phone','t5.jpg'); trio('ending_A-068.80','phone','t6.jpg')
