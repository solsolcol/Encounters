import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
def seg(P, line):                                    # distance of points to a polyline
    d=np.full(len(P),9.0)
    for a,b in zip(line[:-1],line[1:]): t=np.clip(((P-a)@(b-a))/max((b-a)@(b-a),1e-12),0,1)[:,None]; d=np.minimum(d,np.linalg.norm(P-(a+t*(b-a)),axis=1))
    return d
BR=[70,63,105,66,107]; BL=[300,293,334,296,336]
def regions(L):
    R={}
    R['brows']=[(L[BR],.007),(L[BL],.007)]
    R['between the brows']=[(L[[107,9,336]],.008),(L[[9,8,168]],.007)]
    R['forehead']=[(L[[104,69,108,151,337,299,333]],.012)]
    R['round the eyes (crow)']=[(L[[35,31]],.008),(L[[265,261]],.008),(L[[226,113]],.006),(L[[446,342]],.006)]
    R['lower lids']=[(L[[110,24,23,22,26]],.004),(L[[339,254,253,252,256]],.004)]
    R['cheeks (apple)']=[(L[[50,205]],.012),(L[[280,425]],.012)]
    R['nose sides']=[(L[[196,236,198]],.006),(L[[419,456,420]],.006)]
    R['nose-to-mouth fold']=[(L[[129,203,206,216,212]],.006),(L[[358,423,426,436,432]],.006)]
    R['lips']=[(L[[61,185,40,39,37,0,267,269,270,409,291]],.004),(L[[61,146,91,181,84,17,314,405,321,375,291]],.004)]
    R['chin']=[(L[[200,199,175]],.012)]
    R['jaw line and under']=[(L[[172,136,150,149,176,148,152,377,400,378,379,365,397]],.008)]
    return R
if __name__=='__main__':
    for who in ('zavier','cheryl','clerk'):
        h=head(who); q=h.P['face']; V=q['pos'].astype(float)*h.SC; T=q['ix']; L=h.LMU*h.SC; E=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); mid=(V[E[:,0]]+V[E[:,1]])/2; le=np.linalg.norm(V[E[:,0]]-V[E[:,1]],axis=1)*1000
        print('==',who,'face piece',len(V),'points',len(T),'triangles; head width',round(np.linalg.norm(L[234]-L[454])*1000),'mm')
        c=V[T].mean(1)
        for n,ls in regions(L).items():
            m=np.zeros(len(E),bool); mt=np.zeros(len(T),bool)
            for ln,r in ls: m|=seg(mid,ln)<r; mt|=seg(c,ln)<r
            if m.sum(): print('  %-26s edges: median %.2f mm, 90th %.2f, longest %.2f; triangles %d'%(n,np.median(le[m]),np.percentile(le[m],90),le[m].max(),mt.sum()))
        # which of the head's skin the body's piece holds (the ears, the skull) and its edge lengths near the face
        b=h.P['body']; Vb=b['pos'].astype(float)*h.SC; print('  body piece near the face:',len(b['ix']),'triangles above the chest')
