import cv2, numpy as np
b='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/OUT/silent-opening/'
def bands(im, axis):
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(float)
    # gutter colour is about (17,17,17)
    m=np.abs(im.astype(int)-np.array(im[0,0] if False else [17,17,17])).max(axis=2)
    frac=(m<=6).mean(axis=axis)
    return frac
for n in ['phone-1','phone-2','phone-3','desktop-1','desktop-2']:
    im=cv2.imread(b+n+'.jpg')
    m=np.abs(im.astype(int)-17).max(axis=2)
    cols=np.where((m<=7).mean(axis=0)>0.9)[0]
    rows=np.where((m<=7).mean(axis=1)>0.9)[0]
    def runs(a):
        out=[];s=None;p=None
        for v in a:
            if s is None: s=v
            elif v!=p+1: out.append((int(s),int(p))); s=v
            p=v
        if s is not None: out.append((int(s),int(p)))
        return out
    print(n, im.shape, 'cols',runs(cols),'rows',runs(rows))
